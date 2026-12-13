"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    number: "01",
    category: "AI Product",
    title: "CoSphere - Travel Companion Matching Platform",
    detail: "UX / Product Design & AI Workflow",
    image: "/images/portfolio/cosphere-cover.avif",
    href: "/projects/cosphere-travel",
  },
  {
    number: "02",
    category: "Fintech",
    title: "LINE Bank Accessibility",
    detail: "Inclusive finance / systems thinking",
    image: "/images/portfolio/line-bank-cover.png",
    href: "/projects/line-bank-accessibility",
  },
  {
    number: "03",
    category: "Fintech",
    title: "Cathay Wealth Platform",
    detail: "0 to 1 product strategy",
    image: "/images/portfolio/cathay-cover.png",
    href: "/projects/cathay-wealth-platform",
  },
  {
    number: "04",
    category: "E-commerce",
    title: "Alibaba Alixiaomi",
    detail: "AI service / conversational UX",
    image: "/images/portfolio/alibaba-cover.png",
    href: "/projects/alibaba-alixiaomi",
  },
  {
    number: "05",
    category: "EdTech",
    title: "EF Parents App",
    detail: "Communication / learning experience",
    image: "/images/portfolio/ef-parents-cover.png",
    href: "/projects/ef-parents",
  },
];

type EditorialProjectsSectionProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  layout?: "list" | "grid";
};

export default function EditorialProjectsSection({
  eyebrow = "Selected work",
  heading = "Different kinds of clarity.",
  description = "A selection of products, systems, and experiences shaped with people in mind.",
  layout = "list",
}: EditorialProjectsSectionProps) {
  return (
    <section id="work" className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-[1300px]">
        <div className={layout === "grid" ? "space-y-12" : "grid gap-8 md:grid-cols-[minmax(280px,0.8fr)_1.2fr] md:gap-16"}>
          <div className={layout === "grid" ? "flex flex-col gap-6 border-b border-[#d8d8d2] pb-8 md:flex-row md:items-end md:justify-between" : ""}>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#e86f59]">{eyebrow}</p>
              <h2 className="mt-4 max-w-md text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[#151515] md:text-5xl">
                {heading}
              </h2>
            </div>
            <p className={layout === "grid" ? "max-w-md text-sm leading-6 text-[#5c5c57] md:pb-1" : "mt-6 max-w-xs text-sm leading-6 text-[#5c5c57]"}>{description}</p>
          </div>

          {layout === "grid" ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <motion.a
                  href={project.href}
                  key={project.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className={`group relative overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#eee8d8] shadow-[0_8px_24px_rgba(32,27,24,0.05)] ${index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}`}
                >
                  <div className={`relative overflow-hidden ${index === 0 ? "aspect-[2.1/1]" : "aspect-[1.2/1]"}`}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes={index === 0 ? "(max-width: 640px) 100vw, 820px" : "(max-width: 640px) 100vw, 410px"}
                    />
                    <div className="absolute inset-0 bg-[#151515]/0 transition-colors duration-500 group-hover:bg-[#151515]/25" />
                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span className="rounded-full bg-[#fbfaf7]/90 px-3 py-1 text-[11px] font-bold text-[#151515] backdrop-blur-sm">
                        {project.number}
                      </span>
                      <span className="rounded-full bg-[#f5cb4e]/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#151515]">
                        {project.category}
                      </span>
                    </div>
                    <span className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-[#f5cb4e] text-xl text-[#151515] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      ↗
                    </span>
                  </div>
                  <div className="bg-[#fbfaf7] px-5 py-5">
                    <h3 className="text-base font-bold text-[#151515] md:text-lg">{project.title}</h3>
                    <p className="mt-1 text-xs text-[#777771]">{project.detail}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          ) : (
            <div className="border-t border-[#151515]">
              {projects.map((project, index) => (
                <motion.a
                  href={project.href}
                  key={project.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="group relative flex min-h-24 items-center gap-4 border-b border-[#d8d8d2] py-5 transition-colors hover:bg-[#f5cb4e]/25 md:gap-7"
                >
                  <span className="w-8 shrink-0 text-xs text-[#777771]">{project.number}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-bold text-[#151515] md:text-xl">{project.title}</span>
                    <span className="mt-1 block text-xs text-[#777771]">{project.detail}</span>
                  </span>
                  <span className="hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[#eee8d8] md:block">
                    <Image
                      src={project.image}
                      alt=""
                      width={96}
                      height={64}
                      className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                    />
                  </span>
                  <span className="text-sm font-bold text-[#e86f59] transition-transform group-hover:translate-x-1">+</span>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
