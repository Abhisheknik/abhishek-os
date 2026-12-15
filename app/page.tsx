"use client";

import { useState, useRef, useCallback } from "react";
import { usePortfolioData, type EditorialProject } from "@/hooks/usePortfolioData";
import type { PersonalEntry } from "@/data/portfolio";
import EngineeringSection from "@/components/editorial/EngineeringSection";
import ExperienceSection from "@/components/editorial/ExperienceSection";
import PersonalSection from "@/components/editorial/PersonalSection";
import ContactSection from "@/components/editorial/ContactSection";
import OwnerProtocol from "@/components/owner/OwnerProtocol";

export default function Home() {
  const { data, refresh, setData } = usePortfolioData();
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2600);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(data.profile.email).catch(() => {});
    showToast(`Copied ${data.profile.email}`);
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
      {/* Subtle 3% Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-hairline bg-studioElevated px-4 py-3 text-xs sm:text-sm font-medium text-archiveCream shadow-2xl transition-all duration-300 ${
          toastVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-telemetryGreen" />
        <span>{toastMsg}</span>
      </div>

      {/* 1. TOP STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-filmBlack/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-6 py-4">
          {/* Left: Name & Status Indicator */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-telemetryGreen" title="Open to Work" />
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-archiveCream">
              ABHISHEK NIKAM
            </span>
            <span className="hidden lg:inline font-mono text-xs text-[#8E8B84]">
              &bull; Pune, India &bull; Open to Work
            </span>
          </a>

          {/* Center: 4 Clean Anchor Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-medium text-zinc-400"
          >
            <a href="#engineering" className="hover:text-archiveCream transition-colors">
              Engineering
            </a>
            <a href="#experience" className="hover:text-archiveCream transition-colors">
              Experience
            </a>
            <a href="#personal" className="hover:text-archiveCream transition-colors">
              Personal Side
            </a>
            <a href="#contact" className="hover:text-archiveCream transition-colors">
              Contact
            </a>
          </nav>

          {/* Right: Single Subtle Owner Studio Lock Button */}
          <button
            type="button"
            onClick={() => setOwnerOpen(true)}
            aria-label="Open Owner Studio"
            className="tactile-btn inline-flex items-center gap-2 rounded-lg border border-hairline bg-studioSurface px-3 py-1.5 font-mono text-xs text-zinc-400 hover:border-filmAmber/50 hover:text-filmAmber"
          >
            <svg
              className={`h-3.5 w-3.5 ${
                ownerUnlocked ? "text-telemetryGreen" : "text-zinc-500"
              }`}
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
            <span>Owner Studio</span>
          </button>
        </div>

        {/* Mobile Compact Sub-Nav */}
        <nav
          aria-label="Mobile Navigation"
          className="flex md:hidden items-center justify-center gap-5 border-t border-hairline/70 px-4 py-2 text-xs font-medium text-zinc-400"
        >
          <a href="#engineering" className="hover:text-archiveCream">
            Engineering
          </a>
          <a href="#experience" className="hover:text-archiveCream">
            Experience
          </a>
          <a href="#personal" className="hover:text-archiveCream">
            Personal Side
          </a>
          <a href="#contact" className="hover:text-archiveCream">
            Contact
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-[1040px] px-6 pt-14 pb-28 sm:pt-20">
        {/* 2. EDITORIAL HERO */}
        <section className="pb-20 sm:pb-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-studioSurface px-3.5 py-1.5 font-mono text-[11px] sm:text-xs font-medium tracking-wider text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-telemetryGreen" />
            <span>FULL STACK .NET ENGINEER &bull; C# / .NET 8 &amp; 9 &bull; ANGULAR 19</span>
          </div>

          <h1 className="mt-6 max-w-4xl font-serif text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-archiveCream sm:text-6xl lg:text-[4.5rem]">
            Building <span className="italic text-telemetryGreen">resilient backend systems</span>{" "}
            &amp; thoughtful digital experiences.
          </h1>

          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#D4D1C9] font-normal">
            {data.profile.summary}
          </p>

          {/* 3 Clean Primary Actions + Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#engineering"
              className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-archiveCream px-5 py-3 text-xs sm:text-sm font-bold text-filmBlack hover:bg-white"
            >
              <span>View Engineering Work</span>
              <span aria-hidden="true">&darr;</span>
            </a>

            <a
              href="#personal"
              className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-filmAmber/40 bg-amber-500/10 px-5 py-3 text-xs sm:text-sm font-semibold text-filmAmber hover:bg-amber-500/20"
            >
              <span>Explore Personal Side</span>
            </a>

            <a
              href="/cv.pdf"
              download="Abhishek_Nikam_CV.pdf"
              className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-hairline bg-studioSurface px-4 py-3 text-xs sm:text-sm font-semibold text-zinc-200 hover:border-zinc-600 hover:text-white"
            >
              <svg
                className="h-4 w-4 text-zinc-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={data.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-filmBlack px-3.5 py-3 text-xs font-mono text-zinc-300 hover:border-zinc-600 hover:text-white"
              >
                <span>GitHub ↗</span>
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-filmBlack px-3.5 py-3 text-xs font-mono text-zinc-300 hover:border-zinc-600 hover:text-white"
              >
                <span>LinkedIn ↗</span>
              </a>
            </div>
          </div>

          {/* Scannable Highlights Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 rounded-2xl border border-hairline bg-studioSurface p-5 sm:grid-cols-3 sm:p-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E8B84]">
                Core Stack
              </span>
              <p className="mt-1 font-serif text-xl sm:text-2xl text-archiveCream">
                .NET 8/9, C#, ASP.NET Core &amp; Angular 19
              </p>
            </div>
            <div className="sm:border-l sm:border-hairline sm:pl-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E8B84]">
                Production Scale
              </span>
              <p className="mt-1 font-serif text-xl sm:text-2xl text-telemetryGreen">
                20,000+ Candidates Served at iMocha
              </p>
            </div>
            <div className="sm:border-l sm:border-hairline sm:pl-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E8B84]">
                Beyond the Terminal
              </span>
              <p className="mt-1 font-serif text-xl sm:text-2xl text-filmAmber">
                Charcoal Art, Shayari &amp; Dream: Japan
              </p>
            </div>
          </div>
        </section>

        {/* 3. SECTION 01 — ENGINEERING WORK */}
        <EngineeringSection projects={data.projects} />

        {/* 4. SECTION 02 — EXPERIENCE & CREDENTIALS */}
        <ExperienceSection
          experience={data.experience}
          education={data.education}
          skills={data.skills}
          certifications={data.certifications}
        />

        {/* 5. SECTION 03 — BEYOND CODE — PERSONAL SIDE */}
        <PersonalSection entries={data.personalEntries} />

        {/* 6. SECTION 04 — GET IN TOUCH */}
        <ContactSection
          email={data.profile.email}
          phone={data.profile.phone}
          location={data.profile.location}
          github={data.profile.github}
          linkedin={data.profile.linkedin}
          onCopyEmail={copyEmail}
        />
      </main>

      {/* Minimal Public Footer */}
      <footer className="border-t border-hairline py-8">
        <div className="mx-auto flex max-w-[1040px] flex-col sm:flex-row items-center justify-between gap-3 px-6 font-mono text-xs text-[#8E8B84]">
          <p>&copy; 2026 Abhishek Nikam &bull; Pune, Maharashtra, India</p>
          <p>Full Stack .NET Engineer &bull; Sketchbook &amp; Verses</p>
        </div>
      </footer>

      {/* 7. OWNER-ONLY 'OWNER STUDIO' DRAWER */}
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
      />
    </>
  );
}
