"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Terminal,
  Sparkles,
  Download,
  ExternalLink,
  Github,
  ArrowRight,
  Plus,
  Pencil,
} from "lucide-react";
import type { PortfolioViewData, EditorialProject } from "@/hooks/usePortfolioData";
import type { MacroSectionKey } from "./MacroPadHero";
import EngineeringSection from "./EngineeringSection";
import ExperienceSection from "./ExperienceSection";
import PersonalSection from "./PersonalSection";
import ContactSection from "./ContactSection";

interface Props {
  activeKey: MacroSectionKey;
  data: PortfolioViewData;
  onSelectKey: (key: MacroSectionKey) => void;
  onOpenInteractive: () => void;
  onOpenRoleFit: () => void;
  onCopyEmail: () => void;
  onCopyPitch: () => void;
  onTrackCv: () => void;
  ownerUnlocked?: boolean;
  onAddProject?: () => void;
  onEditProject?: (project: EditorialProject) => void;
}

const HOME_TAGS = [".NET 9", "Angular 19", "PostgreSQL", "SQL Server", "Claude Code"];

export default function MacroPadSections({
  activeKey,
  data,
  onSelectKey,
  onOpenInteractive,
  onOpenRoleFit,
  onCopyEmail,
  onCopyPitch,
  onTrackCv,
  ownerUnlocked,
  onAddProject,
  onEditProject,
}: Props) {
  const workProjects = data.projects.filter(
    (p) => p.id === "vigilhook" || p.id === "multi-agent-support" || p.featured
  );

  return (
    <div className="mx-auto max-w-[1060px] px-4 sm:px-6 pb-20">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeKey}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#1F1D1A]/12 bg-[#F4F1EA] p-6 sm:p-9 shadow-sm"
        >
          {activeKey === "HOME" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1D1A]/12 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B83A2D]">
                  <span className="h-2 w-2 rounded-full bg-[#2D5A3F]" />
                  KEY 01 // HOME &bull; PUNE / REMOTE &bull; IMMEDIATE JOINER
                </span>
                <span className="font-mono text-[11px] text-[#5A554E]">
                  2+ YRS PRODUCTION .NET
                </span>
              </div>

              <div>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1F1D1A]">
                  Abhishek Waman Nikam
                </h1>
                <p className="mt-2 font-mono text-xs sm:text-sm uppercase tracking-wider text-[#B83A2D] font-semibold">
                  Full-Stack .NET &amp; AI-Assisted Engineer
                </p>
                <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5A554E]">
                  {data.profile.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {HOME_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#1F1D1A]/15 bg-[#EAE7E1]/70 px-3 py-1 text-[#1F1D1A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectKey("WORK")}
                  className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-[#1F1D1A] px-5 py-2.5 font-mono text-xs font-semibold text-[#F4F1EA] hover:bg-[#B83A2D]"
                >
                  <span>Inspect Flagship Work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenInteractive}
                  className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-[#B83A2D]/35 bg-[#B83A2D]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#B83A2D] hover:bg-[#B83A2D]/15"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Ask AI / Terminal (Ctrl+K)</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenRoleFit}
                  className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#EAE7E1]/60 px-4 py-2.5 font-mono text-xs font-semibold text-[#1F1D1A] hover:border-[#B83A2D]/50"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#B83A2D]" />
                  <span>Match Job Description</span>
                </button>

                <a
                  href="/api/cv?download=1"
                  download="Abhishek_Nikam_CV.pdf"
                  onClick={onTrackCv}
                  className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#EAE7E1]/60 px-4 py-2.5 font-mono text-xs font-semibold text-[#5A554E] hover:text-[#1F1D1A]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          )}

          {activeKey === "WORK" && (
            <div className="[&>section]:border-t-0 [&>section]:py-0">
              <EngineeringSection projects={workProjects.length ? workProjects : data.projects} />
            </div>
          )}

          {activeKey === "EXP" && (
            <div className="[&>section]:border-t-0 [&>section]:py-0">
              <ExperienceSection
                experience={data.experience}
                education={data.education}
                skills={data.skills}
                certifications={data.certifications}
              />
            </div>
          )}

          {activeKey === "PROJ" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1D1A]/12 pb-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B83A2D]">
                    KEY 04 // PROJ &bull; ARCHIVE
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[#1F1D1A]">
                    All Engineering Projects
                  </h2>
                </div>
                {ownerUnlocked && onAddProject && (
                  <button
                    type="button"
                    onClick={onAddProject}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-xl border border-[#2D5A3F]/35 bg-[#2D5A3F]/10 px-3.5 py-2 font-mono text-xs font-semibold text-[#2D5A3F] hover:bg-[#2D5A3F]/20 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Project</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.projects.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[#1F1D1A]/12 bg-[#EAE7E1]/45 p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-xl font-bold text-[#1F1D1A]">
                            {p.name}
                          </h3>
                          {p.badge && (
                            <span className="mt-1 inline-block font-mono text-[10px] uppercase tracking-wider text-[#B83A2D]">
                              {p.badge}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {ownerUnlocked && onEditProject && (
                            <button
                              type="button"
                              onClick={() => onEditProject(p)}
                              aria-label={`Edit ${p.name}`}
                              className="inline-flex items-center gap-1 rounded-md border border-[#1F1D1A]/15 bg-[#F4F1EA] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5A554E] hover:border-[#B83A2D]/40 hover:text-[#B83A2D] transition-colors"
                            >
                              <Pencil className="h-2.5 w-2.5" />
                              <span>Edit</span>
                            </button>
                          )}
                          {p.live && (
                            <a
                              href={p.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs text-[#B83A2D] hover:underline"
                            >
                              <span>Live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {p.github && (
                            <a
                              href={p.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${p.name} GitHub`}
                              className="text-[#1F1D1A] hover:text-[#B83A2D]"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5A554E]">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#1F1D1A]/10 font-mono text-[10px] text-[#5A554E]">
                      {p.tags.map((t, idx) => (
                        <span
                          key={`${t}-${idx}`}
                          className="rounded border border-[#1F1D1A]/12 bg-[#F4F1EA] px-2 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeKey === "CRAFT" && (
            <div className="[&>section]:border-t-0 [&>section]:py-0">
              <PersonalSection entries={data.personalEntries} />
            </div>
          )}

          {activeKey === "CONTACT" && (
            <div className="[&>section]:border-t-0 [&>section]:py-0 [&>section>div]:border-0 [&>section>div]:bg-transparent [&>section>div]:p-0 [&>section>div]:shadow-none [&>section>div]:backdrop-blur-none">
              <ContactSection
                email={data.profile.email}
                location={data.profile.location}
                github={data.profile.github}
                linkedin={data.profile.linkedin}
                onCopyEmail={onCopyEmail}
                onCopyPitch={onCopyPitch}
                onTrackCv={onTrackCv}
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
