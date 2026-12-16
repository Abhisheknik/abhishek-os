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
      const { data, error } = await sb
        .from("portfolio_assets")
        .select("id, filename, mime_type, updated_at")
        .like("id", "sketch-%")
        .order("updated_at", { ascending: false });

      if (!error && data) {
        return NextResponse.json(data);
      }

      const { data: fallbackData } = await sb
        .from("portfolio_profile")
        .select("id, name, tagline, updated_at")
        .eq("title", "SKETCH_ASSET")
        .order("updated_at", { ascending: false });

      return NextResponse.json(
        (fallbackData ?? []).map((row) => ({
          id: `profile-${row.id}`,
          filename: row.name,
          mime_type: row.tagline || "image/jpeg",
          updated_at: row.updated_at,
        }))
      );
    }

    if (id.startsWith("profile-")) {
      const numId = Number(id.replace("profile-", ""));
      const { data: row } = await sb
        .from("portfolio_profile")
        .select("tagline, summary")
        .eq("id", numId)
        .single();

      if (!row?.summary) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      const buffer = Buffer.from(row.summary, "base64");
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          "Content-Type": row.tagline || "image/jpeg",
          "Cache-Control": "public, max-age=3600",
        },
      });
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
