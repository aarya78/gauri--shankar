import { useCallback, useEffect, useRef } from "react";

/** Gold scratch-off foil drawn on a canvas; erases with the pointer and fades once ~half is cleared. */
export default function ScratchCard({ onReveal }: { onReveal: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  const paint = useCallback(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = c.clientWidth;
    const h = c.clientHeight;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    const g = c.getContext("2d")!;
    g.scale(dpr, dpr);
    const r = w * 0.04;
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#c9a24d");
    grad.addColorStop(0.25, "#f1dc8f");
    grad.addColorStop(0.5, "#c9a24d");
    grad.addColorStop(0.75, "#ecd085");
    grad.addColorStop(1, "#b88f3c");
    g.fillStyle = grad;
    g.beginPath();
    g.roundRect(0, 0, w, h, r);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.18)";
    for (let i = 0; i < 90; i++) {
      g.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
    g.strokeStyle = "rgba(110,75,20,.45)";
    g.setLineDash([4, 3]);
    g.lineWidth = 1;
    g.beginPath();
    g.roundRect(w * 0.013, w * 0.013, w - w * 0.026, h - w * 0.026, r * 0.8);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = "rgba(95,62,12,.78)";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `700 ${Math.max(9, w * 0.034)}px "Cormorant Garamond", serif`;
    g.fillText("✦ SCRATCH TO REVEAL THE DATE ✦", w / 2, h / 2);
  }, []);

  useEffect(() => {
    paint();
    const c = ref.current;
    if (!c) return;
    const ro = new ResizeObserver(() => !drawing.current && paint());
    ro.observe(c);
    return () => ro.disconnect();
  }, [paint]);

  const last = useRef<{ x: number; y: number } | null>(null);

  /** Erase a round-capped stroke from the previous pointer position so fast swipes leave no gaps. */
  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!;
    const rect = c.getBoundingClientRect();
    const g = c.getContext("2d")!;
    const dpr = c.width / rect.width;
    const x = (e.clientX - rect.left) * dpr;
    const y = (e.clientY - rect.top) * dpr;
    const from = last.current ?? { x, y };
    g.globalCompositeOperation = "destination-out";
    g.lineCap = "round";
    g.lineJoin = "round";
    g.lineWidth = rect.width * 0.11 * dpr;
    g.beginPath();
    g.moveTo(from.x, from.y);
    g.lineTo(x, y);
    g.stroke();
    g.beginPath();
    g.arc(x, y, rect.width * 0.055 * dpr, 0, Math.PI * 2);
    g.fill();
    g.globalCompositeOperation = "source-over";
    last.current = { x, y };
  };

  const check = () => {
    const c = ref.current!;
    const g = c.getContext("2d")!;
    const { data } = g.getImageData(0, 0, c.width, c.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 40) {
      total++;
      if (data[i] === 0) clear++;
    }
    if (clear / total > 0.4) onReveal();
  };

  return (
    <canvas
      ref={ref}
      aria-label="Scratch to reveal the wedding date"
      role="img"
      className="absolute inset-0 h-full w-full cursor-grab touch-none rounded-[inherit] active:cursor-grabbing"
      onPointerDown={(e) => {
        drawing.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* pointer already gone: keep scratching without capture */
        }
        scratch(e);
      }}
      onPointerMove={(e) => drawing.current && scratch(e)}
      onPointerUp={() => {
        drawing.current = false;
        last.current = null;
        check();
      }}
      onPointerCancel={() => {
        drawing.current = false;
        last.current = null;
      }}
    />
  );
}
