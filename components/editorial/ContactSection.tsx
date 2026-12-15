"use client";

interface Props {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  onCopyEmail: () => void;
}

export default function ContactSection({
  email,
  phone,
  location,
  github,
  linkedin,
  onCopyEmail,
}: Props) {
  return (
    <section id="contact" className="border-t border-hairline py-20 sm:py-24">
      <div className="editorial-card p-7 sm:p-11">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
          04 / GET IN TOUCH
        </span>

        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-normal tracking-tight sm:text-5xl leading-[1.08] text-archiveCream">
          Let&rsquo;s build resilient software&mdash;or talk art, cinema &amp; systems.
        </h2>

        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#D4D1C9]">
          I&rsquo;m currently open to Full Stack and Backend{" "}
          <strong className="text-archiveCream">.NET / Angular</strong> engineering roles in Pune,
          Maharashtra (hybrid or remote). Reach out directly by email, phone, LinkedIn, or GitHub.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-300">
          <span className="rounded-lg border border-hairline bg-filmBlack px-3 py-2">{email}</span>
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="rounded-lg border border-hairline bg-filmBlack px-3 py-2 hover:border-zinc-600 hover:text-archiveCream transition-colors"
          >
            {phone}
          </a>
          <span className="rounded-lg border border-hairline bg-filmBlack px-3 py-2 text-zinc-400">
            {location}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onCopyEmail}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-archiveCream px-5 py-3 text-xs sm:text-sm font-bold text-filmBlack hover:bg-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
              />
            </svg>
            <span>Copy Email</span>
          </button>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-hairline bg-filmBlack px-4 py-3 text-xs sm:text-sm font-semibold text-archiveCream hover:border-zinc-600"
          >
            <span>LinkedIn ↗</span>
          </a>

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-hairline bg-filmBlack px-4 py-3 text-xs sm:text-sm font-semibold text-archiveCream hover:border-zinc-600"
          >
            <span>GitHub ↗</span>
          </a>

          <a
            href="/cv.pdf"
            download="Abhishek_Nikam_CV.pdf"
            className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-hairline bg-filmBlack px-4 py-3 text-xs sm:text-sm font-semibold text-filmAmber hover:border-filmAmber/50"
          >
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
