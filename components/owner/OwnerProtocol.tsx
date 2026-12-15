"use client";

import { useState, useEffect } from "react";
import type { EditorialProject } from "@/hooks/usePortfolioData";
import type { PersonalEntry } from "@/data/portfolio";

interface Props {
  open: boolean;
  onClose: () => void;
  projects: EditorialProject[];
  personalEntries: PersonalEntry[];
  onRefresh: () => void;
  onToast: (msg: string) => void;
  onAuthChange?: (unlocked: boolean) => void;
  onLocalProjectUpsert?: (project: EditorialProject) => void;
  onLocalProjectDelete?: (id: string) => void;
  onLocalPersonalAdd?: (entry: PersonalEntry) => void;
  onLocalPersonalDelete?: (id: string) => void;
}

type PublishMode = "project" | "personal";

export default function OwnerProtocol({
  open,
  onClose,
  projects,
  personalEntries,
  onRefresh,
  onToast,
  onAuthChange,
  onLocalProjectUpsert,
  onLocalProjectDelete,
  onLocalPersonalAdd,
  onLocalPersonalDelete,
}: Props) {
  const [phrase, setPhrase] = useState("");
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authenticating, setAuthenticating] = useState(false);

  const [mode, setMode] = useState<PublishMode>("project");
  const [submitting, setSubmitting] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Project form state
  const [editingId, setEditingId] = useState<string>("");
  const [projTitle, setProjTitle] = useState("");
  const [projBadge, setProjBadge] = useState("OPEN SOURCE • 2026");
  const [projSubtitle, setProjSubtitle] = useState("");
  const [projTags, setProjTags] = useState(".NET 9, Redis, Docker");
  const [projProblem, setProjProblem] = useState("");
  const [projSolution, setProjSolution] = useState("");
  const [projImpact, setProjImpact] = useState("");
  const [projLiveUrl, setProjLiveUrl] = useState("");
  const [projGithubUrl, setProjGithubUrl] = useState("");

  // Personal form state
  const [persTitle, setPersTitle] = useState("");
  const [persBadge, setPersBadge] = useState("SKETCHBOOK & VERSES");
  const [persMeta, setPersMeta] = useState("Charcoal & Shayari");
  const [persVerse, setPersVerse] = useState("");
  const [persStory, setPersStory] = useState("");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("abhishek_owner_phrase");
      if (saved) {
        setPhrase(saved);
        onAuthChange?.(true);
      }
    } catch {
      // ignore storage errors
    }
  }, [onAuthChange]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const isUnlocked = Boolean(phrase);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const candidate = passInput.trim();
    if (!candidate) return;
    setAuthenticating(true);
    setAuthError("");

    try {
      const res = await fetch("/api/cms/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phrase: candidate }),
      });

      if (res.ok) {
        setPhrase(candidate);
        setPassInput("");
        try {
          sessionStorage.setItem("abhishek_owner_phrase", candidate);
        } catch {
          // ignore
        }
        onAuthChange?.(true);
        onToast("Owner Studio unlocked");
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setAuthError(data.error || "Invalid passcode. Check OWNER_SECRET and try again.");
      }
    } catch {
      setAuthError("Unable to reach /api/cms/auth.");
    } finally {
      setAuthenticating(false);
    }
  };

  const lockStudio = () => {
    setPhrase("");
    setEditingId("");
    try {
      sessionStorage.removeItem("abhishek_owner_phrase");
    } catch {
      // ignore
    }
    onAuthChange?.(false);
    onToast("Owner Studio locked");
  };

  const resetProjectForm = () => {
    setEditingId("");
    setProjTitle("");
    setProjBadge("OPEN SOURCE • 2026");
    setProjSubtitle("");
    setProjTags(".NET 9, Redis, Docker");
    setProjProblem("");
    setProjSolution("");
    setProjImpact("");
    setProjLiveUrl("");
    setProjGithubUrl("");
  };

  const startEditProject = (p: EditorialProject) => {
    setMode("project");
    setEditingId(p.id);
    setProjTitle(p.name);
    setProjBadge(p.badge || "OPEN SOURCE • 2026");
    setProjSubtitle(p.subtitle || "");
    setProjTags(p.tags.join(", "));
    setProjProblem(p.problem || p.description || "");
    setProjSolution(p.solution || "");
    setProjImpact(p.impact || "");
    setProjLiveUrl(p.live || "");
    setProjGithubUrl(p.github || "");
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isUnlocked || submitting) return;
    setSubmitting(true);

    try {
      if (mode === "personal") {
        const title = persTitle.trim();
        if (!title) return;

        const id =
          title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") || `personal-${Date.now()}`;

        const entry: PersonalEntry = {
          id,
          title,
          badge: persBadge.trim() || "SKETCHBOOK & VERSES",
          meta: persMeta.trim() || "Studio Note",
          verse: persVerse.trim() || undefined,
          story: persStory.trim() || "Added via Owner Studio.",
          footerLeft: persMeta.trim() || "Personal Archive",
          footerRight: "Owner Archive",
          accent: "amber",
        };

        const res = await fetch("/api/cms/personal", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${phrase}`,
          },
          body: JSON.stringify({
            id: entry.id,
            title: entry.title,
            badge: entry.badge,
            meta: entry.meta,
            verse: entry.verse ?? null,
            story: entry.story,
            footer_left: entry.footerLeft,
            footer_right: entry.footerRight,
            accent: entry.accent,
            sort_order: personalEntries.length,
          }),
        });

        onLocalPersonalAdd?.(entry);
        if (res.ok) {
          onRefresh();
          onToast(`Published "${title}" to Section 03`);
        } else {
          onToast(`Added "${title}" to Section 03 (run schema.sql for DB persistence)`);
        }

        setPersTitle("");
        setPersVerse("");
        setPersStory("");
        onClose();
        return;
      }

      // Engineering Project publish/update
      const title = projTitle.trim();
      if (!title) return;

      const tagsArray = projTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const id =
        editingId ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") ||
        `project-${Date.now()}`;

      const payload = {
        id,
        name: title,
        featured: false,
        badge: projBadge.trim() || "OPEN SOURCE • 2026",
        subtitle: projSubtitle.trim() || "Added via Owner Studio",
        problem: projProblem.trim() || "High-throughput service reliability bottleneck.",
        solution:
          projSolution.trim() ||
          "Designed a clean .NET architecture with deterministic processing.",
        impact:
          projImpact.trim() ||
          "Improved latency, observability, and deployment safety.",
        live: projLiveUrl.trim() || null,
        github: projGithubUrl.trim() || null,
        tags: tagsArray,
        description: projProblem.trim() || title,
        details: [projSolution.trim(), projImpact.trim()].filter(Boolean),
        architecture: [],
        sort_order: editingId ? projects.findIndex((p) => p.id === editingId) : projects.length,
      };

      const res = await fetch("/api/cms/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${phrase}`,
        },
        body: JSON.stringify(payload),
      });

      const localProj: EditorialProject = {
        id,
        name: payload.name,
        badge: payload.badge,
        subtitle: payload.subtitle,
        problem: payload.problem,
        solution: payload.solution,
        impact: payload.impact,
        live: payload.live ?? "",
        github: payload.github ?? "",
        tags: tagsArray,
        description: payload.description,
        details: payload.details,
      };

      onLocalProjectUpsert?.(localProj);

      if (res.ok) {
        onRefresh();
        onToast(editingId ? `Updated "${title}"` : `Published "${title}" to Section 01`);
      } else {
        onToast(`Saved "${title}" locally (check Supabase credentials)`);
      }

      resetProjectForm();
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!isUnlocked) return;
    onLocalProjectDelete?.(id);
    const res = await fetch(`/api/cms/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${phrase}` },
    }).catch(() => null);
    if (res?.ok) onRefresh();
    onToast("Removed project");
  };

  const handleDeletePersonal = async (id: string) => {
    if (!isUnlocked) return;
    onLocalPersonalDelete?.(id);
    const res = await fetch(`/api/cms/personal?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${phrase}` },
    }).catch(() => null);
    if (res?.ok) onRefresh();
    onToast("Removed personal entry");
  };

  const handleSeed = async () => {
    if (!isUnlocked || seeding) return;
    setSeeding(true);
    try {
      const res = await fetch("/api/cms/seed", {
        method: "POST",
        headers: { Authorization: `Bearer ${phrase}` },
      });
      if (res.ok) {
        onRefresh();
        onToast("Seeded Supabase tables with portfolio data");
      } else {
        onToast("Seed failed — check SUPABASE env vars");
      }
    } catch {
      onToast("Seed request failed");
    } finally {
      setSeeding(false);
    }
  };

  const copyVaultItem = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    onToast(`Copied ${text}`);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xs"
    >
      <div className="h-full w-full max-w-md border-l border-hairline bg-studioSurface p-6 sm:p-7 shadow-2xl overflow-y-auto animate-drawer flex flex-col justify-between">
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isUnlocked ? "bg-telemetryGreen" : "bg-filmAmber"
                }`}
              />
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-filmAmber">
                  Owner Studio
                </span>
                <h3 id="cms-drawer-title" className="text-sm font-bold text-archiveCream">
                  Protected Workspace
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Owner Studio"
              className="rounded-lg border border-hairline bg-filmBlack p-1.5 text-zinc-400 hover:text-white"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* VIEW A: LOCKED AUTHENTICATION SCREEN */}
          {!isUnlocked ? (
            <div className="mt-6">
              <div className="rounded-2xl border border-hairline bg-filmBlack p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-filmAmber">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                </div>

                <h4 className="mt-4 text-base font-bold text-archiveCream">
                  Owner Authentication Required
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Private credentials, deployment links, and live Supabase portfolio publishing
                  controls are restricted to Abhishek Nikam.
                </p>

                <form onSubmit={handleUnlock} className="mt-5 space-y-3">
                  <div>
                    <label
                      htmlFor="owner-passcode-input"
                      className="block font-mono text-[11px] font-semibold uppercase text-zinc-400"
                    >
                      Owner Passcode
                    </label>
                    <input
                      id="owner-passcode-input"
                      type="password"
                      value={passInput}
                      onChange={(e) => setPassInput(e.target.value)}
                      placeholder="Enter owner passcode..."
                      autoFocus
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3.5 py-2.5 font-mono text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                    />
                    {authError && (
                      <p className="mt-1.5 font-mono text-[11px] text-rose-400">{authError}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={authenticating}
                    className="tactile-btn w-full rounded-xl bg-filmAmber px-4 py-2.5 font-mono text-xs font-bold text-filmBlack hover:bg-amber-400 disabled:opacity-60"
                  >
                    {authenticating ? "Verifying..." : "Unlock Owner Studio"}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* VIEW B: UNLOCKED OWNER CONTROLS */
            <div className="mt-5 space-y-6">
              {/* Session Bar */}
              <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-telemetryGreen" />
                  <span className="font-mono text-[11px] font-semibold text-telemetryGreen">
                    OWNER SESSION ACTIVE
                  </span>
                </div>
                <button
                  type="button"
                  onClick={lockStudio}
                  className="rounded-lg border border-hairline bg-filmBlack px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-300 hover:border-rose-500/50 hover:text-rose-300 transition-colors"
                >
                  Lock Studio
                </button>
              </div>

              {/* (a) Private Credential Vault & Quick Links */}
              <div className="rounded-xl border border-hairline bg-filmBlack p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-filmAmber">
                    Private Credential Vault &amp; Links
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">OWNER ONLY</span>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg border border-hairline bg-studioSurface px-3 py-2">
                    <span className="text-zinc-400">GitHub Profile</span>
                    <a
                      href="https://github.com/Abhisheknik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-zinc-200 hover:text-filmAmber"
                    >
                      github.com/Abhisheknik ↗
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-hairline bg-studioSurface px-3 py-2">
                    <span className="text-zinc-400">LinkedIn Profile</span>
                    <a
                      href="https://www.linkedin.com/in/abhisheknikamdev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-zinc-200 hover:text-filmAmber"
                    >
                      in/abhisheknikamdev ↗
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-hairline bg-studioSurface px-3 py-2">
                    <span className="text-zinc-400">Live Portfolio URL</span>
                    <a
                      href="https://abhishek-os-rust.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-zinc-200 hover:text-telemetryGreen"
                    >
                      abhishek-os-rust ↗
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-hairline bg-studioSurface px-3 py-2">
                    <span className="text-zinc-400">Direct Contact</span>
                    <button
                      type="button"
                      onClick={() => copyVaultItem("+91 9527246952")}
                      className="font-mono text-filmAmber hover:underline"
                    >
                      +91 9527246952
                    </button>
                  </div>
                </div>
              </div>

              {/* Destination Switcher */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    {editingId ? "Edit Engineering Entry" : "Publish New Entry Live"}
                  </span>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetProjectForm}
                      className="font-mono text-[10px] text-zinc-400 hover:text-archiveCream"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 rounded-xl border border-hairline bg-filmBlack p-1">
                  <button
                    type="button"
                    onClick={() => setMode("project")}
                    className={`rounded-lg py-2 font-mono text-xs font-semibold transition-colors ${
                      mode === "project"
                        ? "bg-studioElevated text-telemetryGreen"
                        : "text-zinc-400 hover:text-archiveCream"
                    }`}
                  >
                    01 / Engineering
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("personal")}
                    className={`rounded-lg py-2 font-mono text-xs font-semibold transition-colors ${
                      mode === "personal"
                        ? "bg-studioElevated text-filmAmber"
                        : "text-zinc-400 hover:text-archiveCream"
                    }`}
                  >
                    03 / Personal Side
                  </button>
                </div>
              </div>

              {/* Publish Form */}
              <form
                onSubmit={handlePublish}
                className="space-y-3.5 rounded-xl border border-hairline bg-filmBlack p-4"
              >
                {mode === "project" ? (
                  <>
                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Engineering Project Title
                      </label>
                      <input
                        type="text"
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="e.g. Distributed Rate Limiter in .NET 9"
                        className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                          Year / Badge
                        </label>
                        <input
                          type="text"
                          value={projBadge}
                          onChange={(e) => setProjBadge(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-mono text-xs text-archiveCream focus:border-filmAmber focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                          Role / Subtitle
                        </label>
                        <input
                          type="text"
                          value={projSubtitle}
                          onChange={(e) => setProjSubtitle(e.target.value)}
                          placeholder="Backend Architecture"
                          className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-mono text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Stack Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={projTags}
                        onChange={(e) => setProjTags(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-mono text-xs text-archiveCream focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Problem
                      </label>
                      <textarea
                        rows={2}
                        value={projProblem}
                        onChange={(e) => setProjProblem(e.target.value)}
                        placeholder="What bottleneck or failure mode did this solve?"
                        className="mt-1 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Solution
                      </label>
                      <textarea
                        rows={2}
                        value={projSolution}
                        onChange={(e) => setProjSolution(e.target.value)}
                        placeholder="How did you architect the solution?"
                        className="mt-1 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Impact
                      </label>
                      <textarea
                        rows={2}
                        value={projImpact}
                        onChange={(e) => setProjImpact(e.target.value)}
                        placeholder="Measurable latency, scale, or reliability result..."
                        className="mt-1 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                          Live URL
                        </label>
                        <input
                          type="url"
                          value={projLiveUrl}
                          onChange={(e) => setProjLiveUrl(e.target.value)}
                          placeholder="https://..."
                          className="mt-1 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-mono text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                          GitHub URL
                        </label>
                        <input
                          type="url"
                          value={projGithubUrl}
                          onChange={(e) => setProjGithubUrl(e.target.value)}
                          placeholder="https://github.com/..."
                          className="mt-1 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-mono text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="tactile-btn w-full rounded-xl bg-telemetryGreen px-4 py-2.5 font-mono text-xs font-bold text-filmBlack hover:bg-emerald-400 disabled:opacity-60"
                    >
                      {submitting
                        ? "Saving to Supabase..."
                        : editingId
                        ? "Update Project in Section 01 →"
                        : "Publish to Section 01 →"}
                    </button>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Sketch, Poem or Note Title
                      </label>
                      <input
                        type="text"
                        required
                        value={persTitle}
                        onChange={(e) => setPersTitle(e.target.value)}
                        placeholder="e.g. Rain Over Kyoto Station (Charcoal Study)"
                        className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                          Category
                        </label>
                        <input
                          type="text"
                          value={persBadge}
                          onChange={(e) => setPersBadge(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-mono text-xs text-archiveCream focus:border-filmAmber focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                          Medium / Subtitle
                        </label>
                        <input
                          type="text"
                          value={persMeta}
                          onChange={(e) => setPersMeta(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-mono text-xs text-archiveCream focus:border-filmAmber focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Shayari Couplet / Quote (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={persVerse}
                        onChange={(e) => setPersVerse(e.target.value)}
                        placeholder="Write a couplet or sketchbook excerpt..."
                        className="mt-1 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 font-shayari italic text-sm text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        Story / Reflection
                      </label>
                      <textarea
                        rows={3}
                        value={persStory}
                        onChange={(e) => setPersStory(e.target.value)}
                        placeholder="Share the story behind this sketch, painting, or verse..."
                        className="mt-1 w-full rounded-xl border border-hairline bg-studioSurface px-3 py-2 text-xs text-archiveCream placeholder-zinc-600 focus:border-filmAmber focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="tactile-btn w-full rounded-xl bg-filmAmber px-4 py-2.5 font-mono text-xs font-bold text-filmBlack hover:bg-amber-400 disabled:opacity-60"
                    >
                      {submitting ? "Publishing..." : "Publish to Section 03 →"}
                    </button>
                  </>
                )}
              </form>

              {/* Manage Live Entries */}
              <div className="rounded-xl border border-hairline bg-filmBlack p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Manage Live Entries
                  </span>
                  <button
                    type="button"
                    onClick={handleSeed}
                    disabled={seeding}
                    className="font-mono text-[10px] text-zinc-400 hover:text-telemetryGreen underline underline-offset-4"
                  >
                    {seeding ? "Seeding..." : "Sync Defaults to DB"}
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-hairline bg-studioSurface px-3 py-2"
                    >
                      <div className="truncate">
                        <p className="font-medium text-zinc-200 truncate">{p.name}</p>
                        <p className="font-mono text-[10px] text-telemetryGreen">01 / Engineering</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditProject(p)}
                          className="rounded border border-hairline bg-filmBlack px-2 py-1 font-mono text-[10px] text-zinc-300 hover:border-filmAmber/50 hover:text-filmAmber"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          className="rounded border border-hairline bg-filmBlack px-2 py-1 font-mono text-[10px] text-rose-400 hover:border-rose-500/40"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}

                  {personalEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-hairline bg-studioSurface px-3 py-2"
                    >
                      <div className="truncate">
                        <p className="font-medium text-zinc-200 truncate">{entry.title}</p>
                        <p className="font-mono text-[10px] text-filmAmber">03 / Personal</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePersonal(entry.id)}
                        className="shrink-0 rounded border border-hairline bg-filmBlack px-2 py-1 font-mono text-[10px] text-rose-400 hover:border-rose-500/40"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="mt-6 border-t border-hairline pt-4 font-mono text-[11px] text-zinc-500 flex items-center justify-between">
          <span>Abhishek Nikam &bull; OwnerProtocol</span>
          <span className={isUnlocked ? "text-telemetryGreen font-semibold" : "text-zinc-500"}>
            {isUnlocked ? "UNLOCKED" : "LOCKED"}
          </span>
        </div>
      </div>
    </div>
  );
}
