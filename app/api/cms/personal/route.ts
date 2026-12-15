import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";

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

  const sb = createClient(url, anon);
  const { data, error } = await sb.from("portfolio_personal").select("*").order("sort_order");
  if (error) return NextResponse.json([], { status: 200 });
  return NextResponse.json(data ?? []);
}

export async function POST(request: Request) {
  if (!checkOwnerAuth(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = process.env.SUPABASE_URL;
  if (!url) return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });

  const body = (await request.json()) as Record<string, unknown>;
  const rawId = typeof body.id === "string" ? body.id.trim() : "";
  const rawTitle = typeof body.title === "string" ? body.title.trim() : "";
  const id =
    rawId ||
    rawTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") ||
    `personal-${Date.now()}`;

  const sb = adminClient();
  const payload = {
    id,
    title: rawTitle || "Untitled Entry",
    badge: typeof body.badge === "string" ? body.badge : "SKETCHBOOK & VERSES",
    meta: typeof body.meta === "string" ? body.meta : "",
    verse: typeof body.verse === "string" ? body.verse : null,
    verse_author: typeof body.verse_author === "string" ? body.verse_author : null,
    verse_translation: typeof body.verse_translation === "string" ? body.verse_translation : null,
    story: typeof body.story === "string" ? body.story : "",
    footer_left: typeof body.footer_left === "string" ? body.footer_left : (typeof body.meta === "string" ? body.meta : ""),
    footer_right: typeof body.footer_right === "string" ? body.footer_right : "Owner Archive",
    accent: typeof body.accent === "string" ? body.accent : "amber",
    sort_order: typeof body.sort_order === "number" ? body.sort_order : 99,
    updated_at: new Date().toISOString(),
  };

  const { error } = await sb.from("portfolio_personal").upsert(payload);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, id, item: payload });
}

export async function DELETE(request: Request) {
  if (!checkOwnerAuth(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const sb = adminClient();
  const { error } = await sb.from("portfolio_personal").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
