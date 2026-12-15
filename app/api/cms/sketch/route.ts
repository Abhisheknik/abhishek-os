import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";

const MAX_BYTES = 3.5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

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

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: "Only JPG, PNG, or WebP images supported" }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Image must be under 3.5 MB" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");
    const safeName = caption || file.name.replace(/\.[^/.]+$/, "");
    const id = `sketch-${Date.now()}`;
    const now = new Date().toISOString();

    const sb = adminClient();
    const { error } = await sb.from("portfolio_assets").upsert({
      id,
      filename: safeName,
      mime_type: file.type,
      data_base64: base64,
      updated_at: now,
    });

    if (error) {
      return NextResponse.json(
        { error: "Run supabase/schema.sql to create portfolio_assets table first." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id, filename: safeName, updated_at: now });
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
  const { error } = await sb.from("portfolio_assets").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
