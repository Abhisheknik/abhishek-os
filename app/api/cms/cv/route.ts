import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";
import { writeFile } from "fs/promises";
import path from "path";

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB limit for serverless body safety

function adminClient() {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY!
  );
}

export async function GET() {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;

  if (url && anon) {
    try {
      const sb = createClient(url, anon);
      const { data: assetData } = await sb
        .from("portfolio_assets")
        .select("filename, updated_at")
        .eq("id", "cv")
        .single();

      if (assetData) {
        return NextResponse.json({
          custom: true,
          filename: assetData.filename,
          updated_at: assetData.updated_at,
        });
      }

      const { data: profileAsset } = await sb
        .from("portfolio_profile")
        .select("name, updated_at")
        .eq("id", 2)
        .single();

      if (profileAsset) {
        return NextResponse.json({
          custom: true,
          filename: profileAsset.name,
          updated_at: profileAsset.updated_at,
        });
      }
    } catch {
      // ignore
    }
  }

  return NextResponse.json({
    custom: false,
    filename: "cv.pdf (Default)",
    updated_at: null,
  });
}

export async function POST(request: Request) {
  if (!checkOwnerAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing PDF file" }, { status: 400 });
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Only PDF files are supported" }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "PDF must be under 4 MB" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString("base64");
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_") || "Abhishek_Nikam_CV.pdf";
    const now = new Date().toISOString();

    const url = process.env.SUPABASE_URL;
    if (url) {
      const sb = adminClient();

      // 1. Try portfolio_assets table
      const { error: assetErr } = await sb.from("portfolio_assets").upsert({
        id: "cv",
        filename: safeName,
        mime_type: "application/pdf",
        data_base64: base64,
        updated_at: now,
      });

      if (!assetErr) {
        return NextResponse.json({ ok: true, filename: safeName, updated_at: now });
      }

      // 2. Fallback to portfolio_profile row id=2 (works without schema migration)
      const { error: profileErr } = await sb.from("portfolio_profile").upsert({
        id: 2,
        name: safeName,
        title: "CV_ASSET",
        summary: base64,
        updated_at: now,
      });

      if (!profileErr) {
        return NextResponse.json({ ok: true, filename: safeName, updated_at: now });
      }

      return NextResponse.json({ error: profileErr.message }, { status: 500 });
    }

    // Local-only fallback if Supabase is not configured
    const targetPath = path.join(process.cwd(), "public", "cv.pdf");
    await writeFile(targetPath, buffer);
    return NextResponse.json({ ok: true, filename: safeName, updated_at: now });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!checkOwnerAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  if (url) {
    const sb = adminClient();
    await sb.from("portfolio_assets").delete().eq("id", "cv");
    await sb.from("portfolio_profile").delete().eq("id", 2);
  }

  return NextResponse.json({ ok: true });
}
