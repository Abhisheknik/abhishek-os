"use client";

import { useState } from "react";
import { AlertTriangle, Lightbulb, CheckCircle2, Github, ExternalLink, Terminal, Code2 } from "lucide-react";
import type { EditorialProject, PipelineStep } from "@/types";

interface Props {
  projects: EditorialProject[];
}

function PipelineFlow({ steps }: { steps?: PipelineStep[] }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((step, idx) => (
        <div key={`${step.label}-${idx}`} className="flex items-center gap-2">
          <div className="bg-[#0A0A0B] border border-[#222226] rounded-lg px-3 py-2 text-center">
            <p className="font-mono text-[11px] font-medium text-[#F4F1EA] leading-tight">
              {step.label}
            </p>
            {step.sublabel && (
              <p className="mt-0.5 font-mono text-[10px] text-[#8E8B84] leading-tight">
                {step.sublabel}
              </p>
            )}
          </div>
          {idx < steps.length - 1 && (
            <span className="font-mono text-xs text-[#8E8B84]" aria-hidden="true">
              &rarr;
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function EngineeringSection({ projects }: Props) {
  const [showDiff, setShowDiff] = useState(false);
  const featuredProject = projects.find((p) => p.featured) ?? projects[0];
  const secondaryProjects = projects.filter((p) => p.id !== featuredProject?.id);

  return (
    <section id="engineering" className="border-t border-hairline py-20 sm:py-24">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
          <Terminal className="h-3.5 w-3.5" />
          01 / ENGINEERING WORK
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl text-[#F4F1EA]">
          Selected systems &amp; production architecture.
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#8E8B84]">
          Visual system architecture, deterministic hot-path flows, and measurable production
          impact.
        </p>
      </div>

      {/* Bento Grid: Full-width Flagship + 2-Column Secondary Case Studies */}
      <div id="projects-stack" className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* FLAGSHIP FEATURED PROJECT (Full Width lg:col-span-12) */}
        {featuredProject && (
          <article className="lg:col-span-12 bg-[#111113] border border-[#222226] rounded-2xl p-6 sm:p-8 flex flex-col gap-5 hover:border-[#38383E] transition-colors min-w-0">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-serif text-[28px] sm:text-3xl font-normal leading-none text-[#F4F1EA]">
                    {featuredProject.name}
                  </h3>
                  {featuredProject.badge && (
                    <span className="rounded-md border border-[#222226] bg-[#141417] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#8E8B84]">
                      {featuredProject.badge}
                    </span>
                  )}
                  {featuredProject.highlightBadge && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#10B981]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      {featuredProject.highlightBadge}
                    </span>
                  )}
                </div>
                {featuredProject.subtitle && (
                  <p className="mt-1.5 font-mono text-xs text-[#8E8B84]">
                    {featuredProject.subtitle}
                  </p>
                )}
              </div>

              {/* Top-right actions */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowDiff((v) => !v)}
                  className={`tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-xs font-medium transition-colors ${
                    showDiff
                      ? "border-[#10B981]/50 bg-[#10B981]/10 text-[#10B981]"
                      : "border-[#222226] bg-[#141417] text-[#D4D1C9] hover:border-[#38383E]"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{showDiff ? "Hide Schema Heal" : "Inspect Schema Heal"}</span>
                </button>
                {featuredProject.live && (
                  <a
                    href={featuredProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#222226] bg-[#141417] px-3.5 py-2 font-mono text-xs font-medium text-[#F4F1EA] hover:border-[#38383E]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#8E8B84]" />
                  </a>
                )}
                {featuredProject.github && (
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${featuredProject.name} GitHub`}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#222226] bg-[#141417] px-3 py-2 font-mono text-xs font-medium text-[#D4D1C9] hover:border-[#38383E] hover:text-[#F4F1EA]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            {/* One-line Summary */}
            <p className="text-sm sm:text-base leading-relaxed text-[#D4D1C9] max-w-3xl">
              {featuredProject.description}
            </p>

            {/* 5-Node Visual Pipeline Flowchart (wraps cleanly, zero clipping) */}
            <PipelineFlow steps={featuredProject.pipelineSteps} />

            {/* Expandable Before/After Schema Heal Diff */}
            {showDiff && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl border border-[#222226] bg-[#0A0A0B] p-4 animate-fade-up">
                <div className="min-w-0">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-rose-400 mb-2">
                    <span>Drifted Input (In-Memory PII Masked)</span>
                    <span>202 Accepted</span>
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-[#222226] bg-[#111113] p-3 font-mono text-[11px] leading-relaxed text-[#D4D1C9]">
{`{
  "event": "invoice.paid",
  "customer_email": "[REDACTED_EMAIL]",
  "total_cents": 4900
}`}
                  </pre>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#10B981] mb-2">
                    <span>Compiled Rule Output (Zero LLM)</span>
                    <span>0.54ms</span>
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-[#10B981]/30 bg-[#111113] p-3 font-mono text-[11px] leading-relaxed text-[#D4D1C9]">
{`{
  "event": "invoice.paid",
  "email": "[REDACTED_EMAIL]",
  "amount": 4900
}`}
                  </pre>
                </div>
              </div>
            )}

            {/* Metric Strip */}
            {featuredProject.metricsStrip && featuredProject.metricsStrip.length > 0 && (
              <div className="bg-[#141417] border border-[#222226] rounded-lg px-4 py-2.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-[#D4D1C9]">
                {featuredProject.metricsStrip.map((metric) => (
                  <div key={metric} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shrink-0" />
                    <span className="truncate">{metric}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Compact 3-Column Problem / Solution / Impact */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-4 min-w-0">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-400">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>Problem</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D4D1C9] break-words">
                  {featuredProject.problem || featuredProject.description}
                </p>
              </div>

              <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-4 min-w-0">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                  <span>Solution</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D4D1C9] break-words">
                  {featuredProject.solution || "Engineered for deterministic reliability."}
                </p>
              </div>

              <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-4 min-w-0">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Impact</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D4D1C9] break-words">
                  {featuredProject.impact || "Production-ready throughput & zero runtime overhead."}
                </p>
              </div>
            </div>

            {/* Tech Stack Pills */}
            {featuredProject.tags?.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#222226] font-mono text-xs text-[#D4D1C9]">
                {featuredProject.tags.map((tag, idx) => (
                  <span
                    key={`${tag}-${idx}`}
                    className="rounded-md border border-[#222226] bg-[#0A0A0B] px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        )}

        {/* SECONDARY CASE STUDIES (2-Column Grid lg:col-span-6 each) */}
        {secondaryProjects.map((p, idx) => (
          <article
            key={p.id || `${p.name}-${idx}`}
            className="lg:col-span-6 bg-[#111113] border border-[#222226] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#38383E] transition-colors min-w-0"
          >
            <div className="space-y-4">
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl font-normal leading-tight text-[#F4F1EA]">
                    {p.name}
                  </h3>
                  {p.badge && (
                    <span className="mt-1.5 inline-block rounded-md border border-[#222226] bg-[#141417] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#8E8B84]">
                      {p.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                  <div className="flex items-center gap-2">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#222226] bg-[#141417] px-3 py-1.5 font-mono text-xs font-medium text-[#F4F1EA] hover:border-[#38383E]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3 text-[#8E8B84]" />
                      </a>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} GitHub`}
                        className="tactile-btn inline-flex items-center justify-center rounded-lg border border-[#222226] bg-[#141417] p-1.5 text-[#D4D1C9] hover:border-[#38383E] hover:text-[#F4F1EA]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  {p.highlightBadge && (
                    <span className="inline-flex items-center rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#10B981]">
                      {p.highlightBadge}
                    </span>
                  )}
                </div>
              </div>

              {/* One-line Summary */}
              <p className="text-sm leading-relaxed text-[#D4D1C9]">{p.description}</p>

              {/* 5-Node Flow Diagram */}
              <PipelineFlow steps={p.pipelineSteps} />

              {/* Warm Amber Callout Strip */}
              {p.calloutStrip && (
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-3.5 py-2 font-mono text-xs text-amber-300">
                  {p.calloutStrip}
                </div>
              )}
            </div>

            {/* Tags */}
            {p.tags?.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#222226] font-mono text-[11px] text-[#D4D1C9]">
                {p.tags.map((tag, tIdx) => (
                  <span
                    key={`${tag}-${tIdx}`}
                    className="rounded-md border border-[#222226] bg-[#0A0A0B] px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
