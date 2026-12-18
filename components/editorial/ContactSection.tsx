"use client";

import { Mail, MapPin, Copy, Linkedin, Github, Download, FileText } from "lucide-react";

interface Props {
  email: string;
  location: string;
  github: string;
  linkedin: string;
  onCopyEmail: () => void;
  onCopyPitch: () => void;
  onTrackCv?: () => void;
}

export default function ContactSection({
  email,
  location,
  github,
  linkedin,
  onCopyEmail,
  onCopyPitch,
  onTrackCv,
}: Props) {
  return (
    <section id="contact" className="border-t border-[#1F1D1A]/15 py-20 sm:py-24">
      <div className="editorial-card p-7 sm:p-11">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#B83A2D]">
          <Mail className="h-3.5 w-3.5" />
          [04] CONTACT &bull; GET IN TOUCH
        </span>

        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-normal tracking-tight sm:text-5xl leading-[1.08] text-[#1F1D1A]">
          Let&rsquo;s build resilient software, or talk art, cinema &amp; systems.
        </h2>

        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#5A554E]">
          I&rsquo;m currently open to Full Stack and Backend{" "}
          <strong className="text-[#1F1D1A]">.NET / Angular</strong> engineering roles in Pune,
          Maharashtra (hybrid or remote). Reach out directly by email, LinkedIn, or GitHub.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-[#1F1D1A]">
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA]/70 px-3 py-2">
            <Mail className="h-3.5 w-3.5 text-[#B83A2D]" />
            <span>{email}</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA]/70 px-3 py-2 text-[#5A554E]">
            <MapPin className="h-3.5 w-3.5 text-[#B83A2D]" />
            <span>{location}</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#2D5A3F]/30 bg-[#2D5A3F]/10 px-3 py-2 text-[#2D5A3F]">
            <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>Pune (IST) &bull; Immediate Joiner &bull; Remote / Hybrid</span>
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onCopyEmail}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-[#1F1D1A] px-5 py-3 text-xs sm:text-sm font-semibold text-[#F5F1E6] hover:bg-[#B83A2D]"
          >
            <Copy className="h-4 w-4" />
            <span>Copy Email</span>
          </button>

          <button
            type="button"
            onClick={onCopyPitch}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-[#B83A2D]/35 bg-[#B83A2D]/8 px-4 py-3 text-xs sm:text-sm font-semibold text-[#B83A2D] hover:bg-[#B83A2D]/15"
          >
            <FileText className="h-4 w-4" />
            <span>Copy 30-Sec Pitch</span>
          </button>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-4 py-3 text-xs sm:text-sm font-semibold text-[#1F1D1A] hover:border-[#B83A2D]/50"
          >
            <Linkedin className="h-4 w-4 text-[#5A554E]" />
            <span>LinkedIn ↗</span>
          </a>

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-4 py-3 text-xs sm:text-sm font-semibold text-[#1F1D1A] hover:border-[#B83A2D]/50"
          >
            <Github className="h-4 w-4 text-[#5A554E]" />
            <span>GitHub ↗</span>
          </a>

          <a
            href="/api/cv?download=1"
            download="Abhishek_Nikam_CV.pdf"
            onClick={onTrackCv}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-4 py-3 text-xs sm:text-sm font-semibold text-[#B83A2D] hover:border-[#B83A2D]/50"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
