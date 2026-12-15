"use client";

import type { PersonalEntry } from "@/data/portfolio";

interface Props {
  entries: PersonalEntry[];
}

export default function PersonalSection({ entries }: Props) {
  return (
    <section id="personal" className="border-t border-hairline py-20 sm:py-24">
      <div>
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-filmAmber">
          03 / BEYOND CODE &mdash; PERSONAL SIDE
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl text-archiveCream">
          The human behind the terminal.
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-400">
          Outside of backend engineering, I explore traditional sketching and painting, write
          late-night poetry and shayari, listen to classical ragas and ghazals, and look toward
          Japan as my dream destination.
        </p>
      </div>

      <div id="personal-grid" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {entries.map((entry) => {
          const badgeClass =
            entry.accent === "emerald"
              ? "border-emerald-500/30 bg-emerald-500/10 text-telemetryGreen"
              : entry.accent === "neutral"
              ? "border-zinc-700 bg-filmBlack text-zinc-300"
              : "border-amber-500/30 bg-amber-500/10 text-filmAmber";

          const footerRightClass =
            entry.accent === "emerald"
              ? "text-telemetryGreen"
              : entry.accent === "neutral"
              ? "text-zinc-300"
              : "text-filmAmber";

          const quoteGradient =
            entry.accent === "emerald"
              ? "from-zinc-900 via-filmBlack to-emerald-950/20"
              : "from-zinc-900 via-filmBlack to-amber-950/25";

          return (
            <article
              key={entry.id}
              className="editorial-card p-6 sm:p-8 flex flex-col justify-between animate-fade-up"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${badgeClass}`}
                  >
                    {entry.badge}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{entry.meta}</span>
                </div>

                <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-normal text-archiveCream">
                  {entry.title}
                </h3>

                {entry.verse && (
                  <div
                    className={`mt-4 rounded-xl border border-hairline bg-gradient-to-br ${quoteGradient} p-4`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {entry.verseAuthor
                        ? "Charcoal & Oil Study // Literary Reels"
                        : "Original Couplet // Sher"}
                    </p>
                    <blockquote className="mt-2 font-shayari italic text-xl sm:text-2xl leading-relaxed text-archiveCream whitespace-pre-line">
                      &ldquo;{entry.verse}&rdquo;
                    </blockquote>
                    {entry.verseAuthor && (
                      <p className="mt-1.5 font-mono text-[11px] text-filmAmber">
                        &mdash; {entry.verseAuthor}
                      </p>
                    )}
                    {entry.verseTranslation && (
                      <p className="mt-2 text-xs italic text-zinc-400">
                        {entry.verseTranslation}
                      </p>
                    )}
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#D4D1C9]">{entry.story}</p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4 flex items-center justify-between font-mono text-xs text-zinc-400">
                <span>{entry.footerLeft}</span>
                <span className={footerRightClass}>{entry.footerRight}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
