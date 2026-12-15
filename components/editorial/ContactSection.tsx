"use client";

import { Mail, MapPin, Copy, Linkedin, Github, Download, FileText } from "lucide-react";

interface Props {
  email: string;
  location: string;
  github: string;
  linkedin: string;
  onCopyEmail: () => void;
  onCopyPitch: () => void;
}

export default function ContactSection({
  email,
  location,
  github,
  linkedin,
  onCopyEmail,
  onCopyPitch,
}: Props) {
  return (
    <section id="contact" className="border-t border-hairline py-20 sm:py-24">
      <div className="editorial-card p-7 sm:p-11">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
          <Mail className="h-3.5 w-3.5" />
          04 / GET IN TOUCH
        </span>

        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-normal tracking-tight sm:text-5xl leading-[1.08] text-archiveCream">
          Let&rsquo;s build resilient software, or talk art, cinema &amp; systems.
        </h2>

        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#D4D1C9]">
          I&rsquo;m currently open to Full Stack and Backend{" "}
          <strong className="text-archiveCream">.NET / Angular</strong> engineering roles in Pune,
          Maharashtra (hybrid or remote). Reach out directly by email, LinkedIn, or GitHub.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-300">
          <span className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-filmBlack px-3 py-2">
            <Mail className="h-3.5 w-3.5 text-telemetryGreen" />
            <span>{email}</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-filmBlack px-3 py-2 text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-filmAmber" />
            <span>{location}</span>
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onCopyEmail}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-archiveCream px-5 py-3 text-xs sm:text-sm font-bold text-filmBlack hover:bg-white"
          >
            <Copy className="h-4 w-4" />
            <span>Copy Email</span>
          </button>

          <button
            type="button"
            onClick={onCopyPitch}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-telemetryGreen/40 bg-telemetryGreen/10 px-4 py-3 text-xs sm:text-sm font-semibold text-telemetryGreen hover:bg-telemetryGreen/20"
          >
            <FileText className="h-4 w-4" />
            <span>Copy 30-Sec Pitch</span>
          </button>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-hairline bg-filmBlack px-4 py-3 text-xs sm:text-sm font-semibold text-archiveCream hover:border-zinc-600"
          >
            <Linkedin className="h-4 w-4 text-zinc-400" />
            <span>LinkedIn ↗</span>
          </a>

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-hairline bg-filmBlack px-4 py-3 text-xs sm:text-sm font-semibold text-archiveCream hover:border-zinc-600"
          >
            <Github className="h-4 w-4 text-zinc-400" />
            <span>GitHub ↗</span>
          </a>

          <a
            href="/api/cv?download=1"
            download="Abhishek_Nikam_CV.pdf"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-hairline bg-filmBlack px-4 py-3 text-xs sm:text-sm font-semibold text-filmAmber hover:border-filmAmber/50"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
