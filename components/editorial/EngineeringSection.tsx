"use client";

import type { EditorialProject } from "@/hooks/usePortfolioData";
import VigilHookPipeline from "./VigilHookPipeline";

interface Props {
  projects: EditorialProject[];
}

export default function EngineeringSection({ projects }: Props) {
  return (
    <section id="engineering" className="border-t border-hairline py-20 sm:py-24">
      <div>
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
          01 / ENGINEERING WORK
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl text-archiveCream">
          Selected systems &amp; production architecture.
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-400">
          Each project below is structured around the engineering problem solved, the runtime
          architecture built, and the measurable production impact.
        </p>
      </div>

      <div id="projects-stack" className="mt-12 space-y-8">
        {projects.map((p, idx) => {
          const isVigilHook = p.id === "vigilhook" || p.name.toLowerCase().includes("vigilhook");
          const isAmberBadge =
            p.badge?.toUpperCase().includes("AI") || idx === 2;
          const isEmeraldBadge =
            p.badge?.toUpperCase().includes("OPEN SOURCE") || p.featured;

          const badgeClasses = isEmeraldBadge
            ? "border-emerald-500/30 bg-emerald-500/10 text-telemetryGreen"
            : isAmberBadge
            ? "border-amber-500/30 bg-amber-500/10 text-filmAmber"
            : "border-zinc-700 bg-filmBlack text-zinc-300";

          return (
            <article key={p.id || `${p.name}-${idx}`} className="editorial-card p-6 sm:p-9 animate-fade-up">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-hairline pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {p.badge && (
                      <span
                        className={`rounded border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${badgeClasses}`}
                      >
                        {p.badge}
                      </span>
                    )}
                    {p.subtitle && (
                      <span className="font-mono text-xs text-zinc-400">{p.subtitle}</span>
                    )}
                  </div>
                  <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl font-normal text-archiveCream">
                    {p.name}
                  </h3>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3 text-xs font-semibold">
                  {p.metric && (
                    <span className="self-start rounded-lg border border-hairline bg-filmBlack px-3.5 py-2 font-mono text-xs font-semibold text-telemetryGreen">
                      {p.metric}
                    </span>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn rounded-lg bg-archiveCream px-3.5 py-2 text-filmBlack hover:bg-white"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn rounded-lg border border-hairline bg-filmBlack px-3.5 py-2 text-zinc-200 hover:border-zinc-600"
                    >
                      {p.live ? "GitHub ↗" : "Source Code ↗"}
                    </a>
                  )}
                </div>
              </div>

              {/* Problem -> Solution -> Impact Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-hairline bg-filmBlack p-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Problem
                  </span>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D4D1C9]">
                    {p.problem || p.description}
                  </p>
                </div>

                <div className="rounded-xl border border-hairline bg-filmBlack p-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-filmAmber">
                    Solution
                  </span>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D4D1C9]">
                    {p.solution ||
                      (p.details?.length
                        ? p.details.slice(0, 2).join(" ")
                        : "Engineered with clean architecture and production-grade reliability.")}
                  </p>
                </div>

                <div className="rounded-xl border border-hairline bg-filmBlack p-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-telemetryGreen">
                    Impact
                  </span>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D4D1C9]">
                    {p.impact ||
                      (p.details?.length > 2
                        ? p.details.slice(2).join(" ")
                        : "Improved throughput, observability, and deployment safety.")}
                  </p>
                </div>
              </div>

              {isVigilHook && <VigilHookPipeline />}

              {p.tags?.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-hairline font-mono text-xs text-zinc-300">
                  {p.tags.map((tag, tIdx) => (
                    <span
                      key={`${tag}-${tIdx}`}
                      className="rounded-md border border-hairline bg-filmBlack px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
