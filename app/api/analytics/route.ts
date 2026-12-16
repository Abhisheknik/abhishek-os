import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";

export const dynamic = "force-dynamic";

export interface PortfolioMetrics {
  page_view: number;
  cv_download: number;
  role_fit: number;
  pitch_copied: number;
  last_visit: string | null;
}

const DEFAULT_METRICS: PortfolioMetrics = {
  page_view: 0,
  cv_download: 0,
  role_fit: 0,
  pitch_copied: 0,
  last_visit: null,
};

type MetricEvent = "page_view" | "cv_download" | "role_fit" | "pitch_copied";

function adminClient() {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY!
  );
}

export async function GET(request: Request) {
  if (!checkOwnerAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  if (!url || !anon) return NextResponse.json(DEFAULT_METRICS);

  try {
    const sb = createClient(url, anon);
    const { data } = await sb
      .from("portfolio_profile")
      .select("summary")
      .eq("id", 5)
      .single();

    if (data?.summary) {
      const parsed = JSON.parse(data.summary) as Partial<PortfolioMetrics>;
      return NextResponse.json({ ...DEFAULT_METRICS, ...parsed });
    }
  } catch {
    // ignore
  }

  return NextResponse.json(DEFAULT_METRICS);
}

export async function POST(request: Request) {
  const url = process.env.SUPABASE_URL;
  if (!url) return NextResponse.json({ ok: true });

  try {
    const { event } = (await request.json()) as { event?: MetricEvent };
    if (!event || !["page_view", "cv_download", "role_fit", "pitch_copied"].includes(event)) {
      return NextResponse.json({ error: "Invalid event" }, { status: 400 });
    }

    const sb = adminClient();
    const { data } = await sb
      .from("portfolio_profile")
      .select("summary")
      .eq("id", 5)
      .single();

    let current: PortfolioMetrics = { ...DEFAULT_METRICS };
    if (data?.summary) {
      try {
        current = { ...DEFAULT_METRICS, ...(JSON.parse(data.summary) as Partial<PortfolioMetrics>) };
      } catch {
        // ignore parse error
      }
    }

    const updated: PortfolioMetrics = {
      ...current,
      [event]: (current[event] ?? 0) + 1,
      last_visit: new Date().toISOString(),
    };

    await sb.from("portfolio_profile").upsert({
      id: 5,
      name: "PORTFOLIO_ANALYTICS",
      title: "PORTFOLIO_ANALYTICS",
      summary: JSON.stringify(updated),
      updated_at: updated.last_visit,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
