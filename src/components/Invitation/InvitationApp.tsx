import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { InviteContext } from "./InviteContext";
import InvitationContent from "./InvitationContent";
import CoverScreen from "./CoverScreen";
import MusicControl from "./MusicControl";
import Lightbox from "./Lightbox";

/** The invitation as a standalone page: cover, naturally scrolling content, fixed overlay controls. */
export default function InvitationApp() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  // Page is locked on the cover, then scrolls naturally.
  useEffect(() => {
    document.documentElement.style.overflowY = open ? "" : "hidden";
    return () => {
      document.documentElement.style.overflowY = "";
    };
  }, [open]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <InviteContext.Provider value={{ open, openLightbox: setLightbox }}>
      <div lang="en" className="invite-root min-h-dvh" style={{ ["--screen-h" as string]: "100dvh" }}>
        <InvitationContent />

        {/* fixed overlay column, same width as the invitation */}
        <div className="pointer-events-none fixed inset-0 z-30 flex justify-center">
          <div className="@container relative h-full w-full max-w-[480px]">
            {open && !scrolled && (
              <button
                type="button"
                onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })}
                className="pointer-events-auto absolute bottom-[calc(env(safe-area-inset-bottom)+18px)] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[rgba(24,14,10,.74)] px-5 py-3 text-[clamp(14px,3.9cqw,17px)] font-semibold tracking-[0.01em] whitespace-nowrap text-white shadow-[0_6px_24px_rgba(0,0,0,.35)] ring-1 ring-white/25 backdrop-blur-md"
              >
                Scroll to see more
                <ChevronDown className="size-[1.1em]" strokeWidth={2.4} aria-hidden="true" />
              </button>
            )}
            <MusicControl active={open} />
          </div>
        </div>

        <AnimatePresence>{!open && <CoverScreen onOpen={() => setOpen(true)} />}</AnimatePresence>
        {lightbox !== null && <Lightbox index={lightbox} onChange={setLightbox} onClose={() => setLightbox(null)} />}
      </div>
    </InviteContext.Provider>
  );
}
