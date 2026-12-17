import { useRef, useState } from "react";
import { ASSETS } from "../../../data/invitation";
import { Reveal, SectionHeading } from "../Ornaments";
import { useInvite } from "../InviteContext";

const ROTATIONS = [-3, 2.5, -1.5, 3];

export default function GallerySection() {
  const { openLightbox } = useInvite();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement;
    const step = first.offsetWidth + 16;
    setActive(Math.max(0, Math.min(ASSETS.moments.length - 1, Math.round(el.scrollLeft / step))));
  };

  return (
    <section className="relative px-0 py-[12cqw]">
      <Reveal className="px-[12cqw]">
        <SectionHeading label="Our moments" title="Before the big day" />
      </Reveal>
      <Reveal>
        <div
          ref={track}
          onScroll={onScroll}
          className="no-scrollbar mt-[8cqw] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[19cqw] pt-[3cqw] pb-[6cqw]"
        >
          {ASSETS.moments.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Open photo ${i + 1} of ${ASSETS.moments.length}`}
              onClick={() => openLightbox(i)}
              className="w-[62cqw] shrink-0 snap-center rounded-[1.5cqw] bg-white p-[2.4cqw] pb-[9cqw] text-left shadow-[0_3cqw_8cqw_-3cqw_rgba(40,20,10,.45)]"
              style={{ transform: `rotate(${ROTATIONS[i]}deg)` }}
            >
              <img src={src} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[0.6cqw] object-cover" />
            </button>
          ))}
        </div>
        <div className="flex justify-center gap-[1.5cqw]" aria-hidden="true">
          {ASSETS.moments.map((_, i) => (
            <span
              key={i}
              className={`h-[1.4cqw] rounded-full bg-current transition-all ${i === active ? "w-[5cqw] opacity-80" : "w-[1.4cqw] opacity-25"}`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
