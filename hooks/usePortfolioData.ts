"use client";
import { useCallback, useEffect, useState } from "react";
import { portfolio as staticData, type PersonalEntry } from "@/data/portfolio";
import type { EditorialProject, PipelineStep } from "@/types";

export type { EditorialProject, PipelineStep };

export interface PortfolioViewData {
  profile: typeof staticData.profile;
  projects: EditorialProject[];
  experience: typeof staticData.experience;
  education: typeof staticData.education;
  certifications: typeof staticData.certifications;
  skills: typeof staticData.skills;
  personalEntries: PersonalEntry[];
}

function normalizeProject(raw: Record<string, unknown>): EditorialProject {
  const tech =
    raw.tech && typeof raw.tech === "object" && !Array.isArray(raw.tech)
      ? (raw.tech as Record<string, unknown>)
      : {};
  const editorial =
    tech._editorial && typeof tech._editorial === "object" && !Array.isArray(tech._editorial)
      ? (tech._editorial as Record<string, unknown>)
      : {};

  const rawPipeline = raw.pipelineSteps ?? editorial.pipelineSteps;
  const pipelineSteps: PipelineStep[] = Array.isArray(rawPipeline)
    ? (rawPipeline as PipelineStep[])
    : Array.isArray(raw.architecture)
    ? (raw.architecture as { step: string; desc?: string }[]).map((a) => ({
        label: a.step,
        sublabel: a.desc,
      }))
    : [];

  const rawMetrics = raw.metricsStrip ?? editorial.metricsStrip;
  const metricsStrip = Array.isArray(rawMetrics) ? (rawMetrics as string[]) : [];

  return {
    id: String(raw.id ?? ""),
    name: String(raw.name ?? ""),
    featured: Boolean(raw.featured),
    badge: String(raw.badge ?? editorial.badge ?? ""),
    subtitle: String(raw.subtitle ?? editorial.subtitle ?? ""),
    highlightBadge: String(raw.highlightBadge ?? editorial.highlightBadge ?? ""),
    metric: String(raw.metric ?? editorial.metric ?? ""),
    metricsStrip,
    calloutStrip: String(raw.calloutStrip ?? editorial.calloutStrip ?? ""),
    problem: String(raw.problem ?? editorial.problem ?? ""),
    solution: String(raw.solution ?? editorial.solution ?? ""),
    impact: String(raw.impact ?? editorial.impact ?? ""),
    pipelineSteps,
    live: raw.live ? String(raw.live) : "",
    github: raw.github ? String(raw.github) : "",
    tags: Array.isArray(raw.tags) ? (raw.tags as string[]) : [],
    description: String(raw.description ?? ""),
    details: Array.isArray(raw.details) ? (raw.details as string[]) : [],
    architecture: Array.isArray(raw.architecture)
      ? (raw.architecture as { step: string; desc: string }[])
      : [],
    tech,
  };
}

function normalizePersonal(raw: Record<string, unknown>): PersonalEntry {
  const accentRaw = String(raw.accent ?? "amber");
  const accent: PersonalEntry["accent"] =
    accentRaw === "emerald" || accentRaw === "neutral" ? accentRaw : "amber";
  return {
    id: String(raw.id ?? ""),
    title: String(raw.title ?? ""),
    badge: String(raw.badge ?? "SKETCHBOOK & VERSES"),
    meta: String(raw.meta ?? ""),
    verse: raw.verse ? String(raw.verse) : undefined,
    verseAuthor: raw.verse_author ? String(raw.verse_author) : undefined,
    verseTranslation: raw.verse_translation ? String(raw.verse_translation) : undefined,
    story: String(raw.story ?? ""),
    footerLeft: String(raw.footer_left ?? raw.meta ?? ""),
    footerRight: String(raw.footer_right ?? "Owner Archive"),
    accent,
  };
}

function mergeProjectsWithDefaults(dbProjects: Record<string, unknown>[]): EditorialProject[] {
  const staticList = staticData.projects as unknown as EditorialProject[];
  const staticById = new Map(staticList.map((p) => [p.id, p]));

  const normalized = dbProjects.map((raw) => {
    const p = normalizeProject(raw);
    const fallback = staticById.get(p.id);
    if (!fallback) return p;

    const tech = raw.tech as Record<string, unknown> | undefined;
    const hasEditorialPipeline = Boolean(
      tech && typeof tech === "object" && tech._editorial && (tech._editorial as Record<string, unknown>).pipelineSteps
    );

    if (!hasEditorialPipeline) {
      return {
        ...fallback,
        live: p.live || fallback.live,
        github: p.github || fallback.github,
      };
    }

    return {
      ...fallback,
      ...p,
      badge: p.badge || fallback.badge,
      subtitle: p.subtitle || fallback.subtitle,
      highlightBadge: p.highlightBadge || fallback.highlightBadge,
      calloutStrip: p.calloutStrip || fallback.calloutStrip,
      metricsStrip: p.metricsStrip?.length ? p.metricsStrip : fallback.metricsStrip,
      problem: p.problem || fallback.problem,
      solution: p.solution || fallback.solution,
      impact: p.impact || fallback.impact,
      pipelineSteps: p.pipelineSteps?.length ? p.pipelineSteps : fallback.pipelineSteps,
    };
  });

  // Ensure VigilHook appears even if Supabase still has older seeded rows
  const hasVigilHook = normalized.some((p) => p.id === "vigilhook");
  if (!hasVigilHook) {
    const vigil = staticById.get("vigilhook");
    if (vigil) return [vigil, ...normalized];
  }

  return normalized;
}

export function usePortfolioData() {
  const [data, setData] = useState<PortfolioViewData>({
    profile: staticData.profile,
    projects: staticData.projects as unknown as EditorialProject[],
    experience: staticData.experience,
    education: staticData.education,
    certifications: staticData.certifications,
    skills: staticData.skills,
    personalEntries: staticData.personalEntries,
  });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setLoading(true);
    fetch("/api/portfolio", { cache: "no-store" })
      .then((r) => r.json())
      .then(
        (json: {
          empty?: boolean;
          profile?: Partial<typeof staticData.profile>;
          projects?: Record<string, unknown>[];
          experience?: typeof staticData.experience;
          certifications?: typeof staticData.certifications;
          personal?: Record<string, unknown>[];
        }) => {
          if (!json.empty) {
            setData((prev) => ({
              ...prev,
              ...(json.profile ? { profile: { ...prev.profile, ...json.profile } } : {}),
              ...(json.projects?.length
                ? { projects: mergeProjectsWithDefaults(json.projects) }
                : {}),
              ...(json.experience?.length ? { experience: json.experience } : {}),
              ...(json.certifications?.length ? { certifications: json.certifications } : {}),
              ...(json.personal?.length
                ? { personalEntries: json.personal.map(normalizePersonal) }
                : {}),
            }));
          }
        }
      )
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { data, loading, refresh, setData };
}
