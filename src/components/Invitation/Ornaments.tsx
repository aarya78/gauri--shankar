import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { TEXT_SHADOW } from "../../data/invitation";
import { useInvite } from "./InviteContext";

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-[2.5cqw] ${className}`}>
      <span className="h-px w-[16cqw]" style={{ background: "linear-gradient(to right, transparent, #b8862f)" }} />
      <svg viewBox="0 0 24 24" className="w-[5cqw]" fill="none" stroke="#b8862f" strokeWidth="1.3" aria-hidden="true">
        <path d="M12 19c-3-1.5-5-4-5-7 2 0 4 1 5 3 1-2 3-3 5-3 0 3-2 5.5-5 7zM12 15c-1.6-2-1.6-5 0-8 1.6 3 1.6 6 0 8zM4 13c1.5 0 3 .6 4 2M20 13c-1.5 0-3 .6-4 2" />
      </svg>
      <span className="h-px w-[16cqw]" style={{ background: "linear-gradient(to left, transparent, #b8862f)" }} />
    </div>
  );
}

export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="text-center">
      <p className="inv-label text-[2.8cqw] font-semibold" style={{ color: "#6c4a0c", textShadow: TEXT_SHADOW }}>
        {label}
      </p>
      <h2 className="inv-script mt-[1cqw] text-[11cqw] leading-[1.1]" style={{ color: "#9a1d45", textShadow: TEXT_SHADOW }}>
        {title}
      </h2>
      <Divider className="mt-[1.5cqw]" />
    </div>
  );
}

/** Fade + rise once when scrolled into view (root = the phone's scroller). */
export function Reveal({
  children,
  y = 28,
  scale,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  y?: number;
  scale?: number;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, scale: scale ?? 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const PETALS = [
  { left: 8, w: 3.4, c: "#e77f98" },
  { left: 22, w: 2.72, c: "#f2a3b5" },
  { left: 37, w: 3.91, c: "#f2a3b5" },
  { left: 51, w: 2.38, c: "#e77f98" },
  { left: 64, w: 3.23, c: "#f2a3b5" },
  { left: 78, w: 3.74, c: "#f2a3b5" },
  { left: 90, w: 2.89, c: "#e77f98" },
  { left: 15, w: 2.55, c: "#f2a3b5" },
  { left: 45, w: 3.4, c: "#f2a3b5" },
  { left: 71, w: 3.06, c: "#e77f98" },
];

export function Petals({ run = true }: { run?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PETALS.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 14"
          className="absolute"
          style={{ left: `${p.left}%`, width: `${p.w}cqw` }}
          initial={{ top: "-6%", opacity: 0, rotate: 0 }}
          animate={
            run
              ? {
                  top: ["-6%", "104%"],
                  x: [0, i % 2 ? 24 : -24, i % 2 ? -10 : 12],
                  rotate: [0, i % 2 ? 260 : -260],
                  opacity: [0, 0.9, 0.9, 0],
                }
              : undefined
          }
          transition={{
            duration: 9 + (i % 4) * 2.2,
            delay: 0.8 + i * 0.9,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <path d="M1 7C4 1 13 0 19 7 13 14 4 13 1 7z" fill={p.c} opacity="0.85" />
        </motion.svg>
      ))}
    </div>
  );
}
