"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import type { EditorialProject } from "@/types";
import type { PersonalEntry } from "@/data/portfolio";
import MacroPadHero, {
  MACRO_KEYS,
  playSwitchThock,
  type MacroSectionKey,
} from "@/components/editorial/MacroPadHero";
import MacroPadSections from "@/components/editorial/MacroPadSections";
import RoleFitDrawer from "@/components/editorial/RoleFitDrawer";
import InteractiveDrawer from "@/components/editorial/InteractiveDrawer";
import OwnerProtocol from "@/components/owner/OwnerProtocol";

export default function Home() {
  const { data, refresh, setData } = usePortfolioData();
  const [activeKey, setActiveKey] = useState<MacroSectionKey>("HOME");
  const [muted, setMuted] = useState(false);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [roleFitOpen, setRoleFitOpen] = useState(false);
  const [interactiveOpen, setInteractiveOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const [ownerAction, setOwnerAction] = useState<"new-project" | { editProject: EditorialProject } | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [nowStatus, setNowStatus] = useState({
    reading: "White Nights (Dostoevsky)",
    listening: "Indian Classical & Ghazals",
    studying: "Japanese N4",
    building: "VigilHook",
  });
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const selectKey = useCallback(
    (key: MacroSectionKey, scrollToContent = true, delayMs = 200) => {
      playSwitchThock(audioCtxRef, muted);
      setActiveKey(key);
      if (!scrollToContent) return;

      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      const doScroll = () => {
        contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      };

      if (delayMs > 0) {
        scrollTimerRef.current = setTimeout(doScroll, delayMs);
      } else {
        doScroll();
      }
    },
    [muted]
  );

  useEffect(() => {
    fetch("/api/cms/now", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: Partial<typeof nowStatus>) => {
        if (d.reading) setNowStatus((prev) => ({ ...prev, ...d }));
      })
      .catch(() => {});

    try {
      if (localStorage.getItem("abhishek_theme") === "dark") {
        setDarkMode(true);
        document.documentElement.classList.add("dark");
      }
      if (!sessionStorage.getItem("abhishek_pv_logged")) {
        sessionStorage.setItem("abhishek_pv_logged", "1");
        fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event: "page_view" }),
        }).catch(() => {});
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setInteractiveOpen((v) => !v);
        return;
      }

      if (e.key === "Escape" && helpOpen) {
        setHelpOpen(false);
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        ownerOpen ||
        roleFitOpen ||
        interactiveOpen
      ) {
        return;
      }

      if (e.key === "?" || e.key === "/") {
        e.preventDefault();
        setHelpOpen((v) => !v);
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === "d") {
        setDarkMode((prev) => {
          const next = !prev;
          document.documentElement.classList.toggle("dark", next);
          try {
            localStorage.setItem("abhishek_theme", next ? "dark" : "light");
          } catch {
            // ignore
          }
          return next;
        });
        return;
      }
      if (lower === "s") {
        setMuted((m) => !m);
        return;
      }

      const letterMap: Record<string, MacroSectionKey> = {
        h: "HOME",
        w: "WORK",
        e: "EXP",
        p: "PROJ",
        c: "CRAFT",
        m: "CONTACT",
        t: "CONTACT",
      };
      const match = MACRO_KEYS.find((k) => k.hotkey === e.key);
      const targetKey = match?.id ?? letterMap[lower];
      if (targetKey) {
        selectKey(targetKey);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectKey, ownerOpen, roleFitOpen, interactiveOpen, helpOpen]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("abhishek_theme", next ? "dark" : "light");
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2600);
  }, []);

  const trackEvent = (event: "cv_download" | "role_fit" | "pitch_copied") => {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event }),
    }).catch(() => {});
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(data.profile.email).catch(() => {});
    showToast(`Copied ${data.profile.email}`);
  };

  const copyPitch = () => {
    const pitch = [
      "Abhishek Waman Nikam | Full-Stack .NET & AI-Assisted Engineer (Pune / Remote)",
      "• iMocha: Migrated .NET Framework 4.5 -> .NET 8 & ASP.NET MVC -> Angular 19; built SQL Server Report Engine (20,000+ candidates), Playwright PDF Engine, and Workday/SAP/HubSpot integrations.",
      "• Open Source: Built VigilHook (.NET 9, System.Threading.Channels, Zero-PII, <1ms deterministic schema repair) & Multi-Agent AI Pipeline (75% token reduction).",
      `• Contact: ${data.profile.email} | ${data.profile.linkedin} | ${data.profile.github}`,
    ].join("\n");
    navigator.clipboard?.writeText(pitch).catch(() => {});
    trackEvent("pitch_copied");
    showToast("Copied 30-second recruiter pitch");
  };

  const handleLocalProjectUpsert = (project: EditorialProject) => {
    setData((prev) => {
      const idx = prev.projects.findIndex((p) => p.id === project.id);
      const next = [...prev.projects];
      if (idx >= 0) next[idx] = project;
      else next.push(project);
      return { ...prev, projects: next };
    });
  };

  const handleLocalProjectDelete = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const handleLocalPersonalAdd = (entry: PersonalEntry) => {
    setData((prev) => ({
      ...prev,
      personalEntries: [...prev.personalEntries, entry],
    }));
  };

  const handleLocalPersonalDelete = (id: string) => {
    setData((prev) => ({
      ...prev,
      personalEntries: prev.personalEntries.filter((e) => e.id !== id),
    }));
  };

  return (
    <>
      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-[#1F1D1A]/15 bg-[#F4F1EA] px-4 py-3 text-xs sm:text-sm font-medium text-[#1F1D1A] shadow-xl transition-all duration-300 ${
          toastVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#C43D2C]" />
        <span>{toastMsg}</span>
      </div>

      {/* FULL-SCREEN 3D MACRO-PAD HERO */}
      <MacroPadHero
        activeKey={activeKey}
        onSelectKey={(k) => selectKey(k, true, 220)}
        ownerUnlocked={ownerUnlocked}
        onOpenOwner={() => setOwnerOpen(true)}
        onOpenInteractive={() => setInteractiveOpen(true)}
        onScrollToContent={() =>
          contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onOpenHelp={() => setHelpOpen(true)}
      />

      {/* ACCESSIBLE PILL BAR + ACTIVE SECTION DRAWER BELOW HERO */}
      <div ref={contentRef} className="relative z-10 bg-[#EAE7E1] pt-8">
        <div className="mx-auto max-w-[1060px] px-4 sm:px-6 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {MACRO_KEYS.map((k) => {
              const isCurrent = activeKey === k.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => selectKey(k.id, true, 0)}
                  className={`tactile-btn inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    isCurrent
                      ? k.id === "CONTACT"
                        ? "border-[#C43D2C] bg-[#C43D2C] text-[#F4F1EA]"
                        : "border-[#1F1D1A] bg-[#1F1D1A] text-[#F4F1EA]"
                      : "border-[#1F1D1A]/12 bg-[#F4F1EA]/85 text-[#5A554E] hover:border-[#C43D2C]/40 hover:text-[#1F1D1A]"
                  }`}
                >
                  <span className="opacity-60">{k.hotkey}</span>
                  <span>{k.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute switch sound" : "Mute switch sound"}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-lg border border-[#1F1D1A]/12 bg-[#F4F1EA]/85 px-3 py-1.5 font-mono text-xs text-[#5A554E] hover:text-[#1F1D1A]"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-[#C43D2C]" />}
            <span>{muted ? "Sound Off" : "Switch Thock On"}</span>
          </button>
        </div>

        <main>
          <MacroPadSections
            activeKey={activeKey}
            data={data}
            onSelectKey={(k) => selectKey(k)}
            onOpenInteractive={() => setInteractiveOpen(true)}
            onOpenRoleFit={() => {
              trackEvent("role_fit");
              setRoleFitOpen(true);
            }}
            onCopyEmail={copyEmail}
            onCopyPitch={copyPitch}
            onTrackCv={() => trackEvent("cv_download")}
            ownerUnlocked={ownerUnlocked}
            onAddProject={() => {
              setOwnerAction("new-project");
              setOwnerOpen(true);
            }}
            onEditProject={(project) => {
              setOwnerAction({ editProject: project });
              setOwnerOpen(true);
            }}
          />
        </main>
      </div>

      {/* Minimal "Now" Status Strip */}
      <div className="relative z-10 border-t border-[#1F1D1A]/12 bg-[#F4F1EA]/65 py-4">
        <div className="mx-auto flex max-w-[1060px] flex-wrap items-center justify-between gap-3 px-6 font-mono text-[11px] text-[#5A554E]">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C43D2C]" />
            <span className="uppercase tracking-wider text-[#1F1D1A] font-semibold">NOW</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>
              Reading: <strong className="font-medium text-[#1F1D1A]">{nowStatus.reading}</strong>
            </span>
            <span>
              Listening: <strong className="font-medium text-[#1F1D1A]">{nowStatus.listening}</strong>
            </span>
            <span>
              Studying: <strong className="font-medium text-[#1F1D1A]">{nowStatus.studying}</strong>
            </span>
            <span>
              Building: <strong className="font-medium text-[#C43D2C]">{nowStatus.building}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Minimal Public Footer */}
      <footer className="relative z-10 border-t border-[#1F1D1A]/12 bg-[#EAE7E1] py-6">
        <div className="mx-auto flex max-w-[1060px] flex-col sm:flex-row items-center justify-between gap-3 px-6 font-mono text-xs text-[#5A554E]">
          <p>&copy; 2026 Abhishek Waman Nikam &bull; Pune, India</p>
          <p>Backend Systems &bull; Creative Architecture</p>
        </div>
      </footer>

      {/* INTERACTIVE AI & TERMINAL DRAWER (Ctrl+K) */}
      <InteractiveDrawer open={interactiveOpen} onClose={() => setInteractiveOpen(false)} />

      {/* RECRUITER ROLE FIT AI DRAWER */}
      <RoleFitDrawer open={roleFitOpen} onClose={() => setRoleFitOpen(false)} />

      {/* KEYBOARD SHORTCUT CHEAT-SHEET MODAL (?) */}
      {helpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setHelpOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#1F1D1A]/15 bg-[#F4F1EA] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1F1D1A]/12 pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B83A2D]">
                KEYBOARD SHORTCUTS
              </span>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="font-mono text-xs text-[#5A554E] hover:text-[#1F1D1A]"
              >
                [ ESC ]
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
              {[
                ["H / 1", "Home"],
                ["W / 2", "Work"],
                ["E / 3", "Experience"],
                ["P / 4", "Projects"],
                ["C / 5", "Craft"],
                ["M / 6", "Contact"],
                ["D", "Dark / Light"],
                ["S", "Mute / Unmute"],
                ["Ctrl + K", "AI / CLI Drawer"],
                ["?", "This Cheat-Sheet"],
              ].map(([k, desc]) => (
                <div
                  key={k}
                  className="flex items-center justify-between rounded-lg border border-[#1F1D1A]/12 bg-[#EAE7E1]/60 px-3 py-2"
                >
                  <span className="font-semibold text-[#B83A2D]">{k}</span>
                  <span className="text-[#5A554E]">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* OWNER-ONLY 'OWNER STUDIO' DRAWER */}
      <OwnerProtocol
        open={ownerOpen}
        onClose={() => setOwnerOpen(false)}
        projects={data.projects}
        personalEntries={data.personalEntries}
        onRefresh={refresh}
        onToast={showToast}
        onAuthChange={setOwnerUnlocked}
        onLocalProjectUpsert={handleLocalProjectUpsert}
        onLocalProjectDelete={handleLocalProjectDelete}
        onLocalPersonalAdd={handleLocalPersonalAdd}
        onLocalPersonalDelete={handleLocalPersonalDelete}
        nowStatus={nowStatus}
        onNowUpdate={setNowStatus}
        initialAction={ownerAction}
        onActionHandled={() => setOwnerAction(null)}
      />
    </>
  );
}
