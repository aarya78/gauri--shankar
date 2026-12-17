import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { ASSETS, EVENTS, calendarUrl, mapsUrl, type EventInfo } from "../../../data/invitation";
import { Divider, SectionHeading, Reveal } from "../Ornaments";
import { useInvite } from "../InviteContext";

function EventCard({ e }: { e: EventInfo }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative mx-auto w-[78cqw] drop-shadow-[0_12px_20px_rgba(140,40,70,.14)]" style={{ aspectRatio: "774 / 1442" }}>
        <img src={ASSETS.card} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
        <div className="absolute inset-x-[15%] top-[25%] bottom-[15%] flex flex-col items-center justify-center text-center">
          <h3 className="inv-script text-[13cqw] leading-[1.05]" style={{ color: "#9a1d45" }}>
            {e.title}
          </h3>
          {e.tagline && (
            <p className="inv-serif mt-[1.5cqw] text-[3.9cqw] leading-snug font-semibold italic" style={{ color: "#55303b" }}>
              {e.tagline}
            </p>
          )}
          <Divider className="my-[4cqw]" />
          <p className="inv-label text-[3.6cqw] leading-snug font-bold" style={{ color: "#741225", letterSpacing: "0.08em" }}>
            {e.weekday}
          </p>
          <p className="mt-[1cqw] text-[10cqw] leading-none font-semibold" style={{ color: "#36101c", fontFamily: "var(--font-cormorant), serif" }}>
            {e.day}
          </p>
          <p className="inv-label mt-[1cqw] text-[3.4cqw] leading-snug font-bold" style={{ color: "#741225", letterSpacing: "0.08em" }}>
            {e.monthTime}
          </p>
          <p className="inv-serif mt-[5cqw] text-[4.8cqw] leading-tight font-bold" style={{ color: "#36101c" }}>
            {e.venue}
          </p>
          <p className="inv-serif mt-[1cqw] line-clamp-3 text-[3.6cqw] leading-snug font-medium" style={{ color: "#55303b", textWrap: "balance" }}>
            {e.address}
          </p>
          {e.dress && (
            <p className="inv-serif mt-[2.5cqw] text-[3.8cqw] font-semibold italic" style={{ color: "#9a1d45" }}>
              Dress: {e.dress}
            </p>
          )}
        </div>
      </div>
      <div className="mt-[3cqw] flex justify-center">
        <div className="mt-[5cqw] flex flex-wrap justify-center gap-[2.5cqw]">
          <a
            href={mapsUrl(e)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[1.5cqw] rounded-full px-[4.5cqw] py-[2.4cqw] text-[3.2cqw] font-semibold text-white transition active:scale-95 [background:var(--inv-accent)]"
          >
            <MapPin className="size-[1.1em]" strokeWidth={2} aria-hidden="true" /> Directions
          </a>
          <a
            href={calendarUrl(e)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[1.5cqw] rounded-full border border-current/30 px-[4.5cqw] py-[2.4cqw] text-[3.2cqw] transition active:scale-95"
          >
            <Calendar className="size-[1.1em]" strokeWidth={2} aria-hidden="true" /> Save date
          </a>
        </div>
      </div>
    </motion.li>
  );
}

export default function CelebrationSection() {
  return (
    <section className="relative px-[11cqw] py-[12cqw]">
      <Reveal>
        <SectionHeading label="Join us for" title="The celebrations" />
      </Reveal>
      <ol className="mt-[8cqw] space-y-[9cqw]">
        {EVENTS.map((e) => (
          <EventCard key={e.title} e={e} />
        ))}
      </ol>
    </section>
  );
}
