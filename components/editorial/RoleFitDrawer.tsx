"use client";

import { useState, useEffect } from "react";
import { Sparkles, X, CheckCircle2, Loader2 } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const PRESETS = [
  {
    label: ".NET Backend Engineer",
    jd: "Looking for a Backend Engineer with 2+ years of C#, .NET 8/9, ASP.NET Core Web API, SQL Server, Entity Framework Core, and webhook/event-driven architecture experience.",
  },
  {
    label: "Full Stack .NET + Angular",
    jd: "Full Stack Developer experienced in migrating legacy .NET Framework & MVC apps to .NET 8 and Angular 19, TypeScript, SQL Server optimization, and enterprise CRM/ATS integrations.",
  },
  {
    label: "AI / RAG Systems Engineer",
    jd: "Engineer who can build multi-agent LLM pipelines, RAG retrieval systems, streaming SSE endpoints, and cost-optimized AI routing in C#/.NET or Python.",
  },
];

function localHeuristicMatch(jd: string): { score: string; matches: string[]; summary: string } {
  const lower = jd.toLowerCase();
  const matches: string[] = [];

  if (lower.includes(".net") || lower.includes("c#") || lower.includes("asp.net")) {
    matches.push(
      "iMocha (Sep 2024 – Present): Migrated core RESTful Web APIs from .NET Framework 4.5 to .NET 8; built VigilHook on .NET 9 with System.Threading.Channels."
    );
  }
  if (lower.includes("angular") || lower.includes("typescript") || lower.includes("mvc") || lower.includes("full stack")) {
    matches.push(
      "Angular 19 Migration: Migrated legacy ASP.NET MVC admin modules to Angular 19 with full functional parity at iMocha."
    );
  }
  if (lower.includes("sql") || lower.includes("database") || lower.includes("postgres") || lower.includes("report")) {
    matches.push(
      "High-Scale Data: Engineered a SQL Server Report Function Engine serving 20,000+ candidates with optimized T-SQL queries and indexing; PostgreSQL + AES-256 in VigilHook."
    );
  }
  if (lower.includes("webhook") || lower.includes("integration") || lower.includes("crm") || lower.includes("api")) {
    matches.push(
      "Enterprise Integrations: Built production integrations for Workday, SAP, Workable, Oracle ATS, Kombo, and HubSpot CRM, plus Playwright PDF generation."
    );
  }
  if (lower.includes("ai") || lower.includes("rag") || lower.includes("llm") || lower.includes("agent")) {
    matches.push(
      "AI Infrastructure: Built Multi-Agent AI Customer Support Pipeline (.NET Minimal API, RAG on SQLite, Gemini/Groq/Ollama router) cutting token usage by 75%."
    );
  }

  if (matches.length === 0) {
    matches.push(
      "Core Engineering: 2+ years of production .NET 8/9, C#, Angular 19, and SQL Server experience at iMocha serving 20,000+ candidates.",
      "Cloud & AI Certified: Microsoft Azure Fundamentals (AZ-900), AWS Cloud Practitioner, and Anthropic Claude Code in Action."
    );
  }

  const score = matches.length >= 3 ? "Strong Match (92%)" : matches.length >= 2 ? "Strong Match (85%)" : "Good Match (78%)";
  return {
    score,
    matches,
    summary:
      "Abhishek combines production enterprise .NET 8/9 + Angular 19 modernization at iMocha with systems-level open-source work (VigilHook) and multi-agent AI pipelines.",
  };
}

export default function RoleFitDrawer({ open, onClose }: Props) {
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiAnswer, setAiAnswer] = useState<string>("");
  const [heuristic, setHeuristic] = useState<ReturnType<typeof localHeuristicMatch> | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const analyze = async (inputJd?: string) => {
    const text = (inputJd ?? jd).trim();
    if (!text || loading) return;
    setLoading(true);
    setAiAnswer("");
    setHeuristic(null);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `Evaluate Abhishek Nikam's role fit for this job description. Be concise, cite specific projects (VigilHook, iMocha, Multi-Agent Pipeline) and certifications:\n\n${text}`,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { answer?: string };
        if (data.answer && !data.answer.toLowerCase().includes("not configured")) {
          setAiAnswer(data.answer);
          setLoading(false);
          return;
        }
      }
    } catch {
      // fall through to local evidence matcher
    }

    setHeuristic(localHeuristicMatch(text));
    setLoading(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Role Fit Analyzer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xs"
    >
      <div className="h-full w-full max-w-lg border-l border-hairline bg-studioSurface p-6 sm:p-7 shadow-2xl overflow-y-auto animate-drawer flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-telemetryGreen" />
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-telemetryGreen">
                  Role Fit Analyzer
                </span>
                <h3 className="text-sm font-bold text-archiveCream">
                  Match Job Description to Evidence
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Role Fit Drawer"
              className="rounded-lg border border-hairline bg-filmBlack p-1.5 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                Quick Role Presets
              </span>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setJd(preset.jd);
                      analyze(preset.jd);
                    }}
                    className="rounded-lg border border-hairline bg-filmBlack px-3 py-1.5 font-mono text-[11px] text-zinc-300 hover:border-telemetryGreen/50 hover:text-telemetryGreen transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                Paste Job Description or Requirements
              </label>
              <textarea
                rows={5}
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste a .NET, Angular, Backend, or Full Stack job description..."
                className="mt-1.5 w-full rounded-xl border border-hairline bg-filmBlack px-3.5 py-2.5 text-xs text-archiveCream placeholder-zinc-600 focus:border-telemetryGreen focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => analyze()}
              disabled={loading || !jd.trim()}
              className="tactile-btn w-full inline-flex items-center justify-center gap-2 rounded-xl bg-telemetryGreen px-4 py-2.5 font-mono text-xs font-bold text-filmBlack hover:bg-emerald-400 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analyzing Evidence...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Analyze Role Fit</span>
                </>
              )}
            </button>

            {aiAnswer && (
              <div className="rounded-xl border border-telemetryGreen/30 bg-filmBlack p-4 space-y-2 animate-fade-up">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-telemetryGreen">
                  AI Evidence Breakdown
                </span>
                <p className="text-xs sm:text-sm leading-relaxed text-[#D4D1C9] whitespace-pre-line">
                  {aiAnswer}
                </p>
              </div>
            )}

            {heuristic && (
              <div className="rounded-xl border border-telemetryGreen/30 bg-filmBlack p-4 space-y-3 animate-fade-up">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-telemetryGreen">
                    Evidence Breakdown
                  </span>
                  <span className="rounded-full border border-telemetryGreen/30 bg-telemetryGreen/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-telemetryGreen">
                    {heuristic.score}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#D4D1C9]">{heuristic.summary}</p>
                <ul className="space-y-2 text-xs text-[#D4D1C9]">
                  {heuristic.matches.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-telemetryGreen" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 border-t border-hairline pt-4 font-mono text-[11px] text-zinc-500 flex items-center justify-between">
          <span>Powered by abhishek-os Evidence Engine</span>
          <a href="/api/cv?download=1" className="text-telemetryGreen hover:underline">
            Download CV &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
