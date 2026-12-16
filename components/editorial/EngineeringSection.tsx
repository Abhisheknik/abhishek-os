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
} from "lucide-react";
import type { EditorialProject, PipelineStep } from "@/types";

interface Props {
  projects: EditorialProject[];
}

function VigilHookVisualPipeline() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1.2fr] gap-2.5 items-stretch">
      {/* 1. INGEST */}
      <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#F59E0B]">
            <span>1. INGEST</span>
            <Webhook className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#F4F1EA]">Incoming Webhook</p>
          <p className="mt-1 text-[11px] leading-snug text-[#8E8B84]">
            Stripe, Shopify, Workday
          </p>
        </div>
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#10B981]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            202 Accepted
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#F59E0B]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 2. SANITIZE */}
      <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#F59E0B]">
            <span>2. SANITIZE</span>
            <ShieldCheck className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#F4F1EA]">Zero-PII Masking</p>
          <p className="mt-1 text-[11px] leading-snug text-[#8E8B84]">
            Masks emails, phones in memory via AES-256
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#F59E0B]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 3. DETECT & HEAL */}
      <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#F59E0B]">
            <span>3. DETECT &amp; HEAL</span>
            <ScanSearch className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#F4F1EA]">Schema Drift Intercept</p>
          <p className="mt-1 text-[11px] leading-snug text-[#8E8B84]">
            Compares against expected JSON schema
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#F59E0B]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 4. REPAIR (<1ms) */}
      <div className="rounded-xl border border-[#F59E0B]/30 bg-[#0A0A0B] p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#F59E0B]">
            <span>4. REPAIR (&lt;1ms)</span>
            <Zap className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-xs font-semibold text-[#F4F1EA]">Deterministic Rules</p>
          <p className="mt-1 text-[11px] leading-snug text-[#8E8B84]">
            Fixes broken fields instantly without LLM latency
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center text-[#F59E0B]/70">
        <ArrowRight className="hidden lg:block h-4 w-4" />
        <ArrowDown className="lg:hidden h-4 w-4" />
      </div>

      {/* 5. DISPATCH (Branching Endpoint) */}
      <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-3.5 flex flex-col justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-[#8E8B84]">
          5. DISPATCH
        </span>
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
            <span className="text-[11px] font-medium text-[#F4F1EA]">Delivered to App</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5">
            <AlertOctagon className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
            <span className="text-[11px] font-medium text-[#D4D1C9]">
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
    <div className="rounded-xl border border-[#222226] bg-[#0A0A0B] p-3.5">
      <div className="relative space-y-2 border-l border-[#F59E0B]/30 pl-4 ml-1.5">
        {steps.map((step, idx) => (
          <div
            key={`${step.label}-${idx}`}
            className="relative flex items-center justify-between gap-3 rounded-lg border border-[#1F1F23] bg-[#111113] px-3 py-2"
          >
            <span
              className="absolute -left-[21px] top-1/2 -translate-y-1/2 h-2 w-2 rounded-full border border-[#0A0A0B] bg-[#F59E0B]"
              aria-hidden="true"
            />
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[10px] font-semibold text-[#F59E0B] shrink-0">
                0{idx + 1}
              </span>
              <span className="font-mono text-xs font-medium text-[#F4F1EA] truncate">
                {step.label}
              </span>
            </div>
            {step.sublabel && (
              <span className="font-mono text-[10px] text-[#8E8B84] shrink-0">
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
    <section id="engineering" className="border-t border-hairline py-20 sm:py-24">
      <div>
        <h2 className="font-serif text-[32px] font-normal tracking-tight text-[#F4F1EA]">
          <span className="text-[#F59E0B]">01 /</span> ENGINEERING PROJECTS
        </h2>
        <p className="mt-2 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#8E8B84]">
          Interactive systems, data pipelines &amp; self-healing event gateways built for production
          reliability.
        </p>
      </div>

      <div id="projects-stack" className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CARD 1: VIGILHOOK (Featured, Full Width) */}
        {featuredProject && (
          <article className="lg:col-span-12 bg-[#111113] border border-[#222226] rounded-2xl p-6 sm:p-8 flex flex-col gap-5 hover:border-[#38383E] transition-colors min-w-0">
            {/* Top Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-serif text-3xl sm:text-4xl font-normal leading-none text-[#F4F1EA]">
                  {featuredProject.name}
                </h3>
                {featuredProject.badge && (
                  <span className="rounded-md border border-[#2E2E35] bg-[#222226] px-2.5 py-1 font-mono text-[11px] font-medium text-[#D4D1C9]">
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
                    className="inline-flex items-center gap-1 text-[#F59E0B] hover:text-amber-300 transition-colors"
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
                    className="inline-flex items-center gap-1 text-[#F59E0B] hover:text-amber-300 transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub ↗</span>
                  </a>
                )}
              </div>
            </div>

            {/* Plain-English Subtitle */}
            <p className="text-[15px] leading-relaxed text-[#D4D1C9] max-w-3xl">
              {featuredProject.description}
            </p>

            {/* 5-Stage Visual Pipeline Flowchart */}
            {featuredProject.id === "vigilhook" ? (
              <VigilHookVisualPipeline />
            ) : (
              <SecondaryPipelineFlow steps={featuredProject.pipelineSteps} />
            )}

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

            {/* Problem vs. Impact Split Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2 pt-6 border-t border-[#222226]">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-400">
                  THE PROBLEM
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D1C9]">
                  {featuredProject.problem}
                </p>
              </div>
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
                  HOW IT WORKS &amp; THE IMPACT
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D1C9]">
                  {featuredProject.impact}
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
            className="lg:col-span-6 bg-[#111113] border border-[#222226] rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#38383E] transition-colors min-w-0"
          >
            <div className="space-y-4">
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl sm:text-[26px] font-normal leading-tight text-[#F4F1EA]">
                    {p.name}
                  </h3>
                  {p.badge && (
                    <span className="mt-1.5 inline-block rounded-md border border-[#2E2E35] bg-[#222226] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#D4D1C9]">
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
                        className="inline-flex items-center gap-1 text-[#F59E0B] hover:text-amber-300 transition-colors"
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
                        className="inline-flex items-center gap-1 text-[#F59E0B] hover:text-amber-300 transition-colors"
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

              {/* Plain-English Summary */}
              <p className="text-sm leading-relaxed text-[#D4D1C9]">{p.description}</p>

              {/* Clean 5-Node Grid Pipeline (zero dangling arrows) */}
              <SecondaryPipelineFlow steps={p.pipelineSteps} />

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
