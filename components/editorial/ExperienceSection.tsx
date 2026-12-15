"use client";

import type { PortfolioViewData } from "@/hooks/usePortfolioData";

interface Props {
  experience: PortfolioViewData["experience"];
  education: PortfolioViewData["education"];
  skills: PortfolioViewData["skills"];
  certifications: PortfolioViewData["certifications"];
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
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
          02 / EXPERIENCE &amp; CREDENTIALS
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl text-archiveCream">
          Career timeline, technical stack &amp; certifications.
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-400">
          Production engineering experience, academic credentials, and verified cloud and AI
          certifications.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN (7 Cols): Career & Education */}
        <div className="editorial-card p-6 sm:p-8 lg:col-span-7">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
            Career &amp; Education
          </h3>

          <div className="mt-7 space-y-8 border-l border-hairline pl-5">
            {experience.map((exp, idx) => {
              const isCurrent = exp.period.toLowerCase().includes("present");
              return (
                <div key={`${exp.company}-${idx}`} className="relative">
                  <span
                    className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-filmBlack ${
                      isCurrent ? "bg-telemetryGreen" : "bg-zinc-500"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-xl sm:text-2xl text-archiveCream">
                      {exp.role}
                    </h4>
                    {isCurrent ? (
                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-telemetryGreen">
                        {exp.period}
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-zinc-400">{exp.period}</span>
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-zinc-400">
                    {exp.company} &bull; {exp.location}
                  </p>
                  {exp.highlights?.length > 0 && (
                    <ul className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed text-[#D4D1C9]">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}

            {education.map((edu, idx) => (
              <div key={`${edu.degree}-${idx}`} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-filmBlack bg-filmAmber" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-xl sm:text-2xl text-archiveCream">
                    {edu.degree}
                  </h4>
                  <span className="font-mono text-xs text-filmAmber">{edu.period}</span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-zinc-400">
                  {edu.institution}
                  {"location" in edu && edu.location ? ` • ${edu.location}` : ""}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-[#D4D1C9]">
                  {"honors" in edu && edu.honors ? `${edu.honors} • ` : ""}
                  <span className="font-mono text-xs font-semibold text-archiveCream">
                    CGPA: {edu.cgpa}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN (5 Cols): Technical Stack & Certifications */}
        <div className="space-y-6 lg:col-span-5">
          <div className="editorial-card p-6 sm:p-7">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
              Technical Stack
            </h3>

            <div className="mt-5 space-y-4">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group}>
                  <span className="block font-mono text-[11px] text-telemetryGreen mb-2">
                    {group}
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs text-zinc-200">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-hairline bg-filmBlack px-2.5 py-1"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="editorial-card p-6 sm:p-7">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
              Verified Certifications
            </h3>

            <div className="mt-4 space-y-3">
              {certifications.slice(0, 3).map((cert, idx) => {
                const code = "code" in cert && cert.code ? cert.code : cert.issuer.toUpperCase();
                const badgeStyle =
                  idx === 0
                    ? "bg-emerald-500/10 text-telemetryGreen"
                    : idx === 1
                    ? "bg-amber-500/10 text-filmAmber"
                    : "bg-zinc-800 text-zinc-300";

                return (
                  <div
                    key={`${cert.name}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-filmBlack p-3.5"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-archiveCream">
                        {cert.name}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500">{cert.issuer}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${badgeStyle}`}
                    >
                      {code === "CLF-C02" ? "AWS" : code}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
