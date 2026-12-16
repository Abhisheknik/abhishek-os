import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

function adminClient() {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY!
  );
}

export async function GET() {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  if (!url || !anon) return NextResponse.json([], { status: 200 });

  try {
    const sb = createClient(url, anon);
    const { data, error } = await sb
      .from("portfolio_assets")
      .select("id, filename, mime_type, updated_at")
      .like("id", "sketch-%")
      .order("updated_at", { ascending: false });

    if (!error && data) {
      return NextResponse.json(data);
    }

    // Fallback: read from portfolio_profile rows with title = 'SKETCH_ASSET'
    const { data: fallbackData } = await sb
      .from("portfolio_profile")
      .select("id, name, tagline, updated_at")
      .eq("title", "SKETCH_ASSET")
      .order("updated_at", { ascending: false });

    if (fallbackData) {
      return NextResponse.json(
        fallbackData.map((row) => ({
          id: `profile-${row.id}`,
          filename: row.name,
          mime_type: row.tagline || "image/jpeg",
          updated_at: row.updated_at,
        }))
      );
    }
  } catch {
    // ignore
  }
  return NextResponse.json([], { status: 200 });
}

export async function POST(request: Request) {
  if (!checkOwnerAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  if (!url) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const caption = String(formData.get("caption") ?? "").trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing image file" }, { status: 400 });
    }

    const mime = file.type || "image/jpeg";
    if (!ALLOWED_TYPES.includes(mime) && !mime.startsWith("image/")) {
      return NextResponse.json({ error: "Please select a valid image file" }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Image must be under 4 MB" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");
    const safeName = caption || file.name.replace(/\.[^/.]+$/, "") || "Sketch";
    const id = `sketch-${Date.now()}`;
    const now = new Date().toISOString();

    const sb = adminClient();
    const { error } = await sb.from("portfolio_assets").upsert({
      id,
      filename: safeName,
      mime_type: mime,
      data_base64: base64,
      updated_at: now,
    });

    if (!error) {
      return NextResponse.json({ ok: true, id, filename: safeName, updated_at: now });
    }

    // Fallback: store in portfolio_profile with int4-safe id (>= 100)
    const intId = Math.floor(Date.now() / 1000);
    const { error: fallbackErr } = await sb.from("portfolio_profile").upsert({
      id: intId,
      name: safeName,
      title: "SKETCH_ASSET",
      tagline: mime,
      summary: base64,
      updated_at: now,
    });

    if (fallbackErr) {
      return NextResponse.json({ error: fallbackErr.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      id: `profile-${intId}`,
      filename: safeName,
      updated_at: now,
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!checkOwnerAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const sb = adminClient();
  if (id.startsWith("profile-")) {
    const numId = Number(id.replace("profile-", ""));
    const { error } = await sb.from("portfolio_profile").delete().eq("id", numId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  }

  const { error } = await sb.from("portfolio_assets").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
