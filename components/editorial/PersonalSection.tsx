"use client";

import { useState, useEffect } from "react";
import { Palette, Feather, Headphones, Film, Sparkles, RefreshCw, Image as ImageIcon, X } from "lucide-react";
import type { PersonalEntry } from "@/data/portfolio";

interface Props {
  entries: PersonalEntry[];
}

interface SketchMeta {
  id: string;
  filename: string;
  updated_at: string;
}

const SHAYARI_COLLECTION = [
  {
    verse:
      "Kaagaz pe likhe lafz aur code ki lakeerein,\nKhamoshi mein dono hi apne maayne dhoondhti hain.",
    translation:
      "Words written on paper and lines of code, both search for their own meaning in silence.",
  },
  {
    verse:
      "Khamoshiyon ke kagaz par jo lafz utar jaate hain,\nWahi adhure khwab aksar kahaani ban jaate hain.",
    translation:
      "The words that descend onto pages of silence, those very unfinished dreams often become a story.",
  },
  {
    verse:
      "Raat ki chaadar mein chhupe hain kuch adhure khat,\nSubah ki roshni mein naye safar likhe jaate hain.",
    translation:
      "Hidden in the blanket of night are a few unfinished letters; in morning light, new journeys are written.",
  },
];

function getEntryIcon(id: string) {
  const lower = id.toLowerCase();
  if (lower.includes("frame") || lower.includes("sketch") || lower.includes("art")) {
    return Palette;
  }
  if (lower.includes("poetry") || lower.includes("shayari")) {
    return Feather;
  }
  if (lower.includes("music") || lower.includes("walk")) {
    return Headphones;
  }
  if (lower.includes("cinema") || lower.includes("japan")) {
    return Film;
  }
  return Sparkles;
}

export default function PersonalSection({ entries }: Props) {
  const [sherIndex, setSherIndex] = useState(0);
  const [sketches, setSketches] = useState<SketchMeta[]>([]);
  const [galleryOpen, setGalleryOpen] = useState(false);

  useEffect(() => {
    fetch("/api/sketch", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: SketchMeta[]) => {
        if (Array.isArray(d)) setSketches(d);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="personal" className="border-t border-hairline py-20 sm:py-24">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-filmAmber">
          <Feather className="h-3.5 w-3.5" />
          03 / BEYOND CODE &bull; PERSONAL SIDE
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
          const Icon = getEntryIcon(entry.id);
          const isShayariCard = entry.id === "poetry-shayari";
          const isArtCard = entry.id === "framesbyabhii";
          const activeSher = isShayariCard ? SHAYARI_COLLECTION[sherIndex] : null;
          const displayVerse = activeSher ? activeSher.verse : entry.verse;
          const displayTranslation = activeSher
            ? activeSher.translation
            : entry.verseTranslation;

          const badgeClass =
            entry.accent === "emerald"
              ? "border-emerald-500/30 bg-emerald-500/10 text-telemetryGreen"
              : entry.accent === "neutral"
              ? "border-zinc-700 bg-filmBlack text-zinc-300"
              : "border-amber-500/30 bg-amber-500/10 text-filmAmber";

          const iconColor =
            entry.accent === "emerald"
              ? "text-telemetryGreen"
              : entry.accent === "neutral"
              ? "text-zinc-300"
              : "text-filmAmber";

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
                    className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${badgeClass}`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{entry.badge}</span>
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{entry.meta}</span>
                </div>

                <h3 className="mt-4 flex items-center gap-2.5 font-serif text-2xl sm:text-3xl font-normal text-archiveCream">
                  <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
                  <span>{entry.title}</span>
                </h3>

                {displayVerse && (
                  <div
                    className={`mt-4 rounded-xl border border-hairline bg-gradient-to-br ${quoteGradient} p-4`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {entry.verseAuthor
                          ? "Charcoal & Oil Study // Literary Reels"
                          : `Original Couplet // Sher ${isShayariCard ? `${sherIndex + 1}/${SHAYARI_COLLECTION.length}` : ""}`}
                      </p>
                      {isShayariCard && (
                        <button
                          type="button"
                          onClick={() =>
                            setSherIndex((i) => (i + 1) % SHAYARI_COLLECTION.length)
                          }
                          className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-telemetryGreen hover:bg-emerald-500/20 transition-colors"
                        >
                          <RefreshCw className="h-2.5 w-2.5" />
                          <span>Next Sher</span>
                        </button>
                      )}
                    </div>
                    <blockquote className="mt-2 font-shayari italic text-xl sm:text-2xl leading-relaxed text-archiveCream whitespace-pre-line">
                      &ldquo;{displayVerse}&rdquo;
                    </blockquote>
                    {entry.verseAuthor && (
                      <p className="mt-1.5 font-mono text-[11px] text-filmAmber">
                        - {entry.verseAuthor}
                      </p>
                    )}
                    {displayTranslation && (
                      <p className="mt-2 text-xs italic text-zinc-400">{displayTranslation}</p>
                    )}
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#D4D1C9]">{entry.story}</p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4 flex items-center justify-between font-mono text-xs text-zinc-400">
                <span>{entry.footerLeft}</span>
                {isArtCard ? (
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    className="inline-flex items-center gap-1.5 text-filmAmber hover:underline"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>
                      {sketches.length > 0
                        ? `View Sketchbook (${sketches.length})`
                        : "Sketchbook Gallery"}
                    </span>
                  </button>
                ) : (
                  <span className={footerRightClass}>{entry.footerRight}</span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Sketchbook Lightbox Modal */}
      {galleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGalleryOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4 sm:p-6"
        >
          <div className="w-full max-w-3xl rounded-2xl border border-[#222226] bg-[#111113] p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#222226] pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-filmAmber">
                  @framesbyabhii
                </span>
                <h3 className="font-serif text-2xl text-archiveCream">
                  Charcoal &amp; Oil Sketchbook
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label="Close Sketchbook"
                className="rounded-lg border border-[#222226] bg-[#0A0A0B] p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sketches.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sketches.map((sk) => (
                  <div
                    key={sk.id}
                    className="overflow-hidden rounded-xl border border-[#222226] bg-[#0A0A0B]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/api/sketch?id=${encodeURIComponent(sk.id)}`}
                      alt={sk.filename}
                      className="h-56 w-full object-cover"
                    />
                    <div className="px-3.5 py-2.5 flex items-center justify-between font-mono text-xs">
                      <span className="text-[#F4F1EA] truncate">{sk.filename}</span>
                      <span className="text-[#8E8B84] text-[10px]">
                        {new Date(sk.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-[#222226] bg-[#0A0A0B] p-8 text-center">
                <Palette className="mx-auto h-8 w-8 text-filmAmber/70" />
                <p className="mt-3 font-serif text-xl text-archiveCream">
                  No sketches uploaded yet
                </p>
                <p className="mt-1.5 text-xs text-[#8E8B84] max-w-md mx-auto">
                  Open <strong className="text-[#F4F1EA]">Owner Studio</strong> in the top-right
                  navbar to upload charcoal or oil painting photos directly from your device.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
