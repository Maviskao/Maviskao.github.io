"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import ContactSection from "../../components/ContactSection";

const desktopResearchItems = [
  { label: "Gender", text: "Near-equal ratio; slightly more female investors." },
  { label: "Region", text: "Majority in northern Taiwan; lowest in eastern/island regions." },
  { label: "Age", text: "Mostly 20–29 years old, with many having 10+ years of fund investment experience." },
  { label: "Household Income", text: "NT$100,000–150,000/month most common." },
  { label: "Product Preference", text: "Stock funds most popular, followed by fixed-income funds." },
];

const iaFeatures = [
  { label: "Fund Selection Tools", text: "Rankings, filters, search." },
  { label: "Collection Tools", text: "Favorites and watchlist." },
  { label: "Marketing News", text: "Market updates and investment insights." },
  { label: "Portfolio Reports", text: "Performance summaries and analytics." },
  { label: "Investment Strategies", text: "Dollar-cost averaging, lump-sum investment." },
  { label: "Notifications", text: "Alerts and personalized updates." },
];

const goals = [
  { num: "01", title: "Basic Info", desc: "Demographics & investor profile" },
  { num: "02", title: "Behavior", desc: "Goals, habits & patterns" },
  { num: "03", title: "Tailoring", desc: "Customized products & services" },
  { num: "04", title: "Experience", desc: "Usability & engagement" },
];

const keyLearnings = [
  {
    title: "Creating Value",
    desc: "Competitive products require thorough market research and expert consultation.",
  },
  {
    title: "Precision in Design",
    desc: "Logical, user-centered design improves usability and engagement.",
  },
  {
    title: "Collaboration & Communication",
    desc: "Continuous cross-functional communication accelerates progress and aligns goals.",
  },
];

