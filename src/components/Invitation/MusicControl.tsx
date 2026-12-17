import { useEffect, useRef, useState } from "react";
import { ASSETS } from "../../data/invitation";

/** Round equalizer button in the screen's bottom-right corner; plays/pauses the invitation's song. */
export default function MusicControl({ active }: { active: boolean }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = new Audio(ASSETS.music);
    a.loop = true;
    a.preload = "auto";
    audio.current = a;
    return () => a.pause();
  }, []);

  useEffect(() => {
    // Autoplay is allowed because `active` flips right after the user's tap on the cover.
    if (active) audio.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [active]);

  if (!active) return null;
  const toggle = () => {
    const a = audio.current!;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => undefined);
    else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      aria-label={playing ? "Pause music" : "Play music"}
      onClick={toggle}
      className="pointer-events-auto absolute right-4 bottom-[calc(env(safe-area-inset-bottom)+16px)] grid size-11 place-items-center rounded-full border border-black/10 bg-white/80 shadow-lg backdrop-blur"
      style={{ color: "#36101c" }}
    >
      <span className="flex h-[18px] items-end gap-[3px]" aria-hidden="true">
        {[0.9, 0.5, 1, 0.7].map((d, i) => (
          <span
            key={i}
            className="h-full w-[3px] origin-bottom rounded-full bg-current"
            style={{
              transform: playing ? undefined : `scaleY(${[0.45, 0.8, 0.6, 0.35][i]})`,
              animation: playing ? `eq ${0.7 + d * 0.5}s ease-in-out ${i * 0.12}s infinite` : "none",
            }}
          />
        ))}
      </span>
    </button>
  );
}
