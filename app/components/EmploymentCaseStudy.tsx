"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import ContactSection from "./ContactSection";

export type CaseStudyImage = {
  src: string;
  alt: string;
};

export type CaseStudySection = {
  heading: string;
  type: "text" | "images";
  body?: string;
  images?: CaseStudyImage[];
};

export type StudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ListItem = {
  strong?: string;
  text: string;
};

type OrderedItem = {
  title: string;
  points: string[];
};

type CardItem = {
  title: string;
  text: string;
};

type StatItem = {
  value: string;
  label: string;
  text?: string;
};

export type StudyBlock =
  | { type: "p"; text: string; strong?: boolean }
  | { type: "h3"; text: string }
  | { type: "ul"; items: ListItem[] }
  | { type: "ol"; items: OrderedItem[] }
  | { type: "cards"; items: CardItem[]; columns?: 2 | 3 }
  | { type: "stats"; items: StatItem[] }
  | { type: "callout"; label: string; text: string };

export type StudySegment =
  | { type: "images"; images: StudyImage[] }
  | { type: "section"; heading: string; blocks: StudyBlock[] };

type EmploymentCaseStudyProps =
  | {
      title: string;
      description: string;
      category: string;
      period: string;
      role: string;
      note: string;
      hero: StudyImage;
      segments: StudySegment[];
      duration?: never;
      sections?: never;
    }
  | {
      duration?: string;
      role?: string;
      heroImage?: CaseStudyImage;
      sections: CaseStudySection[];
      title?: never;
      description?: never;
      category?: never;
      period?: never;
      note?: never;
      hero?: never;
      segments?: never;
    };

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-text ${shown ? "reveal-active" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Blocks({ blocks, surface }: { blocks: StudyBlock[]; surface: string }) {
  return (
    <div className="text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
      {blocks.map((block, index) => {
        const gap = index === 0 ? "" : "mt-6";

        if (block.type === "h3") {
          return (
            <h3 key={index} className={`${index === 0 ? "" : "mt-8"} max-w-2xl text-lg font-bold tracking-[-0.01em] text-[#151515]`}>
              {block.text}
            </h3>
          );
        }

        if (block.type === "p") {
          return (
            <p
              key={index}
              className={`${gap} max-w-2xl ${block.strong ? "font-semibold text-[#151515]" : ""}`}
            >
              {block.text}
            </p>
          );
        }

        if (block.type === "ul") {
          return (
            <ul key={index} className={`${gap} max-w-2xl space-y-3`}>
              {block.items.map((item) => (
                <li
                  key={item.strong ? `${item.strong}${item.text}` : item.text}
                  className="border-t border-[#dfddd4] pt-3"
                >
                  {item.strong ? (
                    <span className="font-semibold text-[#151515]">{item.strong} </span>
                  ) : null}
                  {item.text}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "ol") {
          return (
            <ol key={index} className={`${gap} grid gap-3 sm:grid-cols-2`}>
              {block.items.map((item, itemIndex) => (
                <li
                  key={item.title}
                  className={`rounded-2xl border border-[#dfddd4] ${surface} p-5`}
                >
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#f5cb4e]/40 px-2 text-[11px] font-bold text-[#151515]">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 font-bold leading-snug text-[#151515] text-[15px]">{item.title}</p>
                  <ul className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-[#5c5c57]">
                    {item.points.map((point) => (
                      <li key={point} className="relative pl-3.5 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[#c9c6bb]">
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "cards") {
          const cols = block.columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
          return (
            <div key={index} className={`${gap} grid gap-3 ${cols}`}>
              {block.items.map((item) => (
                <div key={item.title} className={`rounded-2xl border border-[#dfddd4] ${surface} p-5`}>
                  <p className="font-bold leading-snug text-[#151515] text-[15px]">{item.title}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5c5c57]">{item.text}</p>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === "stats") {
          return (
            <div
              key={index}
              className={`${gap} grid gap-3 sm:grid-cols-2 ${
                block.items.length >= 4 ? "lg:grid-cols-4" : block.items.length === 3 ? "lg:grid-cols-3" : ""
              }`}
            >
              {block.items.map((item) => (
                <div key={item.label} className={`rounded-2xl border border-[#dfddd4] ${surface} p-5`}>
                  <p className="text-[1.75rem] font-extrabold leading-none tracking-tight text-[#e86f59]">{item.value}</p>
                  <p className="mt-2.5 font-bold leading-snug text-[#151515] text-[15px]">{item.label}</p>
                  {item.text ? (
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#5c5c57]">{item.text}</p>
                  ) : null}
                </div>
              ))}
            </div>
          );
        }

        return (
          <div
            key={index}
            className={`${gap} max-w-2xl rounded-xl border border-[#f5cb4e]/60 bg-[#f5cb4e]/15 px-4 py-3 text-[14px] leading-relaxed text-[#151515]`}
          >
            <span className="mr-2 inline-block rounded-full bg-[#f5cb4e] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
              {block.label}
            </span>
            {block.text}
          </div>
        );
      })}
    </div>
  );
}

function ImageGrid({ images, surface }: { images: StudyImage[]; surface: string }) {
  const count = images.length;
  const wrapper =
    count === 1 ? "mx-auto max-w-[860px]" : "grid grid-cols-1 gap-5 md:grid-cols-2";

  return (
    <div className={wrapper}>
      {images.map((image, i) => (
        <figure
          key={image.src}
          className={`m-0 overflow-hidden rounded-[20px] border border-black/[0.06] ${surface} shadow-[0_8px_24px_rgba(32,27,24,0.06)] ${
            count === 3 && i === 0 ? "md:col-span-2" : ""
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="block h-auto w-full"
            sizes="(max-width: 768px) 100vw, 1040px"
          />
        </figure>
      ))}
    </div>
  );
}

function SectionsCaseStudy({
  duration,
  role,
  heroImage,
  sections,
}: {
  duration?: string;
  role?: string;
  heroImage?: CaseStudyImage;
  sections: CaseStudySection[];
}) {
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sections.findIndex((_, i) => entry.target.id === `section-${i}`);
            if (index !== -1) {
              setRevealed((prev) => new Set([...prev, index]));
            }
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
    );

    sections.forEach((_, i) => {
      const el = document.getElementById(`section-${i}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="min-h-screen bg-[#fbfaf7] text-[#151515] font-sans antialiased">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[linear-gradient(120deg,#e5c7ee_0%,#f2d89e_52%,#bce3e1_100%)] px-4 pb-14 pt-4 md:px-10 md:pb-20 md:pt-8">
          <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#f3a9c8]/35 blur-[90px]" />
          <div className="pointer-events-none absolute -right-20 bottom-16 h-72 w-72 rounded-full bg-[#f7e86c]/40 blur-[90px]" />
          <div className="relative mx-auto max-w-[1220px] rounded-[28px] bg-[#fbfaf7] px-6 pb-10 pt-24 shadow-[0_20px_60px_rgba(32,27,24,0.1)] md:rounded-[38px] md:px-14 md:pb-14 md:pt-32">
            <div className="mx-auto max-w-[1040px]">
              <Link
                href="/projects"
                className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#e86f59] hover:text-[#151515] transition-colors"
              >
                ← Back to selected work
              </Link>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#f5cb4e] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#151515]">
                  Travel · AI Product
                </span>
                {duration && (
                  <span className="rounded-full bg-[#f2eee7] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#151515]">
                    {duration}
                  </span>
                )}
              </div>
              <div className={heroImage ? "mt-6 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]" : ""}>
                <div>
                  <h1 className="max-w-3xl text-3xl sm:text-4xl md:text-[3.1rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#151515]">
                    CoSphere Travel: Companion Matching Platform
                  </h1>
                  <p className="mt-4 max-w-2xl text-[15.5px] md:text-[17px] leading-[1.7] text-[#5c5c57]">
                    Combining UX research with AI-assisted research and rapid prototyping to help solo travelers find compatible travel companions.
                  </p>
                  {role && (
                    <dl className="mt-7 border-t border-[#e2e0d8] pt-4 text-sm">
                      <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#777771]">Role</dt>
                      <dd className="mt-1 font-semibold text-[#151515]">{role}</dd>
                    </dl>
                  )}
                </div>
                {heroImage && (
                  <div className="overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#f2eee7] shadow-[0_12px_32px_rgba(32,27,24,0.08)]">
                    <img
                      src={heroImage.src}
                      alt={heroImage.alt}
                      className="w-full h-auto block"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Sections */}
        {sections.map((section, index) => {
          const isVisible = revealed.has(index);
          const bg = index % 2 === 0 ? "bg-[#fbfaf7]" : "bg-[#f2eee7]";
          const imgBg = index % 2 === 0 ? "bg-[#f2eee7]" : "bg-[#fbfaf7]";
          const num = String(index + 1).padStart(2, "0");

          return (
            <section
              key={index}
              id={`section-${index}`}
              className={`${bg} px-6 py-14 md:px-14 md:py-20`}
            >
              <div
                className={`mx-auto max-w-[1040px] ${
                  isVisible ? "reveal-text reveal-active" : "reveal-text"
                }`}
              >
                <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
                  <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                    {num} · {section.heading}
                  </p>
                  <div className="max-w-2xl">
                    <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                      {section.heading}
                    </h2>
                    {section.type === "text" && section.body && (
                      <div
                        className="mt-4 space-y-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2.5 [&_li]:leading-[1.7] [&_strong]:font-semibold [&_strong]:text-[#151515] [&_table]:w-full [&_table]:border-collapse [&_table]:mt-4 [&_table]:text-sm [&_th]:text-left [&_th]:font-semibold [&_th]:text-[#151515] [&_th]:border-b [&_th]:border-[#d8d8d2] [&_th]:py-3 [&_th]:pr-4 [&_td]:py-3 [&_td]:pr-4 [&_td]:border-b [&_td]:border-[#e5e3dc] [&_td]:align-top"
                        dangerouslySetInnerHTML={{ __html: section.body }}
                      />
                    )}
                  </div>
                </div>

                {section.images && section.images.length > 0 && (
                  <div
                    className={`mt-10 grid gap-5 ${
                      section.images.length === 1 ? "mx-auto max-w-[820px]" : "grid-cols-1 md:grid-cols-2"
                    }`}
                  >
                    {section.images.map((image, i) => (
                      <figure
                        key={i}
                        className={`m-0 overflow-hidden rounded-[20px] border border-black/[0.06] ${imgBg} shadow-[0_8px_24px_rgba(32,27,24,0.06)] ${
                          isVisible ? "reveal-image reveal-active" : "reveal-image"
                        }`}
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto block"
                        />
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}

        <section className="bg-[#fbfaf7] px-6 py-12 md:px-14">
          <div className="mx-auto max-w-[1040px] border-t border-[#e2e0d8] pt-10">
            <Link
              href="/projects"
              className="inline-flex rounded-full bg-[#f5cb4e] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#151515] transition-transform hover:-translate-y-0.5"
            >
              ← Back to work
            </Link>
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}

export default function EmploymentCaseStudy(props: EmploymentCaseStudyProps) {
  if ("sections" in props && props.sections) {
    return (
      <SectionsCaseStudy
        duration={props.duration}
        role={props.role}
        heroImage={props.heroImage}
        sections={props.sections}
      />
    );
  }

  const { title, description, category, period, role, note, hero, segments } = props;

  // Attach each image group to the section right before it, so visuals live inside their chapter.
  type Group = { heading?: string; blocks: StudyBlock[]; images: StudyImage[] };
  const groups: Group[] = [];
  segments.forEach((segment) => {
    if (segment.type === "section") {
      groups.push({ heading: segment.heading, blocks: segment.blocks, images: [] });
    } else if (groups.length > 0) {
      groups[groups.length - 1].images.push(...segment.images);
    } else {
      groups.push({ blocks: [], images: [...segment.images] });
    }
  });

  return (
    <div className="min-h-screen bg-[#fbfaf7] text-[#151515] font-sans antialiased">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[linear-gradient(120deg,#e5c7ee_0%,#f2d89e_52%,#bce3e1_100%)] px-4 pb-14 pt-4 md:px-10 md:pb-20 md:pt-8">
          <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#f3a9c8]/35 blur-[90px]" />
          <div className="pointer-events-none absolute -right-20 bottom-16 h-72 w-72 rounded-full bg-[#f7e86c]/40 blur-[90px]" />
          <div className="relative mx-auto max-w-[1220px] rounded-[28px] bg-[#fbfaf7] px-6 pb-10 pt-24 shadow-[0_20px_60px_rgba(32,27,24,0.1)] md:rounded-[38px] md:px-14 md:pb-14 md:pt-32">
            <div className="mx-auto max-w-[1040px]">
              <Link
                href="/projects"
                className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#e86f59] hover:text-[#151515] transition-colors"
              >
                ← Back to selected work
              </Link>

              <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                <div>
                  <p className="text-[13px] font-medium leading-relaxed text-[#e86f59]">{note}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#f5cb4e] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#151515]">
                      {category}
                    </span>
                    <span className="rounded-full bg-[#f2eee7] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#151515]">
                      {period}
                    </span>
                  </div>
                  <h1 className="mt-6 text-3xl sm:text-4xl md:text-[3.1rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#151515]">
                    {title}
                  </h1>
                  <p className="mt-5 max-w-xl text-[15.5px] md:text-[17px] leading-[1.7] text-[#5c5c57]">
                    {description}
                  </p>
                  <dl className="mt-7 border-t border-[#e2e0d8] pt-4 text-sm">
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#777771]">Role</dt>
                    <dd className="mt-1 font-semibold text-[#151515]">{role}</dd>
                  </dl>
                </div>

                <div className="overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#f2eee7] shadow-[0_12px_32px_rgba(32,27,24,0.08)]">
                  <Image
                    src={hero.src}
                    alt={hero.alt}
                    width={hero.width}
                    height={hero.height}
                    priority
                    className="block h-auto w-full"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapters */}
        {groups.map((group, index) => {
          const isAlt = index % 2 === 1;
          const bg = isAlt ? "bg-[#f2eee7]" : "bg-[#fbfaf7]";
          const surface = isAlt ? "bg-[#fbfaf7]" : "bg-[#f2eee7]/55";
          const imgSurface = isAlt ? "bg-[#fbfaf7]" : "bg-[#f2eee7]";
          const number = String(index + 1).padStart(2, "0");

          return (
            <section key={index} className={`${bg} px-6 py-14 md:px-14 md:py-20`}>
              <Reveal className="mx-auto max-w-[1040px]">
                {group.heading ? (
                  <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
                    <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                      {number} · {group.heading}
                    </p>
                    <div className="min-w-0">
                      <h2 className="max-w-2xl text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                        {group.heading}
                      </h2>
                      <div className="mt-4">
                        <Blocks blocks={group.blocks} surface={surface} />
                      </div>
                    </div>
                  </div>
                ) : null}

                {group.images.length > 0 ? (
                  <div className={group.heading ? "mt-12" : ""}>
                    <ImageGrid images={group.images} surface={imgSurface} />
                  </div>
                ) : null}
              </Reveal>
            </section>
          );
        })}

        <section className="bg-[#fbfaf7] px-6 py-12 md:px-14">
          <div className="mx-auto max-w-[1040px] border-t border-[#e2e0d8] pt-10">
            <Link
              href="/projects"
              className="inline-flex rounded-full bg-[#f5cb4e] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#151515] transition-transform hover:-translate-y-0.5"
            >
              ← Back to work
            </Link>
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}
