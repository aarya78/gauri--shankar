import { useState } from "react";
import { Reveal, SectionHeading } from "../Ornaments";
import ScratchCard from "./ScratchCard";

export default function SaveTheDateSection() {
  const [revealed, setRevealed] = useState(false);
  const [gone, setGone] = useState(false);
  return (
    <section className="relative px-[10cqw] py-[12cqw]">
      <Reveal>
        <SectionHeading label="A little surprise" title="Save the date" />
      </Reveal>
      <Reveal>
        <div className="relative mt-[8cqw] overflow-visible rounded-[4cqw] border border-black/10 bg-white/80 backdrop-blur-sm">
          <div className="flex flex-col items-center px-[6cqw] py-[9cqw] text-center">
            <p className="inv-label text-[2.8cqw] opacity-70">Thursday</p>
            <p className="inv-serif mt-[2cqw] text-[18cqw] leading-none">18</p>
            <p className="inv-label mt-[2cqw] text-[3.4cqw]">February · 2027</p>
            <p className="inv-serif mt-[3cqw] text-[3.8cqw] italic opacity-80">Varanasi, Uttar Pradesh</p>
          </div>
          {!gone && (
            <div
              className="absolute inset-0 rounded-[inherit] transition-opacity duration-500"
              style={{ opacity: revealed ? 0 : 1, pointerEvents: revealed ? "none" : "auto" }}
              onTransitionEnd={() => revealed && setGone(true)}
            >
              <ScratchCard onReveal={() => setRevealed(true)} />
            </div>
          )}
        </div>
        {!revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="mx-auto mt-[4cqw] block text-[3.2cqw] font-medium underline underline-offset-4"
          >
            Tap here to reveal instead
          </button>
        )}
      </Reveal>
    </section>
  );
}
