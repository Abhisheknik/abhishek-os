"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Award,
  Activity,
  Layers,
  Workflow,
} from "lucide-react";
import type { PortfolioViewData } from "@/hooks/usePortfolioData";

interface Props {
  experience: PortfolioViewData["experience"];
  education: PortfolioViewData["education"];
  skills: PortfolioViewData["skills"];
  certifications: PortfolioViewData["certifications"];
}

function HighlightBullet({ text }: { text: string }) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 36) {
    const prefix = text.slice(0, colonIdx);
    const rest = text.slice(colonIdx + 1).trim();
    return (
      <span>
        <strong className="font-semibold text-[#1F1D1A]">{prefix}:</strong> {rest}
      </span>
    );
  }
  return <span>{text}</span>;
}

export default function ExperienceSection({
  experience,
  education,
  skills,
  certifications,
}: Props) {
  const [showImochaArch, setShowImochaArch] = useState(false);

  return (
    <section id="experience" className="border-t border-[#1F1D1A]/15 py-20 sm:py-24">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#B83A2D]">
          <Briefcase className="h-3.5 w-3.5" />
          [02] SYSTEMS &bull; EXPERIENCE &amp; EDUCATION
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl text-[#1F1D1A]">
          Career timeline &amp; verified credentials.
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5A554E]">
          Production engineering experience, enterprise integrations, academic background, and
          cloud/AI certifications.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (7 cols): CAREER TIMELINE */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#5A554E]">
            <Briefcase className="h-3.5 w-3.5 text-[#B83A2D]" />
            <span>Career Timeline</span>
          </h3>

          <div className="space-y-4">
            {experience.map((exp, idx) => {
              const isCurrent = exp.period.toLowerCase().includes("present");
              const isImocha = exp.company.toLowerCase().includes("imocha");

              return (
                <div key={`${exp.company}-${idx}`} className="editorial-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-bold text-[#1F1D1A]">{exp.company}</h4>
                    <span className="font-mono text-xs text-[#5A554E]">
                      {exp.period} &bull; {exp.location}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <p className="font-serif text-2xl text-[#5A554E]">{exp.role}</p>
                      {isCurrent && (
                        <span className="rounded border border-[#2D5A3F]/30 bg-[#2D5A3F]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#2D5A3F]">
                          CURRENT
                        </span>
                      )}
                    </div>

                    {isImocha && (
                      <button
                        type="button"
                        onClick={() => setShowImochaArch((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          showImochaArch
                            ? "border-[#B83A2D] bg-[#B83A2D]/10 text-[#B83A2D]"
                            : "border-[#1F1D1A]/15 bg-[#EDE8DA]/70 text-[#1F1D1A] hover:border-[#B83A2D]/50"
                        }`}
                      >
                        <Workflow className="h-3 w-3" />
                        <span>{showImochaArch ? "Hide Architecture" : "Production Architecture"}</span>
                      </button>
                    )}
                  </div>

                  {isImocha && showImochaArch && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-3.5 animate-fade-up">
                      <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#F5F1E6] p-3">
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#B83A2D]">
                          01 / Frontend Migration
                        </span>
                        <p className="mt-1 font-mono text-xs font-medium text-[#1F1D1A]">
                          ASP.NET MVC &rarr; Angular 19
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#5A554E]">
                          Admin modules with full functional parity
                        </p>
                      </div>
                      <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#F5F1E6] p-3">
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#B83A2D]">
                          02 / Backend Modernization
                        </span>
                        <p className="mt-1 font-mono text-xs font-medium text-[#1F1D1A]">
                          .NET Framework 4.5 &rarr; .NET 8
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#5A554E]">
                          Core RESTful Web APIs + App Insights
                        </p>
                      </div>
                      <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#F5F1E6] p-3">
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#2D5A3F]">
                          03 / Report &amp; PDF Engines
                        </span>
                        <p className="mt-1 font-mono text-xs font-medium text-[#1F1D1A]">
                          SQL Server (20,000+) &amp; Playwright
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#5A554E]">
                          Indexed T-SQL aggregation &amp; fast PDF export
                        </p>
                      </div>
                      <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#F5F1E6] p-3">
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#2D5A3F]">
                          04 / Enterprise Ecosystem
                        </span>
                        <p className="mt-1 font-mono text-xs font-medium text-[#1F1D1A]">
                          Workday, SAP, Oracle ATS, HubSpot
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#5A554E]">
                          Workable, Kombo &amp; subscription billing
                        </p>
                      </div>
                    </div>
                  )}

                  {exp.highlights?.length > 0 && (
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5A554E]">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isCurrent ? "bg-[#B83A2D]" : "bg-[#5A554E]"
                            }`}
                          />
                          <HighlightBullet text={h} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): EDUCATION, CREDENTIALS, SNAPSHOT & STACK */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#5A554E]">
            <GraduationCap className="h-3.5 w-3.5 text-[#B83A2D]" />
            <span>Education &amp; Credentials</span>
          </h3>

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div key={`${edu.degree}-${idx}`} className="editorial-card p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="text-base font-bold text-[#1F1D1A]">{edu.degree}</h4>
                  <span className="font-mono text-xs text-[#5A554E]">
                    {edu.period}
                    {"location" in edu && edu.location ? ` • ${edu.location}` : ""}
                  </span>
                </div>
                <p className="mt-1.5 font-serif text-xl text-[#5A554E]">{edu.institution}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-[#5A554E]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B83A2D]" />
                  <span>
                    {"honors" in edu && edu.honors ? `${edu.honors} • ` : ""}
                    <span className="font-mono text-xs font-semibold text-[#1F1D1A]">
                      CGPA {edu.cgpa}
                    </span>
                  </span>
                </p>
              </div>
            ))}

            <div className="editorial-card p-6">
              <h4 className="flex items-center gap-2 text-base font-bold text-[#1F1D1A]">
                <Award className="h-4 w-4 text-[#B83A2D]" />
                <span>Verified Credentials</span>
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#5A554E]">
                {certifications.slice(0, 3).map((cert, idx) => (
                  <li key={`${cert.name}-${idx}`} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2D5A3F]" />
                    <span>
                      <strong className="font-medium text-[#1F1D1A]">{cert.name}</strong>
                      <span> &bull; {cert.issuer}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="editorial-card p-6">
              <h4 className="flex items-center gap-2 text-base font-bold text-[#1F1D1A]">
                <Activity className="h-4 w-4 text-[#B83A2D]" />
                <span>Production Snapshot</span>
              </h4>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#EDE8DA]/60 p-3">
                  <p className="font-mono text-lg font-bold text-[#2D5A3F]">2+ Yrs</p>
                  <p className="mt-0.5 text-xs text-[#5A554E]">.NET &amp; Angular Prod</p>
                </div>
                <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#EDE8DA]/60 p-3">
                  <p className="font-mono text-lg font-bold text-[#1F1D1A]">20,000+</p>
                  <p className="mt-0.5 text-xs text-[#5A554E]">Candidates Served</p>
                </div>
                <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#EDE8DA]/60 p-3">
                  <p className="font-mono text-lg font-bold text-[#B83A2D]">6+ APIs</p>
                  <p className="mt-0.5 text-xs text-[#5A554E]">Workday, SAP, HubSpot</p>
                </div>
                <div className="rounded-lg border border-[#1F1D1A]/12 bg-[#EDE8DA]/60 p-3">
                  <p className="font-mono text-lg font-bold text-[#1F1D1A]">&lt;1 ms</p>
                  <p className="mt-0.5 text-xs text-[#5A554E]">Deterministic Rules</p>
                </div>
              </div>
            </div>

            <div className="editorial-card p-6">
              <h4 className="flex items-center gap-2 text-base font-bold text-[#1F1D1A]">
                <Layers className="h-4 w-4 text-[#B83A2D]" />
                <span>Core Technical Stack</span>
              </h4>
              <div className="mt-4 space-y-3">
                {Object.entries(skills).map(([group, items]) => (
                  <div key={group}>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#B83A2D] mb-1.5">
                      {group}
                    </span>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[#5A554E]">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2 py-0.5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
