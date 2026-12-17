import { motion } from "framer-motion";
import { Pointer } from "lucide-react";
import { ASSETS, TEXT_SHADOW } from "../../data/invitation";
import { Petals } from "./Ornaments";

const ease = [0.22, 1, 0.36, 1] as const;
const u = (n: number) => `calc(var(--u) * ${n})`;
const shadow = { textShadow: TEXT_SHADOW };

/** "Tap to open" cover: hand and foot slide in, then the names appear. */
export default function CoverScreen({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-center bg-[#fbf4f1]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
    >
      <div className="@container relative h-full w-full max-w-[480px]">
        <button
          type="button"
          aria-label="Open invitation"
          onClick={onOpen}
          className="absolute inset-0 block cursor-pointer overflow-hidden text-left"
          style={{ background: "#f3dce4", ["--u" as string]: "min(1cqw, calc(var(--screen-h) * 0.005))" }}
        >
          <img src={ASSETS.sky} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          <Petals />

          <motion.div
            className="absolute"
            style={{ left: u(-12), top: u(68), width: u(112), aspectRatio: "1100 / 618" }}
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.6, delay: 0.5, ease }}
          >
            <img src={ASSETS.hand} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
          </motion.div>

          <motion.div
            className="absolute"
            style={{
              top: u(-8),
              right: `min(calc(100cqw - ${u(130)}), 0px)`,
              width: u(90),
              aspectRatio: "788 / 890",
            }}
            initial={{ opacity: 0, x: "35%", y: "-35%" }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.5, delay: 0.9, ease }}
          >
            <img src={ASSETS.foot} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: u(62),
              top: u(78),
              width: u(54),
              height: u(54),
              background: "radial-gradient(closest-side, rgba(255,240,230,.9), rgba(255,220,225,0))",
            }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 0.6], scale: [0.4, 1, 1] }}
            transition={{ duration: 1.6, delay: 1.9, ease }}
          />

          <div className="absolute inset-x-[4%] text-center" style={{ top: u(132) }}>
            <div
              aria-hidden="true"
              className="absolute -inset-x-[6%] -inset-y-[18%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,248,250,.78),rgba(255,248,250,0))]"
            />
            <motion.p
              className="inv-label relative leading-snug font-bold"
              style={{ fontSize: u(4.8), color: "#741225", letterSpacing: "0.06em", ...shadow }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 2.1, ease }}
            >
              Written by destiny,
              <br />
              blessed by Mahadev
            </motion.p>
            <motion.p
              className="inv-script relative leading-[1.15]"
              style={{ fontSize: u(15), marginTop: u(2), color: "#9a1d45", ...shadow }}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.1, delay: 2.5, ease }}
            >
              Rudra <span style={{ fontSize: u(10) }}>&amp;</span> Gauri
            </motion.p>
          </div>
        </button>

        <div className="pointer-events-none absolute inset-x-0 bottom-[max(7%,20px)] z-20 flex justify-center px-4">
          <motion.button
            type="button"
            onClick={onOpen}
            className="pointer-events-auto flex items-center gap-2 rounded-full bg-[rgba(24,14,10,.74)] px-5 py-3 text-[clamp(14px,3.9cqw,17px)] font-semibold tracking-[0.01em] whitespace-nowrap text-white shadow-[0_6px_24px_rgba(0,0,0,.35)] ring-1 ring-white/25 backdrop-blur-md"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 3.2, ease }}
          >
            <Pointer className="size-[1.15em]" aria-hidden="true" />
            Tap anywhere to open
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
