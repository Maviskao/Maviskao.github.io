"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import ContactSection from "../../components/ContactSection";

const desktopResearchItems = [
  { label: "Gender:", text: "Near-equal ratio; slightly more female investors." },
  { label: "Region:", text: "Majority in northern Taiwan; lowest in eastern/island regions." },
  { label: "Age:", text: "Mostly 20–29 years old, with many having 10+ years of fund investment experience." },
  { label: "Household Income:", text: "NT$100,000–150,000/month most common." },
  { label: "Product Preference:", text: "Stock funds most popular, followed by fixed-income funds." },
];

const iaFeatures = [
  { label: "Fund Selection Tools:", text: "Rankings, filters, search." },
  { label: "Collection Tools:", text: "Favorites and watchlist." },
  { label: "Marketing News:", text: "Market updates and investment insights." },
  { label: "Portfolio Reports:", text: "Performance summaries and analytics." },
  { label: "Investment Strategies:", text: "Dollar-cost averaging, lump-sum investment." },
  { label: "Notifications:", text: "Alerts and personalized updates." },
];

const goals = [
  { num: "01.", title: "Understand Basic Information", desc: "Gather demographic and personal data about fund investors." },
  { num: "02.", title: "Analyze Behavioral Preferences", desc: "Identify investment goals, habits, and patterns." },
  { num: "03.", title: "Tailor Offerings", desc: "Use insights to customize products and services." },
  { num: "04.", title: "Enhance Experience", desc: "Improve usability and engagement based on investor needs." },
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

export default function CathayWealthContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const elements = root.querySelectorAll<HTMLElement>(".cw-reveal, .cw-reveal-image");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("cw-active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#fbfaf7] text-[#151515] font-sans antialiased min-h-screen">
      <style jsx>{`
        .cw-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .cw-reveal.cw-active {
          opacity: 1;
          transform: translateY(0);
        }
        .cw-reveal-image {
          opacity: 0;
          transform: scale(0.95);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .cw-reveal-image.cw-active {
          opacity: 1;
          transform: scale(1);
        }
        .cw-delay-1 {
          transition-delay: 0.15s;
        }
        .cw-delay-2 {
          transition-delay: 0.3s;
        }
        .cw-delay-3 {
          transition-delay: 0.45s;
        }
      `}</style>

      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[linear-gradient(120deg,#e5c7ee_0%,#f2d89e_52%,#bce3e1_100%)] px-4 pb-20 pt-4 md:px-12 md:pb-28 md:pt-8 cw-reveal cw-delay-1">
          <div className="pointer-events-none absolute -left-32 top-8 h-64 w-64 rounded-full bg-[#f3a9c8]/35 blur-[100px]" />
          <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-[#f7e86c]/40 blur-[100px]" />
          <div className="relative mx-auto max-w-[1300px] rounded-[30px] bg-[#fbfaf7] px-6 pb-10 pt-28 shadow-[0_24px_70px_rgba(32,27,24,0.12)] md:rounded-[42px] md:px-16 md:pb-14 md:pt-36">
            <div className="mx-auto max-w-[1060px]">
              <Link
                href="/projects"
                className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e86f59] hover:text-[#151515] transition-colors"
              >
                Back to selected work
              </Link>
              <p className="mt-8 max-w-2xl text-sm font-medium leading-6 text-[#e86f59]">
                Work completed as an in-house employee. Shown with respect to confidentiality.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-block rounded-full bg-[#f5cb4e] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#151515]">
                  Fintech
                </span>
                <span className="inline-block rounded-full bg-[#f2eee7] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#151515]">
                  2018–2021
                </span>
              </div>
              <div className="mt-10 grid items-end gap-12 md:grid-cols-[1fr_260px] md:gap-24">
                <div>
                  <h1 className="max-w-4xl text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[0.96] tracking-[-0.055em] text-[#151515] mb-4">
                    Cathay Financial Holdings: 0→1 Client Wealth Platform
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-[#656560] md:text-lg">
                    From concept to launch — delivering an intuitive, high-impact platform. Led UX/UI design and research for a client wealth management platform from scratch, starting with mutual funds.
                  </p>
                </div>
                <dl className="border-t border-[#d8d8d2] pt-5 text-xs text-[#656560] md:border-t-0 md:pt-0">
                  <div className="mb-4 md:mb-0">
                    <dt className="uppercase tracking-[0.12em] text-[#777771] mb-1">Role</dt>
                    <dd className="font-bold text-[#151515]">UX/UI Designer, UX Researcher</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-20 cw-reveal cw-delay-2">
                <div className="aspect-square overflow-hidden rounded-[26px] bg-[#fbfaf7] max-w-[420px] md:max-w-[520px] mx-auto md:mx-0 md:ml-auto">
                  <img
                    src="/images/portfolio/cathay-wealth/image-1.webp"
                    alt="Two phones showing an orange fund app"
                    className="w-full h-full object-cover cw-reveal-image"
                  />
                </div>
                <p className="mt-5 text-center text-[13px] leading-[1.6] text-[#656560]">
                  <span className="font-semibold text-[#151515]">Cover image:</span> Mobile interface showing fund app homepage and account overview.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 01: Overview */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">01 · Overview</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Overview
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  To provide a seamless way for clients to reinvest assets maturing in other units of our group, I led the design and development of a new wealth management platform from scratch. The first phase focused on mutual funds as the initial investment product, laying the foundation for future wealth management features.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Challenge */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-2">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">02 · Challenge</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Challenge
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  With a portion of client assets reaching maturity in other group units, the challenge was to design a platform that enables clients to easily transfer and allocate these funds within our ecosystem. The solution needed to simplify investment decisions, provide clear asset allocation insights, and establish trust, while creating a fully functional platform from the ground up.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Project Brief */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">03 · Project Brief</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Project Brief
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  Based on stakeholder alignment, the platform was structured around core modules to address both client and advisor needs:
                </p>
                <ul className="mt-6 space-y-5">
                  <li className="border-t border-[#d8d8d2] pt-5 flex gap-3">
                    <span className="font-bold text-[#151515]">Retain maturing client assets:</span>
                    <span className="text-[#656560]">Provide a seamless, intuitive way to reinvest within our platform.</span>
                  </li>
                  <li className="border-t border-[#d8d8d2] pt-5 flex gap-3">
                    <span className="font-bold text-[#151515]">Build from scratch:</span>
                    <span className="text-[#656560]">Build a foundational wealth management platform, starting with mutual funds.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Goal */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-2">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">04 · Goal</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Goal
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <ol className="mt-0 space-y-8">
                  {goals.map((goal) => (
                    <li key={goal.num}>
                      <p className="font-bold text-[#151515] flex items-start gap-3">
                        <span className="text-[#e86f59]">{goal.num}</span>
                        {goal.title}
                      </p>
                      <ul className="mt-3 space-y-1 pl-6 text-[#656560] list-disc">
                        <li>{goal.desc}</li>
                      </ul>
                    </li>
                  ))}
                </ol>
                <p className="mt-10 text-[#656560] leading-7">
                  While the long-term vision included services such as bonds, investment advice, tax planning, and risk management, the initial phase focused on building a robust mutual fund offering.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: Image image-2 */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid place-items-center">
              <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7] max-w-[600px] md:max-w-[720px]">
                <img
                  src="/images/portfolio/cathay-wealth/image-2.webp"
                  alt="Annotated fund detail screens"
                  className="w-full h-full object-cover cw-reveal-image cw-delay-2"
                />
              </div>
            </div>
            <p className="mt-6 text-center text-[13px] leading-[1.6] text-[#656560]">
              <span className="font-semibold text-[#151515]">Image caption:</span> Annotated fund detail screens and single-purchase flow, including performance chart, order confirmation, and success state.
            </p>
          </div>
        </section>

        {/* Section 06: Stage 1 Research Approach */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">05 · Stage 1</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Research Approach
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  Initiated the project with a comprehensive usability audit of the existing app, employing heuristic evaluation, user interviews, and performance analytics to identify friction points.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 07: 1-1 Desktop Research */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-2">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">06 · Desktop Research</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  1-1. Desktop Research – Investor Behavior
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  Conducted comprehensive desktop research using the “Investment Behavior and Preferences Survey Report” to understand investor demographics, preferences, and behaviors.
                </p>
                <ul className="mt-6 space-y-4">
                  {desktopResearchItems.map((item) => (
                    <li key={item.label} className="border-t border-[#d8d8d2] pt-4 flex gap-3">
                      <span className="font-bold text-[#151515]">{item.label}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 08: Images image-3, 4, 5 */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid place-items-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-3.webp"
                    alt="Orange fund app screens"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-1"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-4.webp"
                    alt="Orange fund app flow"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-2"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-5.webp"
                    alt="Research diagram"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-3"
                  />
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-[13px] leading-[1.6] text-[#656560]">
              <span className="font-semibold text-[#151515]">Image caption:</span> Orange fund app screens and purchase flow, linking investor behavior research with competitive analysis.
            </p>
          </div>
        </section>

        {/* Section 09: 1-2 Focus Group */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-2">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">07 · Focus Group</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  1-2. Focus Group – Investor Journey Mapping
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  I conducted a focus group with wealth management colleagues and managers to co-create a detailed customer journey map and service blueprint, ensuring the platform&apos;s initial launch delivered a cohesive and intuitive user experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 10: Image image-6 */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid place-items-center">
              <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7] max-w-[480px] md:max-w-[560px]">
                <img
                  src="/images/portfolio/cathay-wealth/image-6.webp"
                  alt="Securities & Futures Institute report"
                  className="w-full h-full object-cover cw-reveal-image"
                />
              </div>
            </div>
            <p className="mt-6 text-center text-[13px] leading-[1.6] text-[#656560]">
              <span className="font-semibold text-[#151515]">Image caption:</span> Securities &amp; Futures Institute page: Fund investor behavior and preferences report, alongside ESG report covers.
            </p>
          </div>
        </section>

        {/* Section 11: 1-3 Competitive Analysis */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-2">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">08 · Competitive Analysis</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  1-3. Competitive Analysis – Feature Benchmarking
                </h2>
              </div>
              <div className="text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  I analyzed two Chinese mutual fund platforms and one Taiwanese platform, comparing their structures and functionalities. Outcome: Features were categorized into Basic, Advanced, and Unique groups, helping prioritize development in alignment with business goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 12: Stage 2 Information Architecture */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div className="md:col-span-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">
                  09 · Information Architecture
                </p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Stage 2. Information Architecture
                </h2>
              </div>
              <div className="md:col-span-2 text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">Based on research insights, the platform&apos;s core features included:</p>
                <ul className="mt-6 space-y-4">
                  {iaFeatures.map((item) => (
                    <li key={item.label} className="border-t border-[#d8d8d2] pt-4 flex gap-3">
                      <span className="font-bold text-[#151515]">{item.label}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 13: Images image-7, 8 */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-2">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid place-items-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-7.webp"
                    alt="Starting wealth management scenario"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-1"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-8.webp"
                    alt="Investor journey map"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-2"
                  />
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-[13px] leading-[1.6] text-[#656560]">
              <span className="font-semibold text-[#151515]">Image caption:</span> Starting wealth management scenario and whiteboard notes, plus investor journey map (research, fund screens &amp; strategy, portfolio review).
            </p>
          </div>
        </section>

        {/* Section 14: Stage 3 Prototype Development */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div className="md:col-span-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">
                  10 · Prototype Development
                </p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Stage 3. Prototype Development
                </h2>
              </div>
              <div className="md:col-span-2 text-base leading-8 text-[#656560]">
                <p className="mt-0 first:mt-0 mb-6">
                  Developed a comprehensive information architecture that includes core features such as fund selection tools, portfolio reports, and personalized notifications. Created high-fidelity prototypes using Figma and conducted usability testing to gather feedback and iterate on designs.
                </p>
                <ul className="mt-6 space-y-4">
                  <li className="border-t border-[#d8d8d2] pt-4 flex gap-3">
                    <span className="font-bold text-[#151515]">Wireframe Development:</span>
                    <span>Designed wireframes for each core feature.</span>
                  </li>
                  <li className="border-t border-[#d8d8d2] pt-4 flex gap-3">
                    <span className="font-bold text-[#151515]">UI Design &amp; Development:</span>
                    <span>Managed Scrum-based development cycles.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 15: Images image-9, 10, 11 */}
        <section className="bg-[#fbfaf7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-2">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid place-items-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-9.webp"
                    alt="Competitive analysis board"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-1"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-10.webp"
                    alt="Feature importance classification"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-2"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-[26px] bg-[#fbfaf7]">
                  <img
                    src="/images/portfolio/cathay-wealth/image-11.webp"
                    alt="Navigation mind map"
                    className="w-full h-full object-cover cw-reveal-image cw-delay-3"
                  />
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-[13px] leading-[1.6] text-[#656560]">
              <span className="font-semibold text-[#151515]">Image caption:</span> Competitive analysis board, feature importance classification, and navigation mind map.
            </p>
          </div>
        </section>

        {/* Section 16: Key Learnings */}
        <section className="bg-[#f2eee7] px-6 py-24 md:px-16 md:py-40 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <div className="grid gap-12 md:grid-cols-[280px_1fr] md:gap-20">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e86f59] mb-3">11 · Key Learnings</p>
                <h2 className="mt-0 mb-8 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#151515]">
                  Key Learnings
                </h2>
              </div>
              <div className="grid gap-5 cw-reveal cw-delay-2">
                {keyLearnings.map((card) => (
                  <div key={card.title} className="bg-[#fbfaf7] p-6 rounded-[26px] border border-[#d8d8d2]">
                    <p className="font-bold text-[#151515] text-sm mb-2">{card.title}</p>
                    <p className="text-[#656560] text-sm leading-6">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Back to work */}
        <section className="bg-[#fbfaf7] px-6 pb-24 pt-12 md:px-16 cw-reveal cw-delay-1">
          <div className="mx-auto max-w-[1060px]">
            <Link
              href="/projects"
              className="inline-flex rounded-full bg-[#f5cb4e] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#151515] transition-transform hover:-translate-y-0.5"
            >
              Back to work
            </Link>
          </div>
        </section>

        <ContactSection />
      </main>
    </div>
  );
}
