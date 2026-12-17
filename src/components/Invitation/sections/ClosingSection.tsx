import { ASSETS, TEXT_SHADOW } from "../../../data/invitation";
import { Divider, Reveal } from "../Ornaments";

const shadow = { textShadow: TEXT_SHADOW };

export default function ClosingSection() {
  return (
    <section className="relative overflow-hidden px-[11cqw] pt-[8cqw] pb-[16cqw] text-center">
      <Reveal>
        <div
          aria-hidden="true"
          className="relative mx-auto w-[70cqw] overflow-hidden border border-[#d9b97a]"
          style={{ aspectRatio: "100 / 142", borderRadius: "50% 50% 6px 6px / 30% 30% 6px 6px" }}
        >
          <img src={ASSETS.sky} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute" style={{ left: "-12%", top: "53.5%", width: "112%", aspectRatio: "1100 / 618" }}>
            <img src={ASSETS.hand} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
          </div>
          <div className="absolute top-0" style={{ left: "40%", width: "90%", aspectRatio: "788 / 890" }}>
            <img src={ASSETS.foot} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
          </div>
        </div>
        <Divider className="mt-[4cqw]" />
        <p className="inv-serif mt-[4cqw] text-[5.2cqw] leading-snug font-semibold italic" style={{ color: "#36101c", ...shadow }}>
          Har Har Mahadev. Your blessings will make our day complete.
        </p>
        <p className="inv-script mt-[3cqw] text-[14cqw] leading-[1.1]" style={{ color: "#9a1d45", ...shadow }}>
          Rudra &amp; Gauri
        </p>
        <p className="inv-label mt-[3cqw] text-[4.6cqw] font-bold tracking-[0.06em] !normal-case" style={{ color: "#741225", ...shadow }}>
          #RudraKiGauri
        </p>
        <a
          href="https://aavjoo.in/from-invite"
          target="_blank"
          rel="noreferrer"
          className="inv-label mt-[6cqw] inline-block text-[2.4cqw] font-semibold"
          style={{ color: "#55303b", ...shadow }}
        >
          Crafted with love by Aavjoo
        </a>
      </Reveal>
    </section>
  );
}
