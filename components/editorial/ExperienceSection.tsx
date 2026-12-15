"use client";

import { CheckCircle2, Briefcase, GraduationCap, Award, Activity, Layers } from "lucide-react";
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
        <strong className="font-semibold text-[#F4F1EA]">{prefix}:</strong> {rest}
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
  return (
    <section id="experience" className="border-t border-hairline py-20 sm:py-24">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
          <Briefcase className="h-3.5 w-3.5" />
          02 / EXPERIENCE &amp; EDUCATION
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl text-[#F4F1EA]">
          Career timeline &amp; verified credentials.
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#8E8B84]">
          Production engineering experience, enterprise integrations, academic background, and
          cloud/AI certifications.
        </p>
      </div>

      {/* Crisp 2-Column Split (Naturally Balanced Height, Zero Stretching) */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (7 cols): CAREER TIMELINE */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#8E8B84]">
            <Briefcase className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Career Timeline</span>
          </h3>

          <div className="space-y-4">
            {experience.map((exp, idx) => {
              const isCurrent = exp.period.toLowerCase().includes("present");

              return (
                <div
                  key={`${exp.company}-${idx}`}
                  className="bg-[#111113] border border-[#222226] rounded-xl p-6 hover:border-[#38383E] transition-colors"
                >
                  {/* Top Row: Company + Date/Location */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-bold text-[#F4F1EA]">{exp.company}</h4>
                    <span className="font-mono text-xs text-[#8E8B84]">
                      {exp.period} &bull; {exp.location}
                    </span>
                  </div>

                  {/* Role Row + CURRENT Badge */}
                  <div className="mt-1 flex flex-wrap items-center gap-2.5">
                    <p className="font-serif text-2xl text-[#D4D1C9]">{exp.role}</p>
                    {isCurrent && (
                      <span className="rounded border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#10B981]">
                        CURRENT
                      </span>
                    )}
                  </div>

                  {/* Well-explained single-column impact bullets */}
                  {exp.highlights?.length > 0 && (
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D4D1C9]">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isCurrent ? "bg-[#10B981]" : "bg-[#8E8B84]"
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

        {/* RIGHT COLUMN (5 cols): EDUCATION, CREDENTIALS & IMPACT */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#8E8B84]">
            <GraduationCap className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>Education &amp; Credentials</span>
          </h3>

          <div className="space-y-4">
            {/* Education Card */}
            {education.map((edu, idx) => (
              <div
                key={`${edu.degree}-${idx}`}
                className="bg-[#111113] border border-[#222226] rounded-xl p-6 hover:border-[#38383E] transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="text-base font-bold text-[#F4F1EA]">{edu.degree}</h4>
                  <span className="font-mono text-xs text-[#8E8B84]">
                    {edu.period}
                    {"location" in edu && edu.location ? ` • ${edu.location}` : ""}
                  </span>
                </div>
                <p className="mt-1.5 font-serif text-xl text-[#D4D1C9]">{edu.institution}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-[#D4D1C9]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                  <span>
                    {"honors" in edu && edu.honors ? `${edu.honors} • ` : ""}
                    <span className="font-mono text-xs font-semibold text-[#F4F1EA]">
                      CGPA {edu.cgpa}
                    </span>
                  </span>
                </p>
              </div>
            ))}

            {/* Verified Credentials Card */}
            <div className="bg-[#111113] border border-[#222226] rounded-xl p-6 hover:border-[#38383E] transition-colors">
              <h4 className="flex items-center gap-2 text-base font-bold text-[#F4F1EA]">
                <Award className="h-4 w-4 text-[#10B981]" />
                <span>Verified Credentials</span>
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#D4D1C9]">
                {certifications.slice(0, 3).map((cert, idx) => (
                  <li key={`${cert.name}-${idx}`} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      <strong className="font-medium text-[#F4F1EA]">{cert.name}</strong>
                      <span className="text-[#8E8B84]"> &bull; {cert.issuer}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Production Snapshot Card */}
            <div className="bg-[#111113] border border-[#222226] rounded-xl p-6 hover:border-[#38383E] transition-colors">
              <h4 className="flex items-center gap-2 text-base font-bold text-[#F4F1EA]">
                <Activity className="h-4 w-4 text-[#F59E0B]" />
                <span>Production Snapshot</span>
              </h4>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#222226] bg-[#0A0A0B] p-3">
                  <p className="font-mono text-lg font-bold text-[#10B981]">2+ Yrs</p>
                  <p className="mt-0.5 text-xs text-[#8E8B84]">.NET &amp; Angular Prod</p>
                </div>
                <div className="rounded-lg border border-[#222226] bg-[#0A0A0B] p-3">
                  <p className="font-mono text-lg font-bold text-[#F4F1EA]">20,000+</p>
                  <p className="mt-0.5 text-xs text-[#8E8B84]">Candidates Served</p>
                </div>
                <div className="rounded-lg border border-[#222226] bg-[#0A0A0B] p-3">
                  <p className="font-mono text-lg font-bold text-[#F59E0B]">6+ APIs</p>
                  <p className="mt-0.5 text-xs text-[#8E8B84]">Workday, SAP, HubSpot</p>
                </div>
                <div className="rounded-lg border border-[#222226] bg-[#0A0A0B] p-3">
                  <p className="font-mono text-lg font-bold text-[#F4F1EA]">&lt;1 ms</p>
                  <p className="mt-0.5 text-xs text-[#8E8B84]">Deterministic Rules</p>
                </div>
              </div>
            </div>

            {/* Core Technical Stack Card */}
            <div className="bg-[#111113] border border-[#222226] rounded-xl p-6 hover:border-[#38383E] transition-colors">
              <h4 className="flex items-center gap-2 text-base font-bold text-[#F4F1EA]">
                <Layers className="h-4 w-4 text-[#10B981]" />
                <span>Core Technical Stack</span>
              </h4>
              <div className="mt-4 space-y-3">
                {Object.entries(skills).map(([group, items]) => (
                  <div key={group}>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#10B981] mb-1.5">
                      {group}
                    </span>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[#D4D1C9]">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-[#222226] bg-[#0A0A0B] px-2 py-0.5"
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
