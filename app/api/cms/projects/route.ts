import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";

function adminClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function GET() {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  if (!url || !anon) return NextResponse.json([], { status: 200 });

  const sb = createClient(url, anon);
  const { data, error } = await sb.from("portfolio_projects").select("*").order("sort_order");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(request: Request) {
  if (!checkOwnerAuth(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as Record<string, unknown>;
  const rawId = typeof body.id === "string" ? body.id.trim() : "";
  const rawName = typeof body.name === "string" ? body.name.trim() : "";
  const id =
    rawId ||
    rawName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") ||
    `project-${Date.now()}`;
  const sb = adminClient();
  if (!sb) return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });

  const existingTech =
    body.tech && typeof body.tech === "object" && !Array.isArray(body.tech)
      ? (body.tech as Record<string, unknown>)
      : {};

  const editorialMeta = {
    badge: typeof body.badge === "string" ? body.badge : undefined,
    subtitle: typeof body.subtitle === "string" ? body.subtitle : undefined,
    highlightBadge: typeof body.highlightBadge === "string" ? body.highlightBadge : undefined,
    metric: typeof body.metric === "string" ? body.metric : undefined,
    metricsStrip: Array.isArray(body.metricsStrip) ? body.metricsStrip : undefined,
    calloutStrip: typeof body.calloutStrip === "string" ? body.calloutStrip : undefined,
    problem: typeof body.problem === "string" ? body.problem : undefined,
    solution: typeof body.solution === "string" ? body.solution : undefined,
    impact: typeof body.impact === "string" ? body.impact : undefined,
    pipelineSteps: Array.isArray(body.pipelineSteps) ? body.pipelineSteps : undefined,
  };

  const enrichedTech = {
    ...existingTech,
    _editorial: editorialMeta,
  };

  const fullPayload = {
    ...body,
    id,
    tech: enrichedTech,
    updated_at: new Date().toISOString(),
  };

  const { error } = await sb.from("portfolio_projects").upsert(fullPayload);
  if (!error) {
    return NextResponse.json({ ok: true, id });
  }

  // Fallback for schemas without extra editorial columns: store in tech._editorial
  const {
    badge: _b,
    subtitle: _s,
    highlightBadge: _hb,
    metric: _m,
    metricsStrip: _ms,
    calloutStrip: _cs,
    problem: _p,
    solution: _sol,
    impact: _i,
    pipelineSteps: _ps,
    ...basePayload
  } = fullPayload as Record<string, unknown>;
  const { error: fallbackError } = await sb.from("portfolio_projects").upsert(basePayload);
  if (fallbackError) return NextResponse.json({ error: fallbackError.message }, { status: 500 });
  return NextResponse.json({ ok: true, id });
}

export async function DELETE(request: Request) {
  if (!checkOwnerAuth(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const sb = adminClient();
  if (!sb) return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  const { error } = await sb.from("portfolio_projects").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
