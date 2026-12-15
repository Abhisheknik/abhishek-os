import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkOwnerAuth } from "@/lib/cms-auth";
import { portfolio } from "@/data/portfolio";

export async function POST(request: Request) {
  if (!checkOwnerAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const sb = createClient(url, key);

  try {
    const errors: Record<string, string> = {};

    // Seed profile
    const { error: profileErr } = await sb.from("portfolio_profile").upsert({
      id: 1,
      name: portfolio.profile.name,
      title: portfolio.profile.title,
      tagline: portfolio.profile.tagline,
      location: portfolio.profile.location,
      email: portfolio.profile.email,
      summary: portfolio.profile.summary,
    });
    if (profileErr) errors.profile = profileErr.message;

    // Seed projects (store editorial fields in tech._editorial for schema compatibility)
    const projects = portfolio.projects.map((p, i) => ({
      id: p.id,
      name: p.name,
      featured: "featured" in p ? p.featured : false,
      live: "live" in p ? (p.live as string) : null,
      github: "github" in p ? (p.github as string) : null,
      tags: [...p.tags],
      description: p.description,
      details: [...p.details],
      architecture: [...p.architecture],
      tech: {
        ...p.tech,
        _editorial: {
          badge: "badge" in p ? p.badge : undefined,
          subtitle: "subtitle" in p ? p.subtitle : undefined,
          highlightBadge: "highlightBadge" in p ? p.highlightBadge : undefined,
          metric: "metric" in p ? p.metric : undefined,
          metricsStrip: "metricsStrip" in p ? [...p.metricsStrip] : undefined,
          calloutStrip: "calloutStrip" in p ? p.calloutStrip : undefined,
          problem: "problem" in p ? p.problem : undefined,
          solution: "solution" in p ? p.solution : undefined,
          impact: "impact" in p ? p.impact : undefined,
          pipelineSteps: "pipelineSteps" in p ? [...p.pipelineSteps] : undefined,
        },
      },
      sort_order: i,
    }));
    const { error: projectsErr } = await sb.from("portfolio_projects").upsert(projects);
    if (projectsErr) errors.projects = projectsErr.message;

    // Seed experience
    const experience = portfolio.experience.map((e, i) => ({
      company: e.company,
      role: e.role,
      period: e.period,
      location: e.location,
      highlights: [...e.highlights],
      sort_order: i,
    }));
    const { error: expErr } = await sb.from("portfolio_experience").upsert(experience, { onConflict: "company" });
    if (expErr) errors.experience = expErr.message;

    // Seed certifications
    const certs = portfolio.certifications.map((c, i) => ({
      name: c.name,
      issuer: c.issuer,
      code: "code" in c ? c.code : null,
      issued: "issued" in c ? c.issued : null,
      expires: "expires" in c ? c.expires : null,
      credential_id: "credentialId" in c ? c.credentialId : null,
      skills: "skills" in c ? [...(c.skills as readonly string[])] : [],
      sort_order: i,
    }));
    const { error: certsErr } = await sb.from("portfolio_certifications").upsert(certs, { onConflict: "name" });
    if (certsErr) errors.certifications = certsErr.message;

    // Seed personal entries (optional if table exists)
    const personal = portfolio.personalEntries.map((entry, i) => ({
      id: entry.id,
      title: entry.title,
      badge: entry.badge,
      meta: entry.meta,
      verse: entry.verse ?? null,
      verse_author: entry.verseAuthor ?? null,
      verse_translation: entry.verseTranslation ?? null,
      story: entry.story,
      footer_left: entry.footerLeft,
      footer_right: entry.footerRight,
      accent: entry.accent,
      sort_order: i,
    }));
    await sb.from("portfolio_personal").upsert(personal);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      seeded: { projects: projects.length, experience: experience.length, certs: certs.length, personal: personal.length },
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
