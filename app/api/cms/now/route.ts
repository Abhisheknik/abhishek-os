import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";

export const dynamic = "force-dynamic";

export interface NowStatus {
  reading: string;
  listening: string;
  studying: string;
  building: string;
}

const DEFAULT_NOW: NowStatus = {
  reading: "White Nights (Dostoevsky)",
  listening: "Indian Classical & Ghazals",
  studying: "Japanese N4",
  building: "VigilHook",
};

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
      const { data } = await sb
        .from("portfolio_profile")
        .select("summary")
        .eq("id", 4)
        .single();

      if (data?.summary) {
        const parsed = JSON.parse(data.summary) as Partial<NowStatus>;
        return NextResponse.json({ ...DEFAULT_NOW, ...parsed });
      }
    } catch {
      // fall through
    }
  }

  return NextResponse.json(DEFAULT_NOW);
}

export async function POST(request: Request) {
  if (!checkOwnerAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Partial<NowStatus>;
  const nextStatus: NowStatus = {
    reading: String(body.reading ?? DEFAULT_NOW.reading).trim(),
    listening: String(body.listening ?? DEFAULT_NOW.listening).trim(),
    studying: String(body.studying ?? DEFAULT_NOW.studying).trim(),
    building: String(body.building ?? DEFAULT_NOW.building).trim(),
  };

  const url = process.env.SUPABASE_URL;
  if (url) {
    const sb = adminClient();
    const { error } = await sb.from("portfolio_profile").upsert({
      id: 4,
      name: "NOW_STATUS",
      title: "NOW_STATUS",
      summary: JSON.stringify(nextStatus),
      updated_at: new Date().toISOString(),
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, status: nextStatus });
}
