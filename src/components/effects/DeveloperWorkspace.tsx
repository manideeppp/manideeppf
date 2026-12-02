import { useEffect, useRef, useState } from "react";

const CODE_LINES = [
  'import { VoiceSession, IntentRouter } from "@voice/core";',
  "",
  "export async function handleCall(session: VoiceSession) {",
  '  const transcript = await session.asr.listen({ lang: "te-IN" });',
  "  const intent = await IntentRouter.match(transcript.text);",
  "  return session.tts.respond(intent.reply, { stream: true });",
  "}",
];

type LogLevel = "INFO" | "OK" | "WARN" | "ERROR";

interface LogEntry {
  id: number;
  level: LogLevel;
  text: string;
}

function randomId() {
  return Math.random().toString(16).slice(2, 6);
}

function randomMs(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const LOG_COLORS: Record<LogLevel, string> = {
  INFO: "text-sky-400",
  OK: "text-emerald-400",
  WARN: "text-amber-400",
  ERROR: "text-rose-400",
};

export function DeveloperWorkspace() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, level: "INFO", text: `call.started id=${randomId()} lang=te-IN` },
    { id: 2, level: "OK", text: "asr.transcript conf=0.97" },
    { id: 3, level: "OK", text: `intent.matched ${randomMs(9, 18)}ms` },
    { id: 4, level: "INFO", text: `tts.rendered ${randomMs(180, 240)}ms` },
  ]);

  // Typewriter loop for code editor
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      setLineIndex(CODE_LINES.length);
      return;
    }

    const timeout = setTimeout(() => {
      if (lineIndex >= CODE_LINES.length) {
        setLineIndex(0);
        setCharIndex(0);
        return;
      }
      const currentLine = CODE_LINES[lineIndex];
      if (charIndex < currentLine.length) {
        setCharIndex((c) => c + 1);
      } else {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }
    }, lineIndex >= CODE_LINES.length ? 1800 : 32);

    return () => clearTimeout(timeout);
  }, [lineIndex, charIndex]);

  // Streaming terminal logs
  useEffect(() => {
    const templates: Array<() => { level: LogLevel; text: string }> = [
      () => ({
        level: "INFO",
        text: `call.started id=${randomId()} lang=te-IN`,
      }),
      () => ({
        level: "OK",
        text: `asr.transcript conf=0.${randomMs(92, 99)}`,
      }),
      () => ({
        level: "OK",
        text: `intent.matched ${randomMs(8, 22)}ms`,
      }),
      () => ({
        level: "INFO",
        text: `tts.rendered ${randomMs(160, 240)}ms`,
      }),
      () => ({
        level: "WARN",
        text: `cache.miss key=ctx_${randomId()} fallback=llm`,
      }),
      () => ({
        level: "ERROR",
        text: `retry.upstream id=${randomId()} recovered=true`,
      }),
    ];

    const interval = setInterval(() => {
      const pick = templates[Math.floor(Math.random() * templates.length)]();
      setLogs((prev) => [
        ...prev.slice(-4),
        { id: Date.now() + Math.random(), ...pick },
      ]);
    }, 1700);

    return () => clearInterval(interval);
  }, []);

  // Smooth mouse-follow tilt (max 8 deg, disabled on touch)
  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isTouch || reducedMotion) return;

    let targetX = -3;
    let targetY = 5;
    let currentX = -3;
    let currentY = 5;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetY = Math.max(-8, Math.min(8, nx * 8));
      targetX = Math.max(-8, Math.min(8, -ny * 8));
    };

    const onMouseLeave = () => {
      targetX = -3;
      targetY = 5;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1100px) rotateX(${currentX}deg) rotateY(${currentY}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const el = containerRef.current;
    el?.addEventListener("mousemove", onMouseMove, { passive: true });
    el?.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      el?.removeEventListener("mousemove", onMouseMove);
      el?.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const floatingBadges = [
    { label: "200 OK", pos: "-top-3 right-6" },
    { label: "latency 120ms", pos: "top-16 -right-2 sm:-right-4" },
    { label: "Docker", pos: "bottom-24 -left-2 sm:-left-4" },
    { label: "Kubernetes", pos: "-bottom-3 right-10" },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      {/* Soft Coral Blurred-Gradient Glow */}
      <div
        className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#EF4444]/25 via-[#F87171]/15 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* 3D Tilted Workspace Panel */}
      <div
        ref={cardRef}
        className="relative w-full max-w-[460px] rounded-2xl border border-[var(--color-border)] bg-[#0B0B10]/90 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] will-change-transform"
        style={{
          transform: "perspective(1100px) rotateX(-3deg) rotateY(5deg)",
        }}
      >
        {/* Code Editor Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03] rounded-t-2xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-mono text-[var(--color-text-muted)]">
            voicebot-orchestrator.ts
          </span>
          <span className="w-8" />
        </div>

        {/* Code Editor Body */}
        <div className="p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-[#E2E8F0] min-h-[156px] border-b border-white/10">
          {CODE_LINES.map((line, idx) => {
            if (idx > lineIndex) return null;
            const text =
              idx === lineIndex ? line.slice(0, charIndex) : line;
            const isCurrent = idx === lineIndex && lineIndex < CODE_LINES.length;
            return (
              <div key={idx} className="flex">
                <span className="w-6 shrink-0 select-none text-slate-600">
                  {idx + 1}
                </span>
                <span className="whitespace-pre-wrap break-all">
                  {text}
                  {isCurrent && (
                    <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-[#EF4444] animate-pulse" />
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Streaming Terminal */}
        <div className="p-3.5 bg-[#050507]/90 rounded-b-2xl font-mono text-[10px] sm:text-[11px] space-y-1.5 min-h-[112px]">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">
            Terminal Stream
          </div>
          {logs.map((log) => (
            <div key={log.id} className="flex items-center gap-2 truncate">
              <span className={`font-semibold shrink-0 ${LOG_COLORS[log.level]}`}>
                [{log.level}]
              </span>
              <span className="text-slate-300 truncate">{log.text}</span>
            </div>
          ))}
        </div>

        {/* Floating Glass Cards */}
        {floatingBadges.map((badge) => (
          <div
            key={badge.label}
            className={`hidden sm:flex absolute ${badge.pos} px-2.5 py-1 rounded-lg border border-[var(--color-border)] bg-[#121218]/90 backdrop-blur-md text-[10px] font-mono text-[#F8FAFC] shadow-lg pointer-events-none`}
          >
            {badge.label}
          </div>
        ))}
      </div>
    </div>
  );
}
