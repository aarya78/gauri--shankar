import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ASSETS } from "../../data/invitation";

export default function Lightbox({ index, onChange, onClose }: { index: number; onChange: (i: number) => void; onClose: () => void }) {
  const n = ASSETS.moments.length;
  const go = (d: number) => onChange((index + d + n) % n);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const arrow = "absolute top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur";
  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgb(10,8,8)]" onClick={onClose}>
      <img src={ASSETS.moments[index]} alt="" className="max-h-[78%] max-w-[84%] rounded-[2px] object-contain" onClick={(e) => e.stopPropagation()} />
      <button type="button" aria-label="Previous photo" className={`${arrow} left-2`} onClick={(e) => { e.stopPropagation(); go(-1); }}>
        <ChevronLeft className="size-4" />
      </button>
      <button type="button" aria-label="Next photo" className={`${arrow} right-2`} onClick={(e) => { e.stopPropagation(); go(1); }}>
        <ChevronRight className="size-4" />
      </button>
      <p className="absolute inset-x-0 bottom-[4%] text-center text-[10px] text-white/70">
        {index + 1} / {n} · tap outside to close
      </p>
    </div>
  );
}
