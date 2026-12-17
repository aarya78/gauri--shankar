import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ASSETS, TEXT_SHADOW } from "../../../data/invitation";
import { Petals } from "../Ornaments";
import { useInvite } from "../InviteContext";

const shadow = { textShadow: TEXT_SHADOW };

/** Kailash hero: 2.1 screens tall, sticky screen that zooms into the mountains while you scroll. */
export default function OpeningSection() {
  const { open } = useInvite();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.496], [1, 1.8]);
  const textY = useTransform(scrollYProgress, [0, 0.1566], ["0%", "-40%"]);
  const opacity = useTransform(scrollYProgress, [0.346, 0.513], [1, 0]);

  const fade = (i: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: open ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    transition: { duration: 0.8, delay: 0.35 + i * 0.22, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section ref={ref} className="relative" style={{ height: "calc(var(--screen-h) * 2.1)" }}>
      <motion.div className="sticky top-0 w-full overflow-hidden" style={{ height: "var(--screen-h)", opacity }}>
        <motion.div className="absolute inset-0" style={{ transformOrigin: "50% 66%", scale }}>
          <img
            src={ASSETS.kailash}
            alt="Shiv and Parvati seated together on Kailash, for Rudra and Gauri"
            className="absolute inset-0 h-full w-full object-cover"
            decoding="async"
          />
        </motion.div>

        <Petals run={open} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[20%]"
          style={{
            background:
              "radial-gradient(60% 70% at 30% 100%, rgba(255,255,255,.8), transparent 70%), radial-gradient(60% 70% at 75% 100%, rgba(255,255,255,.7), transparent 70%)",
          }}
        />

        <motion.div className="absolute inset-x-[7%] top-[6%]" style={{ y: textY }}>
          <div className="relative flex flex-col items-center text-center">
            <div className="absolute -inset-x-[10%] -inset-y-[18%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,250,248,.9),rgba(255,250,248,0))]" />
            <motion.p
              className="relative text-[3.6cqw] leading-snug font-semibold"
              style={{ color: "#741225", fontFamily: "var(--font-deva)", ...shadow }}
              {...fade(0)}
            >
              ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
            </motion.p>
            <motion.p
              className="inv-serif relative mt-[1cqw] text-[4cqw] font-semibold italic"
              style={{ color: "#55303b", ...shadow }}
              {...fade(1)}
            >
              With the divine grace of Lord Ganesha
            </motion.p>
            <motion.p
              className="inv-label relative mt-[3cqw] text-[2.8cqw] leading-relaxed font-semibold"
              style={{ color: "#36101c", ...shadow }}
              {...fade(2)}
            >
              We cordially invite you to the wedding of
            </motion.p>
            <motion.h1
              className="inv-script relative mt-[1.5cqw] text-[14cqw] leading-[1.05]"
              style={{ color: "#9a1d45", ...shadow }}
              {...fade(3)}
            >
              Rudra<span className="mx-[2cqw] text-[9cqw]">&amp;</span>Gauri
            </motion.h1>
            <motion.p
              className="inv-label relative mt-[3cqw] text-[3.4cqw] font-bold"
              style={{ color: "#741225", letterSpacing: "0.1em", ...shadow }}
              {...fade(4)}
            >
              Thursday · 18 February 2027
            </motion.p>
            <motion.p
              className="inv-serif relative mt-[1.5cqw] text-[4.8cqw] font-semibold italic"
              style={{ color: "#36101c", ...shadow }}
              {...fade(5)}
            >
              Varanasi, Uttar Pradesh
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
