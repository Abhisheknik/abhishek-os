"use client";

import { useState, useEffect, useRef } from "react";
import type { EditorialProject, PipelineStep } from "@/types";
import type { PersonalEntry } from "@/data/portfolio";

function parsePipelineInput(raw: string): PipelineStep[] {
  return raw
    .split(/->|→|,/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((item) => {
      const match = item.match(/^(.+?)\s*(\([^)]+\))$/);
      if (match) {
        return { label: match[1].trim(), sublabel: match[2].trim() };
      }
      return { label: item };
    });
}

function formatPipelineInput(steps?: PipelineStep[]): string {
  if (!steps || steps.length === 0) return "";
  return steps
    .map((s) => (s.sublabel ? `${s.label} ${s.sublabel}` : s.label))
    .join(" -> ");
}

async function compressImageForUpload(file: File): Promise<File> {
  // Skip compression if already small (< 1.2 MB) and standard web format
  if (file.size < 1.2 * 1024 * 1024 && ["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return file;
  }

  try {
    const objectUrl = URL.createObjectURL(file);
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = objectUrl;
    });
    URL.revokeObjectURL(objectUrl);

    const maxDim = 1600;
    let { width, height } = img;
    if (width > maxDim || height > maxDim) {
      if (width > height) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(img, 0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg", 0.84)
    );
    if (!blob) return file;

    const baseName = file.name.replace(/\.[^/.]+$/, "") || "sketch";
    return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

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
  nowStatus?: { reading: string; listening: string; studying: string; building: string };
  onNowUpdate?: (status: { reading: string; listening: string; studying: string; building: string }) => void;
  initialAction?: "new-project" | { editProject: EditorialProject } | null;
  onActionHandled?: () => void;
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
  nowStatus,
  onNowUpdate,
  initialAction,
  onActionHandled,
}: Props) {
  const [phrase, setPhrase] = useState("");
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authenticating, setAuthenticating] = useState(false);

  const [mode, setMode] = useState<PublishMode>("project");
  const [submitting, setSubmitting] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const projectFormRef = useRef<HTMLDivElement>(null);

  // Project form state
  const [editingId, setEditingId] = useState<string>("");
  const [projTitle, setProjTitle] = useState("");
  const [projFeatured, setProjFeatured] = useState(false);
  const [projBadge, setProjBadge] = useState("2026 • OPEN SOURCE");
  const [projSubtitle, setProjSubtitle] = useState("");
  const [projHighlightBadge, setProjHighlightBadge] = useState("");
  const [projSummary, setProjSummary] = useState("");
  const [projPipeline, setProjPipeline] = useState("Ingest -> Queue -> Process -> Storage -> Output");
  const [projCallout, setProjCallout] = useState("");
  const [projTags, setProjTags] = useState(".NET 9, Redis, Docker");
  const [projProblem, setProjProblem] = useState("");
  const [projSolution, setProjSolution] = useState("");
  const [projImpact, setProjImpact] = useState("");
  const [projLiveUrl, setProjLiveUrl] = useState("");
  const [projGithubUrl, setProjGithubUrl] = useState("");

  // CV upload state
  const [cvInfo, setCvInfo] = useState<{ custom: boolean; filename: string; updated_at: string | null }>({
    custom: false,
    filename: "cv.pdf (Default)",
    updated_at: null,
  });
  const [cvUploading, setCvUploading] = useState(false);

  // Sketchbook upload state
  const [sketches, setSketches] = useState<{ id: string; filename: string }[]>([]);
  const [sketchCaption, setSketchCaption] = useState("");
  const [sketchUploading, setSketchUploading] = useState(false);

  // Now status strip state
  const [nowForm, setNowForm] = useState({
    reading: nowStatus?.reading ?? "White Nights (Dostoevsky)",
    listening: nowStatus?.listening ?? "Indian Classical & Ghazals",
    studying: nowStatus?.studying ?? "Japanese N4",
    building: nowStatus?.building ?? "VigilHook",
  });
  const [nowSaving, setNowSaving] = useState(false);

  // Portfolio analytics state
  const [metrics, setMetrics] = useState<{
    page_view: number;
    cv_download: number;
    role_fit: number;
    pitch_copied: number;
  }>({ page_view: 0, cv_download: 0, role_fit: 0, pitch_copied: 0 });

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
    if (!open || !phrase) return;
    fetch("/api/cms/cv", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { custom?: boolean; filename?: string; updated_at?: string | null }) => {
        if (d.filename) {
          setCvInfo({
            custom: Boolean(d.custom),
            filename: d.filename,
            updated_at: d.updated_at ?? null,
          });
        }
      })
      .catch(() => {});

    fetch("/api/cms/sketch", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { id: string; filename: string }[]) => {
        if (Array.isArray(d)) setSketches(d);
      })
      .catch(() => {});

    fetch("/api/analytics", {
      headers: { Authorization: `Bearer ${phrase}` },
      cache: "no-store",
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { page_view?: number; cv_download?: number; role_fit?: number; pitch_copied?: number } | null) => {
        if (d) {
          setMetrics({
            page_view: d.page_view ?? 0,
            cv_download: d.cv_download ?? 0,
            role_fit: d.role_fit ?? 0,
            pitch_copied: d.pitch_copied ?? 0,
          });
        }
      })
      .catch(() => {});
  }, [open, phrase]);

  useEffect(() => {
    if (nowStatus) setNowForm(nowStatus);
  }, [nowStatus]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const isUnlocked = Boolean(phrase);

  useEffect(() => {
    if (!open || !isUnlocked || !initialAction) return;
    if (initialAction === "new-project") {
      startNewProject();
    } else if ("editProject" in initialAction) {
      startEditProject(initialAction.editProject);
    }
    onActionHandled?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, isUnlocked, initialAction]);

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
    setProjFeatured(false);
    setProjBadge("2026 • OPEN SOURCE");
    setProjSubtitle("");
    setProjHighlightBadge("");
    setProjSummary("");
    setProjPipeline("Ingest -> Queue -> Process -> Storage -> Output");
    setProjCallout("");
    setProjTags(".NET 9, Redis, Docker");
    setProjProblem("");
    setProjSolution("");
    setProjImpact("");
    setProjLiveUrl("");
    setProjGithubUrl("");
  };

  const scrollToProjectForm = () => {
    setTimeout(() => {
      projectFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const startNewProject = () => {
    setMode("project");
    resetProjectForm();
    scrollToProjectForm();
  };

  const startEditProject = (p: EditorialProject) => {
    setMode("project");
    setEditingId(p.id);
    setProjTitle(p.name);
    setProjFeatured(Boolean(p.featured));
    setProjBadge(p.badge || "2026 • OPEN SOURCE");
    setProjSubtitle(p.subtitle || "");
    setProjHighlightBadge(p.highlightBadge || "");
    setProjSummary(p.description || "");
    setProjPipeline(formatPipelineInput(p.pipelineSteps));
    setProjCallout(p.calloutStrip || "");
    setProjTags(p.tags.join(", "));
    setProjProblem(p.problem || "");
    setProjSolution(p.solution || "");
    setProjImpact(p.impact || "");
    setProjLiveUrl(p.live || "");
    setProjGithubUrl(p.github || "");
    scrollToProjectForm();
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

      const pipelineSteps = parsePipelineInput(projPipeline);

      const payload = {
        id,
        name: title,
        featured: projFeatured,
        badge: projBadge.trim() || "2026 • OPEN SOURCE",
        subtitle: projSubtitle.trim() || "Added via Owner Studio",
        highlightBadge: projHighlightBadge.trim() || "",
        calloutStrip: projCallout.trim() || "",
        pipelineSteps,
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
        description: projSummary.trim() || projProblem.trim() || title,
        details: [projSolution.trim(), projImpact.trim()].filter(Boolean),
        architecture: pipelineSteps.map((s) => ({ step: s.label, desc: s.sublabel ?? "" })),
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
        featured: payload.featured,
        badge: payload.badge,
        subtitle: payload.subtitle,
        highlightBadge: payload.highlightBadge,
        calloutStrip: payload.calloutStrip,
        pipelineSteps,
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

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !isUnlocked || cvUploading) return;

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      onToast("Please select a PDF file");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      onToast("PDF must be under 4 MB");
      return;
    }

    setCvUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/cms/cv", {
        method: "POST",
        headers: { Authorization: `Bearer ${phrase}` },
        body: formData,
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        filename?: string;
        updated_at?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setCvInfo({
          custom: true,
          filename: data.filename || file.name,
          updated_at: data.updated_at || new Date().toISOString(),
        });
        onToast(`Updated live CV to "${data.filename || file.name}"`);
      } else {
        onToast(data.error || "Failed to upload CV");
      }
    } catch {
      onToast("CV upload failed");
    } finally {
      setCvUploading(false);
    }
  };

  const handleCvReset = async () => {
    if (!isUnlocked || cvUploading) return;
    setCvUploading(true);
    try {
      const res = await fetch("/api/cms/cv", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${phrase}` },
      });
      if (res.ok) {
        setCvInfo({ custom: false, filename: "cv.pdf (Default)", updated_at: null });
        onToast("Reverted to default cv.pdf");
      }
    } catch {
      onToast("Failed to reset CV");
    } finally {
      setCvUploading(false);
    }
  };

  const handleSketchUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    e.target.value = "";
    if (!rawFile || !isUnlocked || sketchUploading) return;

    setSketchUploading(true);
    try {
      const file = await compressImageForUpload(rawFile);
      const formData = new FormData();
      formData.append("file", file);
      if (sketchCaption.trim()) formData.append("caption", sketchCaption.trim());

      const res = await fetch("/api/cms/sketch", {
        method: "POST",
        headers: { Authorization: `Bearer ${phrase}` },
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        filename?: string;
        error?: string;
      };
      if (res.ok && data.ok && data.id) {
        setSketches((prev) => [{ id: data.id!, filename: data.filename || file.name }, ...prev]);
        setSketchCaption("");
        onToast(`Uploaded sketch "${data.filename || file.name}"`);
      } else {
        onToast(data.error || `Upload failed (${res.status})`);
      }
    } catch {
      onToast("Sketch upload failed");
    } finally {
      setSketchUploading(false);
    }
  };

  const handleDeleteSketch = async (id: string) => {
    if (!isUnlocked) return;
    setSketches((prev) => prev.filter((s) => s.id !== id));
    await fetch(`/api/cms/sketch?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${phrase}` },
    }).catch(() => {});
    onToast("Removed sketch");
  };

  const handleSaveNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isUnlocked || nowSaving) return;
    setNowSaving(true);
    try {
      const res = await fetch("/api/cms/now", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${phrase}`,
        },
        body: JSON.stringify(nowForm),
      });
      onNowUpdate?.(nowForm);
      onToast(res.ok ? "Updated Now status strip" : "Updated Now strip locally");
    } finally {
      setNowSaving(false);
    }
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
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1D1A]/50 backdrop-blur-xs"
    >
      <div className="h-full w-full max-w-md border-l border-[#1F1D1A]/15 bg-[#F5F1E6] p-6 sm:p-7 shadow-2xl overflow-y-auto animate-drawer flex flex-col justify-between">
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-[#1F1D1A]/15 pb-4">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isUnlocked ? "bg-[#2D5A3F]" : "bg-[#B83A2D]"
                }`}
              />
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B83A2D]">
                  Owner Studio
                </span>
                <h3 id="cms-drawer-title" className="text-sm font-bold text-[#1F1D1A]">
                  Protected Workspace
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Owner Studio"
              className="rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-1.5 text-[#5A554E] hover:text-[#1F1D1A]"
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
              <div className="rounded-2xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B83A2D]/30 bg-[#B83A2D]/10 text-[#B83A2D]">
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

                <h4 className="mt-4 text-base font-bold text-[#1F1D1A]">
                  Owner Authentication Required
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A554E]">
                  Private credentials, deployment links, and live Supabase portfolio publishing
                  controls are restricted to Abhishek Nikam.
                </p>

                <form onSubmit={handleUnlock} className="mt-5 space-y-3">
                  <div>
                    <label
                      htmlFor="owner-passcode-input"
                      className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]"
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
                      className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3.5 py-2.5 font-mono text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                    />
                    {authError && (
                      <p className="mt-1.5 font-mono text-[11px] text-rose-400">{authError}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={authenticating}
                    className="tactile-btn w-full rounded-xl bg-[#B83A2D] px-4 py-2.5 font-mono text-xs font-bold text-[#F5F1E6] hover:bg-[#9E2F23] disabled:opacity-60"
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
              <div className="flex items-center justify-between rounded-xl border border-[#2D5A3F]/30 bg-[#2D5A3F]/10 px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#2D5A3F]" />
                  <span className="font-mono text-[11px] font-semibold text-[#2D5A3F]">
                    OWNER SESSION ACTIVE
                  </span>
                </div>
                <button
                  type="button"
                  onClick={lockStudio}
                  className="rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1F1D1A] hover:border-rose-500/50 hover:text-rose-300 transition-colors"
                >
                  Lock Studio
                </button>
              </div>

              {/* Portfolio Telemetry (Owner Only) */}
              <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2D5A3F]">
                  Portfolio Telemetry
                </span>
                <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                  <div className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] p-2">
                    <p className="font-mono text-sm font-bold text-[#1F1D1A]">{metrics.page_view}</p>
                    <p className="font-mono text-[9px] text-[#5A554E]">VIEWS</p>
                  </div>
                  <div className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] p-2">
                    <p className="font-mono text-sm font-bold text-[#2D5A3F]">{metrics.cv_download}</p>
                    <p className="font-mono text-[9px] text-[#5A554E]">CV DLs</p>
                  </div>
                  <div className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] p-2">
                    <p className="font-mono text-sm font-bold text-[#B83A2D]">{metrics.role_fit}</p>
                    <p className="font-mono text-[9px] text-[#5A554E]">JD FIT</p>
                  </div>
                  <div className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] p-2">
                    <p className="font-mono text-sm font-bold text-[#1F1D1A]">{metrics.pitch_copied}</p>
                    <p className="font-mono text-[9px] text-[#5A554E]">PITCH</p>
                  </div>
                </div>
              </div>

              {/* (a) Private Credential Vault & Quick Links */}
              <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B83A2D]">
                    Private Credential Vault &amp; Links
                  </span>
                  <span className="font-mono text-[10px] text-[#5A554E]">OWNER ONLY</span>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2">
                    <span className="text-[#5A554E]">GitHub Profile</span>
                    <a
                      href="https://github.com/Abhisheknik"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#1F1D1A] hover:text-[#B83A2D]"
                    >
                      github.com/Abhisheknik ↗
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2">
                    <span className="text-[#5A554E]">LinkedIn Profile</span>
                    <a
                      href="https://www.linkedin.com/in/abhisheknikamdev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#1F1D1A] hover:text-[#B83A2D]"
                    >
                      in/abhisheknikamdev ↗
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2">
                    <span className="text-[#5A554E]">Live Portfolio URL</span>
                    <a
                      href="https://abhishek-os-rust.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#1F1D1A] hover:text-[#2D5A3F]"
                    >
                      abhishek-os-rust ↗
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2">
                    <span className="text-[#5A554E]">Direct Email</span>
                    <button
                      type="button"
                      onClick={() => copyVaultItem("abhisheknikam006n@gmail.com")}
                      className="font-mono text-[#B83A2D] hover:underline"
                    >
                      abhisheknikam006n@gmail.com
                    </button>
                  </div>
                </div>
              </div>

              {/* (b) Custom Resume / CV Upload */}
              <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2D5A3F]">
                    Resume / CV Upload
                  </span>
                  <span className="font-mono text-[10px] text-[#5A554E]">PDF &bull; MAX 4MB</span>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs">
                  <div className="truncate">
                    <p className="font-mono text-[#1F1D1A] truncate">{cvInfo.filename}</p>
                    <p className="font-mono text-[10px] text-[#5A554E]">
                      {cvInfo.custom && cvInfo.updated_at
                        ? `Updated ${new Date(cvInfo.updated_at).toLocaleDateString()}`
                        : "Serving bundled public/cv.pdf"}
                    </p>
                  </div>
                  <a
                    href="/api/cv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-mono text-[11px] text-[#2D5A3F] hover:underline"
                  >
                    Preview ↗
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <label className="tactile-btn flex-1 cursor-pointer rounded-xl border border-[#2D5A3F]/40 bg-[#2D5A3F]/10 px-3 py-2 text-center font-mono text-xs font-semibold text-[#2D5A3F] hover:bg-[#2D5A3F]/20">
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handleCvUpload}
                      disabled={cvUploading}
                      className="hidden"
                    />
                    {cvUploading ? "Uploading PDF..." : "Upload New CV (PDF)"}
                  </label>
                  {cvInfo.custom && (
                    <button
                      type="button"
                      onClick={handleCvReset}
                      disabled={cvUploading}
                      className="rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#5A554E] hover:border-rose-500/40 hover:text-rose-300"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* (c) Sketchbook Photo Upload (@framesbyabhii) */}
              <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B83A2D]">
                    Sketchbook Upload (@framesbyabhii)
                  </span>
                  <span className="font-mono text-[10px] text-[#5A554E]">JPG / PNG</span>
                </div>

                <input
                  type="text"
                  value={sketchCaption}
                  onChange={(e) => setSketchCaption(e.target.value)}
                  placeholder="Optional title (e.g. Charcoal Study #4)"
                  className="w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                />

                <label className="tactile-btn block cursor-pointer rounded-xl border border-[#B83A2D]/40 bg-[#B83A2D]/10 px-3 py-2 text-center font-mono text-xs font-semibold text-[#B83A2D] hover:bg-[#B83A2D]/15">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleSketchUpload}
                    disabled={sketchUploading}
                    className="hidden"
                  />
                  {sketchUploading ? "Compressing & Uploading..." : "Upload Sketch / Painting"}
                </label>

                {sketches.length > 0 && (
                  <div className="space-y-1.5 text-xs">
                    {sketches.map((sk) => (
                      <div
                        key={sk.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-1.5"
                      >
                        <span className="truncate text-[#1F1D1A]">{sk.filename}</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteSketch(sk.id)}
                          className="font-mono text-[10px] text-rose-400 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* (d) "Now" Status Strip Editor */}
              <form
                onSubmit={handleSaveNow}
                className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-4 space-y-2.5"
              >
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#5A554E]">
                  &ldquo;Now&rdquo; Status Strip
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={nowForm.reading}
                    onChange={(e) => setNowForm((f) => ({ ...f, reading: e.target.value }))}
                    placeholder="Reading..."
                    className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-2.5 py-1.5 text-xs text-[#1F1D1A] focus:border-[#2D5A3F] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={nowForm.listening}
                    onChange={(e) => setNowForm((f) => ({ ...f, listening: e.target.value }))}
                    placeholder="Listening..."
                    className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-2.5 py-1.5 text-xs text-[#1F1D1A] focus:border-[#2D5A3F] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={nowForm.studying}
                    onChange={(e) => setNowForm((f) => ({ ...f, studying: e.target.value }))}
                    placeholder="Studying..."
                    className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-2.5 py-1.5 text-xs text-[#1F1D1A] focus:border-[#2D5A3F] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={nowForm.building}
                    onChange={(e) => setNowForm((f) => ({ ...f, building: e.target.value }))}
                    placeholder="Building..."
                    className="rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-2.5 py-1.5 text-xs text-[#1F1D1A] focus:border-[#2D5A3F] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={nowSaving}
                  className="w-full rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] py-1.5 font-mono text-[11px] font-semibold text-[#2D5A3F] hover:border-[#2D5A3F]/40"
                >
                  {nowSaving ? "Saving..." : "Update Now Strip"}
                </button>
              </form>

              {/* Destination Switcher */}
              <div ref={projectFormRef}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5A554E]">
                    {editingId ? "Edit Engineering Entry" : "Publish New Entry Live"}
                  </span>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetProjectForm}
                      className="font-mono text-[10px] text-[#5A554E] hover:text-[#1F1D1A]"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-1">
                  <button
                    type="button"
                    onClick={() => setMode("project")}
                    className={`rounded-lg py-2 font-mono text-xs font-semibold transition-colors ${
                      mode === "project"
                        ? "bg-[#EDE8DA] text-[#2D5A3F]"
                        : "text-[#5A554E] hover:text-[#1F1D1A]"
                    }`}
                  >
                    01 / Engineering
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("personal")}
                    className={`rounded-lg py-2 font-mono text-xs font-semibold transition-colors ${
                      mode === "personal"
                        ? "bg-[#EDE8DA] text-[#B83A2D]"
                        : "text-[#5A554E] hover:text-[#1F1D1A]"
                    }`}
                  >
                    03 / Personal Side
                  </button>
                </div>
              </div>

              {/* Publish Form */}
              <form
                onSubmit={handlePublish}
                className="space-y-3.5 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-4"
              >
                {mode === "project" ? (
                  <>
                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Engineering Project Title
                      </label>
                      <input
                        type="text"
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="e.g. Distributed Rate Limiter in .NET 9"
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                          Year / Badge
                        </label>
                        <input
                          type="text"
                          value={projBadge}
                          onChange={(e) => setProjBadge(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] focus:border-[#B83A2D] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                          Role / Subtitle
                        </label>
                        <input
                          type="text"
                          value={projSubtitle}
                          onChange={(e) => setProjSubtitle(e.target.value)}
                          placeholder="Backend Architecture"
                          className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        One-Line Summary
                      </label>
                      <input
                        type="text"
                        value={projSummary}
                        onChange={(e) => setProjSummary(e.target.value)}
                        placeholder="High-throughput asynchronous event gateway..."
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Pipeline Nodes (use -&gt; between steps)
                      </label>
                      <input
                        type="text"
                        value={projPipeline}
                        onChange={(e) => setProjPipeline(e.target.value)}
                        placeholder="Webhook Ingest (HMAC) -> BoundedChannel (202) -> ..."
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 items-end">
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                          Highlight Pill (Emerald)
                        </label>
                        <input
                          type="text"
                          value={projHighlightBadge}
                          onChange={(e) => setProjHighlightBadge(e.target.value)}
                          placeholder="PRODUCTION • <1MS"
                          className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                        />
                      </div>
                      <label className="flex items-center gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={projFeatured}
                          onChange={(e) => setProjFeatured(e.target.checked)}
                          className="accent-emerald-500"
                        />
                        <span className="font-mono text-[11px]">Featured Left Card</span>
                      </label>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Callout Strip (Optional)
                      </label>
                      <input
                        type="text"
                        value={projCallout}
                        onChange={(e) => setProjCallout(e.target.value)}
                        placeholder="75% Token Reduction • Smart retry loops"
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Stack Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={projTags}
                        onChange={(e) => setProjTags(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Problem
                      </label>
                      <textarea
                        rows={2}
                        value={projProblem}
                        onChange={(e) => setProjProblem(e.target.value)}
                        placeholder="What bottleneck or failure mode did this solve?"
                        className="mt-1 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Solution
                      </label>
                      <textarea
                        rows={2}
                        value={projSolution}
                        onChange={(e) => setProjSolution(e.target.value)}
                        placeholder="How did you architect the solution?"
                        className="mt-1 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Impact
                      </label>
                      <textarea
                        rows={2}
                        value={projImpact}
                        onChange={(e) => setProjImpact(e.target.value)}
                        placeholder="Measurable latency, scale, or reliability result..."
                        className="mt-1 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                          Live URL
                        </label>
                        <input
                          type="url"
                          value={projLiveUrl}
                          onChange={(e) => setProjLiveUrl(e.target.value)}
                          placeholder="https://..."
                          className="mt-1 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                          GitHub URL
                        </label>
                        <input
                          type="url"
                          value={projGithubUrl}
                          onChange={(e) => setProjGithubUrl(e.target.value)}
                          placeholder="https://github.com/..."
                          className="mt-1 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="tactile-btn w-full rounded-xl bg-[#2D5A3F] px-4 py-2.5 font-mono text-xs font-bold text-[#F5F1E6] hover:bg-[#234731] disabled:opacity-60"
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
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Sketch, Poem or Note Title
                      </label>
                      <input
                        type="text"
                        required
                        value={persTitle}
                        onChange={(e) => setPersTitle(e.target.value)}
                        placeholder="e.g. Rain Over Kyoto Station (Charcoal Study)"
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                          Category
                        </label>
                        <input
                          type="text"
                          value={persBadge}
                          onChange={(e) => setPersBadge(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] focus:border-[#B83A2D] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                          Medium / Subtitle
                        </label>
                        <input
                          type="text"
                          value={persMeta}
                          onChange={(e) => setPersMeta(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-mono text-xs text-[#1F1D1A] focus:border-[#B83A2D] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Shayari Couplet / Quote (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={persVerse}
                        onChange={(e) => setPersVerse(e.target.value)}
                        placeholder="Write a couplet or sketchbook excerpt..."
                        className="mt-1 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 font-shayari italic text-sm text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-semibold uppercase text-[#5A554E]">
                        Story / Reflection
                      </label>
                      <textarea
                        rows={3}
                        value={persStory}
                        onChange={(e) => setPersStory(e.target.value)}
                        placeholder="Share the story behind this sketch, painting, or verse..."
                        className="mt-1 w-full rounded-xl border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="tactile-btn w-full rounded-xl bg-[#B83A2D] px-4 py-2.5 font-mono text-xs font-bold text-[#F5F1E6] hover:bg-[#9E2F23] disabled:opacity-60"
                    >
                      {submitting ? "Publishing..." : "Publish to Section 03 →"}
                    </button>
                  </>
                )}
              </form>

              {/* Manage Live Entries */}
              <div className="rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5A554E]">
                    Manage Live Entries
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={startNewProject}
                      className="rounded-lg border border-[#2D5A3F]/30 bg-[#2D5A3F]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#2D5A3F] hover:bg-[#2D5A3F]/20 transition-colors"
                    >
                      + Add Project
                    </button>
                    <button
                      type="button"
                      onClick={handleSeed}
                      disabled={seeding}
                      className="font-mono text-[10px] text-[#5A554E] hover:text-[#2D5A3F] underline underline-offset-4"
                    >
                      {seeding ? "Seeding..." : "Sync Defaults to DB"}
                    </button>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2"
                    >
                      <div className="truncate">
                        <p className="font-medium text-[#1F1D1A] truncate">{p.name}</p>
                        <p className="font-mono text-[10px] text-[#2D5A3F]">01 / Engineering</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditProject(p)}
                          className="rounded border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2 py-1 font-mono text-[10px] text-[#1F1D1A] hover:border-[#B83A2D]/50 hover:text-[#B83A2D]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          className="rounded border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2 py-1 font-mono text-[10px] text-rose-400 hover:border-rose-500/40"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}

                  {personalEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#1F1D1A]/15 bg-[#F5F1E6] px-3 py-2"
                    >
                      <div className="truncate">
                        <p className="font-medium text-[#1F1D1A] truncate">{entry.title}</p>
                        <p className="font-mono text-[10px] text-[#B83A2D]">03 / Personal</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePersonal(entry.id)}
                        className="shrink-0 rounded border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2 py-1 font-mono text-[10px] text-rose-400 hover:border-rose-500/40"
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
        <div className="mt-6 border-t border-[#1F1D1A]/15 pt-4 font-mono text-[11px] text-[#5A554E] flex items-center justify-between">
          <span>Abhishek Nikam &bull; OwnerProtocol</span>
          <span className={isUnlocked ? "text-[#2D5A3F] font-semibold" : "text-[#5A554E]"}>
            {isUnlocked ? "UNLOCKED" : "LOCKED"}
          </span>
        </div>
      </div>
    </div>
  );
}
