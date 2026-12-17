import { ASSETS } from "../../data/invitation";
import OpeningSection from "./sections/OpeningSection";
import FamiliesSection from "./sections/FamiliesSection";
import SaveTheDateSection from "./sections/SaveTheDateSection";
import CountdownSection from "./sections/CountdownSection";
import CelebrationSection from "./sections/CelebrationSection";
import GallerySection from "./sections/GallerySection";
import RSVPSection from "./sections/RSVPSection";
import ClosingSection from "./sections/ClosingSection";

export default function InvitationContent() {
  return (
    <main className="@container relative mx-auto w-full max-w-[480px] overflow-x-clip shadow-[0_0_80px_rgba(0,0,0,.25)]">
      {/* sticky sky behind everything */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "#f3dce4" }}>
        <div className="sticky top-0 w-full" style={{ height: "var(--screen-h)" }}>
          <img src={ASSETS.sky} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(80% 65% at 50% 45%, rgba(255,252,250,.74), rgba(255,252,250,.36) 85%)" }}
          />
        </div>
      </div>
      <div className="relative">
        <OpeningSection />
        <FamiliesSection />
        <SaveTheDateSection />
        <CountdownSection />
        <CelebrationSection />
        <GallerySection />
        <RSVPSection />
        <ClosingSection />
      </div>
    </main>
  );
}
