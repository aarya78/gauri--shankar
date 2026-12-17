import { motion } from "framer-motion";
import { TEXT_SHADOW } from "../../../data/invitation";
import { Divider } from "../Ornaments";
import { useInvite } from "../InviteContext";

const shadow = { textShadow: TEXT_SHADOW };

function Person({ name, relation }: { name: string; relation: string }) {
  return (
    <div>
      <p className="inv-script mt-[1.5cqw] text-[14cqw] leading-[1.05]" style={{ color: "#9a1d45", ...shadow }}>
        <span style={{ display: "inline-block" }}>{name}</span>
      </p>
      <p
        className="inv-serif mx-auto mt-[1cqw] max-w-[70cqw] text-[4.2cqw] leading-snug font-semibold italic"
        style={{ color: "#55303b", ...shadow }}
      >
        {relation}
      </p>
    </div>
  );
}

export default function FamiliesSection() {
  return (
    <>
      <section
        className="relative z-10 px-[11cqw] pb-[10cqw] pt-[20cqw] text-center"
        style={{ marginTop: "calc(var(--screen-h) * -0.55)" }}
      >
        <motion.div
          style={{ transformOrigin: "50% 30%" }}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[9cqw] leading-none" style={{ color: "#6c4a0c", fontFamily: "var(--font-deva)", ...shadow }}>
            ॐ
          </p>
          <p className="inv-label mt-[4cqw] text-[3cqw] leading-relaxed font-semibold" style={{ color: "#6c4a0c", ...shadow }}>
            The Mishra &amp; Pandey families
          </p>
          <p className="inv-serif mt-[2.5cqw] text-[5cqw] leading-snug font-semibold italic" style={{ color: "#36101c", ...shadow }}>
            request the honour of your presence at the wedding of their children, and your blessings as they begin their journey together.
          </p>
          <Divider className="my-[6cqw]" />
          <Person name="Rudra Mishra" relation="Son of Mrs. Kavita & Mr. Alok Mishra" />
          <p
            className="my-[3cqw] text-[9cqw] leading-none"
            style={{ color: "#6c4a0c", fontFamily: "var(--font-parisienne), cursive", ...shadow }}
          >
            with
          </p>
          <Person name="Gauri Pandey" relation="Daughter of Mrs. Rekha & Mr. Sanjay Pandey" />
        </motion.div>
      </section>
      <Divider />
    </>
  );
}
