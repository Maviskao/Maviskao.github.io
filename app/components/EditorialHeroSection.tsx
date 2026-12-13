"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const highlights = [
  { label: "Experience", value: "10+ Years in UX & Product" },
  { label: "Domains", value: "Fintech · AI · E-commerce · EdTech" },
  { label: "Previously at", value: "Alibaba · Cathay · LINE Bank · EF" },
];

export default function EditorialHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,#e5c7ee_0%,#f2d89e_52%,#bce3e1_100%)] px-4 pb-16 pt-4 md:px-10 md:pb-24 md:pt-8">
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#f3a9c8]/35 blur-[90px]" />
      <div className="pointer-events-none absolute -right-20 bottom-16 h-72 w-72 rounded-full bg-[#f7e86c]/40 blur-[90px]" />

      <div className="relative mx-auto max-w-[1220px] rounded-[28px] bg-[#fbfaf7] px-6 pb-10 pt-24 shadow-[0_20px_60px_rgba(32,27,24,0.1)] md:rounded-[38px] md:px-14 md:pb-14 md:pt-32">
        <div className="mx-auto max-w-[1040px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex rounded-full bg-[#f5cb4e] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#151515]">
              UX &amp; Product Designer · 10+ Years
            </span>

            <h1 className="mt-7 max-w-4xl text-[clamp(2.5rem,5.2vw,4.35rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#151515]">
              I design digital products with care.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#5c5c57] md:text-[17.5px]">
              UX and product design for complex systems, thoughtful teams, and
              the people who use them every day.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="rounded-full bg-[#151515] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-transform hover:-translate-y-0.5"
              >
                Explore work
              </a>
              <Link
                href="/about"
                className="rounded-full border border-[#d8d8d2] bg-[#fbfaf7] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#151515] transition-colors hover:bg-[#f2eee7]"
              >
                About me
              </Link>
              <a
                href="#work"
                aria-label="Scroll to selected work"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#a9e3e7] text-lg text-[#151515] transition-transform hover:-translate-y-0.5"
              >
                ↓
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 grid gap-4 border-t border-[#e2e0d8] pt-8 sm:grid-cols-3"
          >
            {highlights.map((item) => (
              <div key={item.label}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e86f59]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#151515]">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
