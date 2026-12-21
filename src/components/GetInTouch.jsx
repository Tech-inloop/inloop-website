"use client";

import { motion } from "framer-motion";
import { RevealLines } from "@/components/home/SectionHead";
import LeadForm from "@/components/LeadForm";

const EASE = [0.16, 1, 0.3, 1];

/** The contact section of the home and contact pages. Other pages use CTA. */
export default function GetInTouch({ id = "contact" }) {
  return (
    <section id={id} className="bg-[#000000] py-[100px]">
      <div className="gs-wrap grid grid-cols-1 lg:grid-cols-[264px_1fr] gap-14 lg:gap-[11.5vw] 2xl:gap-[226px]">
        <div>
          <RevealLines lines={["Let's get in", "touch"]} className="gs-h2" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="mt-6 h-[2px] w-[200px] bg-[var(--brand)] origin-left"
          />
          <p className="mt-6 text-[16px] font-light leading-[1.6] text-white">
            Most engagements begin within a week of enquiry, and we would love to hear about your brand.
          </p>
        </div>

        <LeadForm className="lg:mr-[15px]" />
      </div>
    </section>
  );
}
