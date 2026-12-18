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
    <section id="personal" className="border-t border-[#1F1D1A]/15 py-20 sm:py-24">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#B83A2D]">
          <Feather className="h-3.5 w-3.5" />
          [03] CRAFT &bull; BEYOND CODE
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl text-[#1F1D1A]">
          Craft beyond code.
        </h2>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5A554E]">
          Outside of backend engineering, I explore traditional charcoal sketching and oil painting,
          write late-night poetry and shayari, listen to classical ragas and ghazals, and draw
          design inspiration from Japan.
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

          return (
            <article
              key={entry.id}
              className="editorial-card p-6 sm:p-8 flex flex-col justify-between animate-fade-up"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#B83A2D]/25 bg-[#B83A2D]/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#B83A2D]">
                    <Icon className="h-3 w-3" />
                    <span>{entry.badge}</span>
                  </span>
                  <span className="font-mono text-xs text-[#5A554E]">{entry.meta}</span>
                </div>

                <h3 className="mt-4 flex items-center gap-2.5 font-serif text-2xl sm:text-3xl font-normal text-[#1F1D1A]">
                  <Icon className="h-5 w-5 shrink-0 text-[#B83A2D]" />
                  <span>{entry.title}</span>
                </h3>

                {displayVerse && (
                  <div className="mt-4 rounded-xl border border-[#1F1D1A]/12 bg-[#EDE8DA]/65 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#5A554E]">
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
                          className="inline-flex items-center gap-1 rounded border border-[#B83A2D]/30 bg-[#F5F1E6] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#B83A2D] hover:bg-[#B83A2D]/10 transition-colors"
                        >
                          <RefreshCw className="h-2.5 w-2.5" />
                          <span>Next Sher</span>
                        </button>
                      )}
                    </div>
                    <blockquote className="mt-2 font-shayari italic text-xl sm:text-2xl leading-relaxed text-[#1F1D1A] whitespace-pre-line">
                      &ldquo;{displayVerse}&rdquo;
                    </blockquote>
                    {entry.verseAuthor && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#B83A2D]">
                        - {entry.verseAuthor}
                      </p>
                    )}
                    {displayTranslation && (
                      <p className="mt-2 text-xs italic text-[#5A554E]">{displayTranslation}</p>
                    )}
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#5A554E]">{entry.story}</p>

                {isArtCard && sketches.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {sketches.slice(0, 3).map((sk) => (
                      <button
                        key={sk.id}
                        type="button"
                        onClick={() => setGalleryOpen(true)}
                        className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA]"
                      >
                        <img
                          src={`/api/sketch?id=${encodeURIComponent(sk.id)}`}
                          alt={sk.filename || "Sketch"}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#1F1D1A]/15 pt-4 flex items-center justify-between font-mono text-xs text-[#5A554E]">
                <span>{entry.footerLeft}</span>
                {isArtCard ? (
                  <button
                    type="button"
                    onClick={() => setGalleryOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[#B83A2D] hover:underline font-medium"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>
                      {sketches.length > 0
                        ? `View Sketchbook (${sketches.length})`
                        : "Sketchbook Gallery"}
                    </span>
                  </button>
                ) : (
                  <span className="text-[#B83A2D] font-medium">{entry.footerRight}</span>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/60 backdrop-blur-xs p-4 sm:p-6"
        >
          <div className="w-full max-w-3xl rounded-2xl border border-[#1F1D1A]/20 bg-[#F5F1E6] p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#1F1D1A]/15 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#B83A2D]">
                  @framesbyabhii
                </span>
                <h3 className="font-serif text-2xl text-[#1F1D1A]">
                  Charcoal &amp; Oil Sketchbook
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label="Close Sketchbook"
                className="rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA] p-1.5 text-[#5A554E] hover:text-[#1F1D1A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sketches.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sketches.map((sk) => (
                  <div
                    key={sk.id}
                    className="overflow-hidden rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/api/sketch?id=${encodeURIComponent(sk.id)}`}
                      alt={sk.filename}
                      className="h-56 w-full object-cover"
                    />
                    <div className="px-3.5 py-2.5 flex items-center justify-between font-mono text-xs">
                      <span className="text-[#1F1D1A] truncate">{sk.filename}</span>
                      <span className="text-[#5A554E] text-[10px]">
                        {new Date(sk.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-8 text-center">
                <Palette className="mx-auto h-8 w-8 text-[#B83A2D]/70" />
                <p className="mt-3 font-serif text-xl text-[#1F1D1A]">
                  No sketches uploaded yet
                </p>
                <p className="mt-1.5 text-xs text-[#5A554E] max-w-md mx-auto">
                  Open <strong className="text-[#1F1D1A]">Owner Studio</strong> in the top-right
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
