import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;

  if (!url || !anon) {
    return id ? NextResponse.json({ error: "Not found" }, { status: 404 }) : NextResponse.json([]);
  }

  try {
    const sb = createClient(url, anon);

    if (!id) {
      const { data } = await sb
        .from("portfolio_assets")
        .select("id, filename, mime_type, updated_at")
        .like("id", "sketch-%")
        .order("updated_at", { ascending: false });
      return NextResponse.json(data ?? []);
    }

    const { data } = await sb
      .from("portfolio_assets")
      .select("filename, mime_type, data_base64")
      .eq("id", id)
      .single();

    if (!data?.data_base64) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const buffer = Buffer.from(data.data_base64, "base64");
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": data.mime_type || "image/jpeg",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return id ? NextResponse.json({ error: "Not found" }, { status: 404 }) : NextResponse.json([]);
  }
}