function CaseStudySection({
  number,
  title,
  bg = "bg-[#fbfaf7]",
  children,
}: {
  number: string;
  title: string;
  bg?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`${bg} px-6 py-14 md:px-14 md:py-20 cw-reveal`}>
      <div className="mx-auto max-w-[1040px]">
        <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
          <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
            {number}
          </p>
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
              {title}
            </h2>
            <div className="mt-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CathayWealthContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const elements = root.querySelectorAll<HTMLElement>(".cw-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("cw-active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#fbfaf7] text-[#151515] font-sans antialiased">
      <style jsx>{`
        .cw-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .cw-reveal.cw-active {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <Navbar />

      <main>
        {/* Hero Section */}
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

              <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                <div>
                  <p className="text-[13px] font-medium leading-relaxed text-[#e86f59]">
                    Work completed as an in-house employee. Shown with respect to confidentiality.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#f5cb4e] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#151515]">
                      Fintech
                    </span>
                    <span className="rounded-full bg-[#f2eee7] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#151515]">
                      2018–2021
                    </span>
                  </div>

                  <h1 className="mt-6 text-3xl sm:text-4xl md:text-[3.1rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#151515]">
                    Cathay Financial Holdings: 0→1 Client Wealth Platform
                  </h1>

                  <p className="mt-5 max-w-xl text-[15.5px] md:text-[17px] leading-[1.7] text-[#5c5c57]">
                    From concept to launch — delivering an intuitive, high-impact platform. Led UX/UI design and research for a client wealth management platform from scratch, starting with mutual funds.
                  </p>

                  <dl className="mt-7 border-t border-[#e2e0d8] pt-4 text-sm">
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#777771]">Role</dt>
                    <dd className="mt-1 font-semibold text-[#151515]">UX/UI Designer, UX Researcher</dd>
                  </dl>
                </div>

                <div>
                  <div className="aspect-square overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#f2eee7] shadow-[0_12px_32px_rgba(32,27,24,0.08)]">
                    <img
                      src="/images/portfolio/cathay-wealth/image-1.webp"
                      alt="Two phones showing an orange fund app"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-center text-[13px] leading-relaxed text-[#656560]">
                    <span className="font-semibold text-[#151515]">Cover image:</span> Mobile interface showing fund app homepage and account overview.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 · Overview */}
        <CaseStudySection number="01 · Overview" title="Overview">
          <p>
            To provide a seamless way for clients to reinvest assets maturing in other units of our group, I led the design and development of a new wealth management platform from scratch. The first phase focused on mutual funds as the initial investment product, laying the foundation for future wealth management features.
          </p>
        </CaseStudySection>

        {/* 02 · Challenge */}
        <CaseStudySection number="02 · Challenge" title="Challenge" bg="bg-[#f2eee7]">
          <p>
            With a portion of client assets reaching maturity in other group units, the challenge was to design a platform that enables clients to easily transfer and allocate these funds within our ecosystem. The solution needed to simplify investment decisions, provide clear asset allocation insights, and establish trust, while creating a fully functional platform from the ground up.
          </p>
        </CaseStudySection>

        {/* 03 · Project Brief */}
        <CaseStudySection number="03 · Project Brief" title="Project Brief">
          <p>
            Based on stakeholder alignment, the platform was structured around core modules to address both client and advisor needs:
          </p>
          <ul className="mt-5 space-y-3.5">
            <li className="border-t border-[#dfddd4] pt-3.5">
              <span className="font-semibold text-[#151515]">Retain maturing client assets: </span>
              <span>Provide a seamless, intuitive way to reinvest within our platform.</span>
            </li>
            <li className="border-t border-[#dfddd4] pt-3.5">
              <span className="font-semibold text-[#151515]">Build from scratch: </span>
              <span>Build a foundational wealth management platform, starting with mutual funds.</span>
            </li>
          </ul>
        </CaseStudySection>

        {/* 04 · Goal */}
        <section className="bg-[#f2eee7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                04 · Goal
              </p>
              <div className="max-w-3xl">
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Goal
                </h2>
                <div className="mt-5">
                  <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {goals.map((goal, idx) => (
                      <li
                        key={goal.num}
                        className="relative rounded-2xl border border-[#dfddd4] bg-[#fbfaf7] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#f5cb4e]/40 px-2 text-[11px] font-bold text-[#151515]">
                            {goal.num}
                          </span>
                          {idx < goals.length - 1 && (
                            <span className="hidden lg:inline text-xs text-[#b5b3aa]" aria-hidden="true">
                              →
                            </span>
                          )}
                        </div>
                        <p className="mt-3 font-bold text-[#151515] text-[15px]">{goal.title}</p>
                        <p className="mt-1 text-[13px] leading-snug text-[#656560]">{goal.desc}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 rounded-xl border border-[#dfddd4] bg-[#fbfaf7]/70 px-4 py-3 text-[13.5px] leading-relaxed text-[#5c5c57]">
                    <span className="font-semibold text-[#151515]">Phase 1 Scope: </span>
                    Mutual funds first — building the foundation before expanding to bonds, investment advice, tax planning, and risk management.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 · Stage 1: Research Approach + image-5 */}
        <section className="bg-[#fbfaf7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                05 · Stage 1
              </p>
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Research Approach
                </h2>
                <div className="mt-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
                  <p>
                    Initiated the 0→1 product definition with a three-part research framework—combining investor behavior desktop research, internal focus groups, and competitive benchmarking—to uncover core user needs before shaping the platform.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 mx-auto max-w-[740px]">
              <div className="aspect-[16/9] overflow-hidden rounded-[20px] border border-black/[0.06] bg-[#f2eee7] shadow-[0_10px_28px_rgba(32,27,24,0.06)]">
                <img
                  src="/images/portfolio/cathay-wealth/image-5.webp"
                  alt="Research framework linking investor behavior, journey mapping, and competitor analysis"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3.5 text-center text-[13px] leading-relaxed text-[#656560]">
                <span className="font-semibold text-[#151515]">Image caption:</span> Three-pillar research framework connecting investor behavior, journey mapping, and competitive analysis.
              </p>
            </div>
          </div>
        </section>

        {/* 06 · 1-1 Desktop Research + image-6 */}
        <section className="bg-[#f2eee7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                06 · Desktop Research
              </p>
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Desktop Research – Investor Behavior
                </h2>
                <div className="mt-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
                  <p>
                    Conducted comprehensive desktop research using the “Investment Behavior and Preferences Survey Report” to understand investor demographics, preferences, and behaviors.
                  </p>
                  <ul className="mt-5 space-y-3">
                    {desktopResearchItems.map((item) => (
                      <li key={item.label} className="border-t border-[#dfddd4] pt-3">
                        <span className="font-semibold text-[#151515]">{item.label}: </span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 mx-auto max-w-[680px]">
              <div className="aspect-[16/9] overflow-hidden rounded-[20px] border border-black/[0.06] bg-[#fbfaf7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                <img
                  src="/images/portfolio/cathay-wealth/image-6.webp"
                  alt="Securities & Futures Institute report on fund investor behavior and preferences"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3.5 text-center text-[13px] leading-relaxed text-[#656560]">
                <span className="font-semibold text-[#151515]">Image caption:</span> Securities &amp; Futures Institute report on fund investor behavior and preferences.
              </p>
            </div>
          </div>
        </section>

        {/* 07 · 1-2 Focus Group + image-7, 8 */}
        <section className="bg-[#fbfaf7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                07 · Focus Group
              </p>
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Focus Group – Investor Journey Mapping
                </h2>
                <div className="mt-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
                  <p>
                    I conducted a focus group with wealth management colleagues and managers to co-create a detailed customer journey map and service blueprint, ensuring the platform&apos;s initial launch delivered a cohesive and intuitive user experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="aspect-[16/9] overflow-hidden rounded-[18px] border border-black/[0.06] bg-[#f2eee7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-7.webp"
                    alt="Starting wealth management scenario and whiteboard sticky notes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[18px] border border-black/[0.06] bg-[#f2eee7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-8.webp"
                    alt="Investor journey map"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-3.5 text-center text-[13px] leading-relaxed text-[#656560]">
                <span className="font-semibold text-[#151515]">Image caption:</span> Focus group whiteboard notes and investor journey map across research, fund selection, and portfolio review.
              </p>
            </div>
          </div>
        </section>

        {/* 08 · 1-3 Competitive Analysis + image-9, 10 */}
        <section className="bg-[#f2eee7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                08 · Competitive Analysis
              </p>
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Competitive Analysis – Feature Benchmarking
                </h2>
                <div className="mt-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
                  <p>
                    I analyzed two Chinese mutual fund platforms and one Taiwanese platform, comparing their structures and functionalities. Outcome: Features were categorized into Basic, Advanced, and Unique groups, helping prioritize development in alignment with business goals.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="aspect-[16/9] overflow-hidden rounded-[18px] border border-black/[0.06] bg-[#fbfaf7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-9.webp"
                    alt="Competitive analysis board comparing Fund Rich, Ant Fortune, and Lu Fax"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[18px] border border-black/[0.06] bg-[#fbfaf7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-10.webp"
                    alt="Feature importance classification into Basic, Advanced, and Unique"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-3.5 text-center text-[13px] leading-relaxed text-[#656560]">
                <span className="font-semibold text-[#151515]">Image caption:</span> Competitive analysis board (Fund Rich, Ant Fortune, Lu Fax) and Basic / Advanced / Unique feature prioritization.
              </p>
            </div>
          </div>
        </section>

        {/* 09 · Stage 2 Information Architecture + image-11 */}
        <section className="bg-[#fbfaf7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                09 · Information Architecture
              </p>
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Stage 2. Information Architecture
                </h2>
                <div className="mt-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
                  <p>Based on research insights, the platform&apos;s core features included:</p>
                  <ul className="mt-5 space-y-3">
                    {iaFeatures.map((item) => (
                      <li key={item.label} className="border-t border-[#dfddd4] pt-3">
                        <span className="font-semibold text-[#151515]">{item.label}: </span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12 mx-auto max-w-[760px]">
              <div className="aspect-[16/9] overflow-hidden rounded-[20px] border border-black/[0.06] bg-[#f2eee7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                <img
                  src="/images/portfolio/cathay-wealth/image-11.webp"
                  alt="Main navigation mind map for the wealth platform"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3.5 text-center text-[13px] leading-relaxed text-[#656560]">
                <span className="font-semibold text-[#151515]">Image caption:</span> Main navigation mind map branching across Market, Fund Screener, Fund Info, Watch List, My, and Investment.
              </p>
            </div>
          </div>
        </section>

        {/* 10 · Stage 3 Prototype Development + image-2, 3, 4 */}
        <section className="bg-[#f2eee7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                10 · Prototype Development
              </p>
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Stage 3. Prototype Development
                </h2>
                <div className="mt-4 text-[15.5px] md:text-base leading-[1.75] text-[#5c5c57]">
                  <p>
                    Translated the information architecture into wireframes and high-fidelity Figma prototypes, then ran usability testing to iterate before delivering function-based batches in Scrum sprints.
                  </p>
                  <ul className="mt-5 space-y-3">
                    <li className="border-t border-[#dfddd4] pt-3">
                      <span className="font-semibold text-[#151515]">Wireframe Development: </span>
                      <span>Designed wireframes for each core feature.</span>
                    </li>
                    <li className="border-t border-[#dfddd4] pt-3">
                      <span className="font-semibold text-[#151515]">UI Design &amp; Development: </span>
                      <span>Managed Scrum-based development cycles.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="aspect-[16/9] overflow-hidden rounded-[18px] border border-black/[0.06] bg-[#fbfaf7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-2.webp"
                    alt="Annotated fund detail screens and single-purchase flow"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[18px] border border-black/[0.06] bg-[#fbfaf7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-3.webp"
                    alt="Orange fund app search, filters, and ranking screens"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[18px] border border-black/[0.06] bg-[#fbfaf7] shadow-[0_8px_24px_rgba(32,27,24,0.06)]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-4.webp"
                    alt="Single purchase, order confirmation, and systematic investment calendar flow"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-3.5 text-center text-[13px] leading-relaxed text-[#656560]">
                <span className="font-semibold text-[#151515]">Image caption:</span> Final UI screens and interactive flows — fund details, search &amp; ranking, single-purchase confirmation, and systematic investment calendar.
              </p>
            </div>
          </div>
        </section>

        {/* 11 · Outcome */}
        <CaseStudySection number="11 · Outcome" title="Outcome">
          <p>
            Successfully launched internally as a phased rollout, prioritizing a select group of wealth management clients first. This controlled release allowed the team to validate core mutual fund journeys and gather real-world feedback before scaling more broadly.
          </p>
        </CaseStudySection>

        {/* 12 · Key Learnings */}
        <section className="bg-[#f2eee7] px-6 py-14 md:px-14 md:py-20 cw-reveal">
          <div className="mx-auto max-w-[1040px]">
            <div className="grid gap-3 md:grid-cols-[190px_1fr] md:gap-12">
              <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#e86f59] md:sticky md:top-28 md:self-start">
                12 · Key Learnings
              </p>
              <div>
                <h2 className="text-2xl md:text-[1.85rem] font-bold leading-[1.2] tracking-[-0.025em] text-[#151515]">
                  Key Learnings
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {keyLearnings.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-[#dfddd4] bg-[#fbfaf7] p-5"
                    >
                      <p className="font-bold text-[#151515] text-[15px] mb-2">{card.title}</p>
                      <p className="text-[#5c5c57] text-sm leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-[#d8d8d2] pt-10">
              <Link
                href="/projects"
                className="inline-flex rounded-full bg-[#f5cb4e] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#151515] transition-transform hover:-translate-y-0.5"
              >
                ← Back to work
              </Link>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}
