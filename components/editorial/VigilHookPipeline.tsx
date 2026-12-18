"use client";

import { useState, useRef, useEffect } from "react";

const PIPELINE_STEPS = [
  {
    code: "01 / INGEST & HMAC",
    title: "202 Accepted",
    desc: "Verifies HMAC-SHA256 on raw bytes.",
    defaultBadge: "0.12ms",
    activeBadge: "VERIFIED",
    status: "Step 1/5: Verifying Stripe HMAC-SHA256 signature on raw bytes (0.12ms)...",
  },
  {
    code: "02 / BOUNDED CHANNEL",
    title: "Backpressure Safe",
    desc: "Bounded System.Threading.Channels (202).",
    defaultBadge: "0.04ms",
    activeBadge: "BUFFERED",
    status: "Step 2/5: Enqueuing into BoundedChannel with backpressure protection (0.04ms)...",
  },
  {
    code: "03 / ZERO-PII MASKING",
    title: "Memory Redaction",
    desc: "Masks [REDACTED_EMAIL] before storage.",
    defaultBadge: "0.08ms",
    activeBadge: "REDACTED",
    status: "Step 3/5: Masking [REDACTED_EMAIL] in memory before persistence or AI inference (0.08ms)...",
  },
  {
    code: "04 / RULE ENGINE (<1 MS)",
    title: "Deterministic Rule",
    desc: "Compiled schema repair, zero AI cost.",
    defaultBadge: "0.54ms",
    activeBadge: "HEALED",
    status: "Step 4/5: Rewriting drifted field total_cents -> amount deterministically (0.54ms)...",
  },
  {
    code: "05 / POLLY FORWARD / DLQ",
    title: "Replay & Purge",
    desc: "Delivers payload & wipes AES-256 vault.",
    defaultBadge: "0.21ms",
    activeBadge: "200 OK",
    status: "Step 5/5: Delivered 200 OK via Polly retry & wiped AES-256 vault (0.21ms).",
  },
];

export default function VigilHookPipeline() {
  const [activeIdx, setActiveIdx] = useState<number>(-1);
  const [completedCount, setCompletedCount] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [statusText, setStatusText] = useState<string>(
    "Simulate a drifted webhook passing through VigilHook’s 5 deterministic stages."
  );
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const runSimulation = () => {
    if (isSimulating) return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setIsSimulating(true);
    setHasRun(false);
    setActiveIdx(-1);
    setCompletedCount(0);

    PIPELINE_STEPS.forEach((step, idx) => {
      const t = setTimeout(() => {
        setActiveIdx(idx);
        setCompletedCount(idx);
        setStatusText(step.status);
      }, idx * 450);
      timersRef.current.push(t);
    });

    const doneTimer = setTimeout(() => {
      setActiveIdx(-1);
      setCompletedCount(PIPELINE_STEPS.length);
      setIsSimulating(false);
      setHasRun(true);
      setStatusText("COMPLETE");
    }, PIPELINE_STEPS.length * 450 + 250);
    timersRef.current.push(doneTimer);
  };

  return (
    <div className="mt-6 rounded-xl border border-hairline bg-filmBlack p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-hairline">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Interactive Hot-Path Trace
          </span>
          <p className="mt-0.5 text-xs text-zinc-400">
            {statusText === "COMPLETE" ? (
              <>
                <span className="text-telemetryGreen font-semibold">
                  Trace complete (0.99ms total):
                </span>{" "}
                Payload healed &amp; delivered with zero LLM latency.
              </>
            ) : (
              statusText
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={runSimulation}
          disabled={isSimulating}
          className="tactile-btn self-start sm:self-auto inline-flex items-center gap-2 rounded-lg border border-filmAmber/40 bg-amber-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-filmAmber hover:bg-amber-500/20 disabled:opacity-70"
        >
          <span className="h-2 w-2 rounded-full bg-filmAmber" />
          <span>
            {isSimulating ? "Running Trace..." : hasRun ? "Replay Pipeline" : "Test Pipeline"}
          </span>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {PIPELINE_STEPS.map((step, idx) => {
          const isActive = activeIdx === idx;
          const isComplete = idx < completedCount;
          const badgeText = isActive || isComplete ? step.activeBadge : step.defaultBadge;
          const badgeClass = isComplete
            ? "text-telemetryGreen font-semibold"
            : isActive
            ? "text-filmAmber font-semibold"
            : "text-zinc-500";

          return (
            <div
              key={step.code}
              className={`pipeline-node rounded-xl p-3.5 ${
                isActive ? "is-active" : isComplete ? "is-complete" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-1 font-mono text-[10px]">
                <span className="text-zinc-500 truncate">{step.code}</span>
                <span className={badgeClass}>{badgeText}</span>
              </div>
              <p className="mt-1.5 text-xs font-bold text-archiveCream">{step.title}</p>
              <p className="mt-1 text-[11px] text-zinc-400 leading-snug">{step.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Before / After Zero-PII & Schema Repair Diff */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-hairline pt-4">
        <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-red-400">
            <span>Before // Drifted Payload + PII</span>
            <span>RAW INGEST</span>
          </div>
          <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-300">
{`{
  "userEmail": "ananya@acme.io",
  "cust_phone": "+91-98201-44120",
  "amount_str": "499.00"
}`}
          </pre>
        </div>

        <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-telemetryGreen">
            <span>After // Zero-PII + Repaired (&lt;1ms)</span>
            <span>DISPATCHED</span>
          </div>
          <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-200">
{`{
  "email": "[REDACTED_EMAIL]",
  "phone": "[REDACTED_PHONE]",
  "amountCents": 49900
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}
