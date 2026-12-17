import { useEffect, useState } from "react";
import { WEDDING_AT } from "../../../data/invitation";
import { Reveal, SectionHeading } from "../Ornaments";

const pad = (n: number) => String(n).padStart(2, "0");

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return ["--", "--", "--", "--"];
  const s = Math.max(0, Math.floor((WEDDING_AT.getTime() - now) / 1000));
  return [String(Math.floor(s / 86400)), pad(Math.floor((s % 86400) / 3600)), pad(Math.floor((s % 3600) / 60)), pad(s % 60)];
}

export default function CountdownSection() {
  const values = useCountdown();
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  return (
    <section className="relative px-[10cqw] py-[12cqw]">
      <Reveal>
        <SectionHeading label="Counting down" title="Until we say “I do”" />
        <div className="mt-8 grid grid-cols-4 gap-[2.5cqw]">
          {labels.map((l, i) => (
            <div
              key={l}
              className="flex aspect-[4/5] flex-col items-center justify-center rounded-[3cqw] border border-black/10 bg-white/80 backdrop-blur-sm"
            >
              <span className="inv-serif text-[9cqw] leading-none tabular-nums">{values[i]}</span>
              <span className="inv-label mt-[2cqw] text-[2.2cqw] opacity-70">{l}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[3.6cqw] font-medium">Thursday, 18 February 2027 · Varanasi, Uttar Pradesh</p>
      </Reveal>
    </section>
  );
}
