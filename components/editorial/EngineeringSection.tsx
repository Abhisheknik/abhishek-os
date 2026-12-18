"use client";

import { useState } from "react";
import {
  Github,
  ExternalLink,
  Code2,
  Webhook,
  ShieldCheck,
  ScanSearch,
  Zap,
  CheckCircle2,
  AlertOctagon,
  ArrowRight,
  ArrowDown,
  Terminal,
} from "lucide-react";
import type { EditorialProject, PipelineStep } from "@/types";

interface Props {
  projects: EditorialProject[];
}

function VigilHookVisualPipeline() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1.2fr] gap-2.5 items-stretch">
      {/* 1. INGEST */}
      <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/65 p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#B83A2D]">
            <span>1. INGEST</span>
            <Webhook className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#1F1D1A]">Incoming Webhook</p>
          <p className="mt-1 text-[11px] leading-snug text-[#5A554E]">
            Stripe, Shopify, Workday
          </p>
        </div>
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2D5A3F]/30 bg-[#2D5A3F]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#2D5A3F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2D5A3F]" />
            202 Accepted
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#B83A2D]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 2. SANITIZE */}
      <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/65 p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#B83A2D]">
            <span>2. SANITIZE</span>
            <ShieldCheck className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#1F1D1A]">Zero-PII Masking</p>
          <p className="mt-1 text-[11px] leading-snug text-[#5A554E]">
            Masks emails, phones in memory via AES-256
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#B83A2D]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 3. DETECT & HEAL */}
      <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/65 p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#B83A2D]">
            <span>3. DETECT &amp; HEAL</span>
            <ScanSearch className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#1F1D1A]">Schema Drift Intercept</p>
          <p className="mt-1 text-[11px] leading-snug text-[#5A554E]">
            Compares against expected JSON schema
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#B83A2D]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 4. REPAIR (<1ms) */}
      <div className="rounded-xl border border-[#B83A2D]/35 bg-[#EDE8DA]/80 p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#B83A2D]">
            <span>4. REPAIR (&lt;1ms)</span>
            <Zap className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#1F1D1A]">Deterministic Rules</p>
          <p className="mt-1 text-[11px] leading-snug text-[#5A554E]">
            Fixes broken fields instantly without LLM latency
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#B83A2D]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 5. DISPATCH */}
      <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/65 p-3.5 flex flex-col justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-[#5A554E]">
          5. DISPATCH
        </span>
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-lg border border-[#2D5A3F]/30 bg-[#2D5A3F]/10 px-2.5 py-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2D5A3F]" />
            <span className="text-[11px] font-medium text-[#1F1D1A]">Delivered to App</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#B83A2D]/30 bg-[#B83A2D]/10 px-2.5 py-1.5">
            <AlertOctagon className="h-3.5 w-3.5 shrink-0 text-[#B83A2D]" />
            <span className="text-[11px] font-medium text-[#1F1D1A]">
              Failed to DLQ (Dead-Letter Queue)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SecondaryPipelineFlow({ steps }: { steps?: PipelineStep[] }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/55 p-3.5">
      <div className="relative space-y-2 border-l border-[#B83A2D]/35 pl-4 ml-1.5">
        {steps.map((step, idx) => (
          <div
            key={`${step.label}-${idx}`}
            className="relative flex items-center justify-between gap-3 rounded-lg border border-[#1F1D1A]/12 bg-[#F5F1E6]/90 px-3 py-2"
          >
            <span
              className="absolute -left-[21px] top-1/2 -translate-y-1/2 h-2 w-2 rounded-full border border-[#F5F1E6] bg-[#B83A2D]"
              aria-hidden="true"
            />
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[10px] font-semibold text-[#B83A2D] shrink-0">
                0{idx + 1}
              </span>
              <span className="font-mono text-xs font-medium text-[#1F1D1A] truncate">
                {step.label}
              </span>
            </div>
            {step.sublabel && (
              <span className="font-mono text-[10px] text-[#5A554E] shrink-0">
                {step.sublabel}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EngineeringSection({ projects }: Props) {
  const [showDiff, setShowDiff] = useState(false);
  const featuredProject = projects.find((p) => p.featured) ?? projects[0];
  const secondaryProjects = projects.filter((p) => p.id !== featuredProject?.id);

  return (
    <section id="engineering" className="py-20 sm:py-24">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#B83A2D]">
          <Terminal className="h-3.5 w-3.5" />
          [01] WORK &bull; ENGINEERING PROJECTS
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#1F1D1A]">
          Selected systems &amp; production architecture.
        </h2>
        <p className="mt-2 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#5A554E]">
          Interactive systems, data pipelines &amp; self-healing event gateways built for production
          reliability.
        </p>
      </div>

      <div id="projects-stack" className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CARD 1: VIGILHOOK (Featured, Full Width) */}
        {featuredProject && (
          <article className="lg:col-span-12 editorial-card p-6 sm:p-8 flex flex-col gap-5 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-serif text-3xl sm:text-4xl font-normal leading-none text-[#1F1D1A]">
                  {featuredProject.name}
                </h3>
                {featuredProject.badge && (
                  <span className="rounded-md border border-[#1F1D1A]/15 bg-[#EDE8DA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#5A554E]">
                    {featuredProject.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setShowDiff((v) => !v)}
                  className={`tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium transition-colors ${
                    showDiff
                      ? "border-[#B83A2D] bg-[#B83A2D]/10 text-[#B83A2D]"
                      : "border-[#1F1D1A]/15 bg-[#EDE8DA]/70 text-[#1F1D1A] hover:border-[#B83A2D]/50"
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
                    className="inline-flex items-center gap-1 text-[#B83A2D] hover:underline font-medium"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {featuredProject.github && (
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1F1D1A] hover:text-[#B83A2D] transition-colors font-medium"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub ↗</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-[15px] leading-relaxed text-[#5A554E] max-w-3xl">
              {featuredProject.description}
            </p>

            {featuredProject.id === "vigilhook" ? (
              <VigilHookVisualPipeline />
            ) : (
              <SecondaryPipelineFlow steps={featuredProject.pipelineSteps} />
            )}

            {showDiff && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/70 p-4 animate-fade-up">
                <div className="min-w-0">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#B83A2D] mb-2">
                    <span>Drifted Input (In-Memory PII Masked)</span>
                    <span>202 Accepted</span>
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] p-3 font-mono text-[11px] leading-relaxed text-[#1F1D1A]">
{`{
  "event": "invoice.paid",
  "customer_email": "[REDACTED_EMAIL]",
  "total_cents": 4900
}`}
                  </pre>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#2D5A3F] mb-2">
                    <span>Compiled Rule Output (Zero LLM)</span>
                    <span>0.54ms</span>
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-[#2D5A3F]/30 bg-[#F5F1E6] p-3 font-mono text-[11px] leading-relaxed text-[#1F1D1A]">
{`{
  "event": "invoice.paid",
  "email": "[REDACTED_EMAIL]",
  "amount": 4900
}`}
                  </pre>
                </div>
              </div>
            )}

            {/* Problem vs. Impact Split Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2 pt-6 border-t border-[#1F1D1A]/15">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B83A2D]">
                  THE PROBLEM
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#5A554E]">
                  {featuredProject.problem}
                </p>
              </div>
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2D5A3F]">
                  HOW IT WORKS &amp; THE IMPACT
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#5A554E]">
                  {featuredProject.impact}
                </p>
              </div>
            </div>

            {featuredProject.tags?.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#1F1D1A]/15 font-mono text-xs text-[#5A554E]">
                {featuredProject.tags.map((tag, idx) => (
                  <span
                    key={`${tag}-${idx}`}
                    className="rounded-md border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        )}

        {/* SECONDARY CASE STUDIES */}
        {secondaryProjects.map((p, idx) => (
          <article
            key={p.id || `${p.name}-${idx}`}
            className="lg:col-span-6 editorial-card p-6 flex flex-col justify-between gap-5 min-w-0"
          >
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl sm:text-[28px] font-normal leading-tight text-[#1F1D1A]">
                    {p.name}
                  </h3>
                  {p.badge && (
                    <span className="mt-1.5 inline-block rounded-md border border-[#1F1D1A]/15 bg-[#EDE8DA] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#5A554E]">
                      {p.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 shrink-0 font-mono text-xs">
                  <div className="flex items-center gap-2.5">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#B83A2D] hover:underline font-medium"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} GitHub`}
                        className="inline-flex items-center gap-1 text-[#1F1D1A] hover:text-[#B83A2D] transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  {p.highlightBadge && (
                    <span className="inline-flex items-center rounded-full border border-[#2D5A3F]/30 bg-[#2D5A3F]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2D5A3F]">
                      {p.highlightBadge}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#5A554E]">{p.description}</p>

              <SecondaryPipelineFlow steps={p.pipelineSteps} />

              {p.calloutStrip && (
                <div className="rounded-lg border border-[#B83A2D]/25 bg-[#B83A2D]/5 px-3.5 py-2 font-mono text-xs text-[#1F1D1A]">
                  {p.calloutStrip}
                </div>
              )}
            </div>

            {p.tags?.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#1F1D1A]/15 font-mono text-[11px] text-[#5A554E]">
                {p.tags.map((tag, tIdx) => (
                  <span
                    key={`${tag}-${tIdx}`}
                    className="rounded-md border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2.5 py-1"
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
