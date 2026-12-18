"use client";

import { useState, useEffect, useRef } from "react";
import { Sparkles, Terminal, X, Send, Loader2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";

interface Props {
  open: boolean;
  onClose: () => void;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface TermLine {
  type: "cmd" | "out";
  text: string;
}

const SUGGESTIONS = [
  "Explain VigilHook's <1ms schema repair",
  "What did Abhishek build at iMocha?",
  "How does the Multi-Agent AI pipeline save 75% tokens?",
  "Tell me about his craft & Japan inspiration",
];

function localAiFallback(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("vigil") || q.includes("webhook") || q.includes("dlq")) {
    return "VigilHook (.NET 9, C#, System.Threading.Channels, PostgreSQL, AES-256) is a self-healing webhook gateway. It ingests webhooks with 202 Accepted, masks PII in memory ([REDACTED_EMAIL]), intercepts schema drift, and compiles approved repairs into deterministic <1ms rules with zero recurring LLM cost.";
  }
  if (q.includes("imocha") || q.includes("work") || q.includes("experience")) {
    return "At iMocha (Sep 2024 – Present, Associate Software Engineer), Abhishek migrated core RESTful Web APIs from .NET Framework 4.5 to .NET 8 and ASP.NET MVC admin modules to Angular 19, engineered a SQL Server Report Function Engine serving 20,000+ candidates, overhauled the PDF engine with Playwright, and built Workday, SAP, Workable, Oracle ATS, Kombo, and HubSpot CRM integrations.";
  }
  if (q.includes("agent") || q.includes("rag") || q.includes("token")) {
    return "His Multi-Agent AI Customer Support Pipeline uses a .NET Minimal API with an Intent Classifier agent + SQLite RAG Retriever + Multi-LLM Router (Gemini Flash, Groq, Ollama) and SSE streaming—cutting overall token consumption by 75%.";
  }
  if (q.includes("craft") || q.includes("japan") || q.includes("shayari") || q.includes("art")) {
    return "Outside engineering, Abhishek creates charcoal sketches and oil paintings (@framesbyabhii), writes Hindi/Urdu/English shayari, listens to Indian classical ragas and ghazals on 5km evening walks in Pune, and draws minimalist inspiration from Japan (Tokyo & Kyoto).";
  }
  return `${portfolio.profile.name} is a Full Stack .NET Engineer (.NET 8/9, C#, Angular 19, SQL Server) in Pune, India. Try asking about VigilHook, his iMocha .NET 8 migration, his Multi-Agent AI pipeline, or switch to the Terminal tab!`;
}

export default function InteractiveDrawer({ open, onClose }: Props) {
  const [tab, setTab] = useState<"ai" | "terminal">("ai");

  // AI Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Welcome to abhishek-os. Ask me anything about Abhishek's .NET 8/9 systems, VigilHook, iMocha work, or switch to the Terminal tab.",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // Terminal State
  const [termLines, setTermLines] = useState<TermLine[]>([
    { type: "out", text: "abhishek-os v2.0 (kyoto-washi) — type 'help' for commands." },
  ]);
  const [termInput, setTermInput] = useState("");
  const termBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    termBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [termLines]);

  const sendChat = async (textOverride?: string) => {
    const q = (textOverride ?? chatInput).trim();
    if (!q || chatLoading) return;
    setChatInput("");
    setMessages((prev) => [...prev, { role: "user", content: q }]);
    setChatLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      if (res.ok) {
        const data = (await res.json()) as { answer?: string };
        if (data.answer && !data.answer.toLowerCase().includes("not configured")) {
          setMessages((prev) => [...prev, { role: "assistant", content: data.answer! }]);
          setChatLoading(false);
          return;
        }
      }
    } catch {
      // fall through
    }

    setMessages((prev) => [...prev, { role: "assistant", content: localAiFallback(q) }]);
    setChatLoading(false);
  };

  const runCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = termInput.trim();
    if (!raw) return;
    setTermInput("");
    const cmd = raw.toLowerCase();

    if (cmd === "clear") {
      setTermLines([]);
      return;
    }

    let out = "";
    if (cmd === "help") {
      out = [
        "Available commands:",
        "  whoami      — Profile & current status",
        "  projects    — List VigilHook, Multi-Agent AI, Data Extraction",
        "  experience  — Career timeline (iMocha, Probity, Microsoft...)",
        "  skills      — Core technical stack",
        "  certs       — Verified Azure, AWS & Anthropic credentials",
        "  contact     — Email, LinkedIn & GitHub",
        "  goto <sec>  — Jump to work | systems | craft | contact",
        "  clear       — Clear terminal output",
      ].join("\n");
    } else if (cmd === "whoami") {
      out = `${portfolio.profile.name} | ${portfolio.profile.title}\nLocation: ${portfolio.profile.location}\n${portfolio.profile.summary}`;
    } else if (cmd === "projects") {
      out = portfolio.projects
        .map((p) => `• ${p.name} [${p.badge || "PROJECT"}]\n  ${p.description}`)
        .join("\n\n");
    } else if (cmd === "experience") {
      out = portfolio.experience
        .map((ex) => `• ${ex.company} — ${ex.role} (${ex.period})`)
        .join("\n");
    } else if (cmd === "skills") {
      out = Object.entries(portfolio.skills)
        .map(([k, v]) => `${k}: ${v.join(", ")}`)
        .join("\n");
    } else if (cmd === "certs") {
      out = portfolio.certifications
        .map((c) => `✓ ${c.name} (${c.issuer})`)
        .join("\n");
    } else if (cmd === "contact") {
      out = `Email:    ${portfolio.profile.email}\nGitHub:   ${portfolio.profile.github}\nLinkedIn: ${portfolio.profile.linkedin}`;
    } else if (cmd.startsWith("goto ")) {
      const target = cmd.replace("goto ", "").trim();
      const map: Record<string, string> = {
        work: "#engineering",
        systems: "#experience",
        craft: "#personal",
        contact: "#contact",
      };
      const sel = map[target];
      if (sel) {
        document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
        out = `Navigating to ${sel}...`;
      } else {
        out = "Unknown section. Try: goto work | systems | craft | contact";
      }
    } else {
      out = `Command not found: '${raw}'. Type 'help' for available commands.`;
    }

    setTermLines((prev) => [
      ...prev,
      { type: "cmd", text: raw },
      { type: "out", text: out },
    ]);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive AI and Terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1D1A]/50 backdrop-blur-xs"
    >
      <div className="h-full w-full max-w-lg border-l border-[#1F1D1A]/15 bg-[#F5F1E6] p-6 shadow-2xl animate-drawer flex flex-col justify-between">
        {/* Header & Tabs */}
        <div>
          <div className="flex items-center justify-between border-b border-[#1F1D1A]/15 pb-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#B83A2D] font-serif text-xs font-bold text-[#F5F1E6]">
                印
              </span>
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B83A2D]">
                  abhishek-os interactive
                </span>
                <h3 className="text-sm font-bold text-[#1F1D1A]">
                  Ask AI or Run Terminal Commands
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Interactive Drawer"
              className="rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA] p-1.5 text-[#5A554E] hover:text-[#1F1D1A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/70 p-1">
            <button
              type="button"
              onClick={() => setTab("ai")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 font-mono text-xs font-semibold transition-colors ${
                tab === "ai"
                  ? "bg-[#F5F1E6] text-[#B83A2D] shadow-xs"
                  : "text-[#5A554E] hover:text-[#1F1D1A]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ask Abhishek.AI</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("terminal")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 font-mono text-xs font-semibold transition-colors ${
                tab === "terminal"
                  ? "bg-[#1F1D1A] text-[#F5F1E6] shadow-xs"
                  : "text-[#5A554E] hover:text-[#1F1D1A]"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>Terminal</span>
            </button>
          </div>
        </div>

        {/* Body */}
        {tab === "ai" ? (
          <div className="flex-1 flex flex-col min-h-0 mt-4">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendChat(s)}
                  className="rounded-lg border border-[#1F1D1A]/15 bg-[#EDE8DA]/60 px-2.5 py-1 font-mono text-[10px] text-[#5A554E] hover:border-[#B83A2D]/50 hover:text-[#B83A2D] transition-colors text-left"
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed ${
                    m.role === "user"
                      ? "ml-8 border-[#B83A2D]/25 bg-[#B83A2D]/8 text-[#1F1D1A]"
                      : "mr-4 border-[#1F1D1A]/12 bg-[#EDE8DA]/60 text-[#1F1D1A]"
                  }`}
                >
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-[#5A554E] mb-1">
                    {m.role === "user" ? "YOU" : "ABHISHEK.AI"}
                  </span>
                  <p className="whitespace-pre-line">{m.content}</p>
                </div>
              ))}
              {chatLoading && (
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#5A554E]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B83A2D]" />
                  <span>Thinking...</span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChat();
              }}
              className="mt-4 flex items-center gap-2 border-t border-[#1F1D1A]/15 pt-4"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about .NET 9, VigilHook, iMocha..."
                className="flex-1 rounded-xl border border-[#1F1D1A]/15 bg-[#EDE8DA]/50 px-3.5 py-2.5 text-xs text-[#1F1D1A] placeholder-[#5A554E]/60 focus:border-[#B83A2D] focus:outline-none"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                className="tactile-btn rounded-xl bg-[#1F1D1A] p-2.5 text-[#F5F1E6] hover:bg-[#B83A2D] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-0 mt-4 rounded-xl border border-[#1F1D1A]/20 bg-[#1F1D1A] p-4 font-mono text-xs text-[#F5F1E6]">
            <div className="flex-1 overflow-y-auto space-y-2.5">
              {termLines.map((line, idx) => (
                <div key={idx}>
                  {line.type === "cmd" ? (
                    <div className="text-[#F59E0B]">
                      <span className="text-[#10B981]">abhishek@kyoto:~$</span> {line.text}
                    </div>
                  ) : (
                    <pre className="whitespace-pre-wrap text-[#D4D1C9] leading-relaxed">
                      {line.text}
                    </pre>
                  )}
                </div>
              ))}
              <div ref={termBottomRef} />
            </div>

            <form onSubmit={runCommand} className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
              <span className="text-[#10B981] shrink-0">abhishek@kyoto:~$</span>
              <input
                type="text"
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder="help"
                autoFocus
                className="flex-1 bg-transparent text-[#F5F1E6] placeholder-white/30 focus:outline-none"
              />
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
