import type { Metadata } from "next";
import EmploymentCaseStudy, { type StudyImage, type StudySegment } from "../../components/EmploymentCaseStudy";

export const metadata: Metadata = {
  title: "Cathay Financial Holdings: 0→1 Client Wealth Platform | Mavis Kao",
  description:
    "From concept to launch — delivering an intuitive, high-impact platform. Led UX/UI design and research for a client wealth management platform from scratch, starting with mutual funds.",
};

const segments: StudySegment[] = [
  {
    type: "section",
    heading: "Overview",
    blocks: [
      {
        type: "p",
        text: "To provide a seamless way for clients to reinvest assets maturing in other units of our group, I led the design and development of a new wealth management platform from scratch. The first phase focused on mutual funds as the initial investment product, laying the foundation for future wealth management features.",
      },
    ],
  },
  {
    type: "section",
    heading: "Challenge",
    blocks: [
      {
        type: "p",
        text: "With a portion of client assets reaching maturity in other group units, the challenge was to design a platform that enables clients to easily transfer and allocate these funds within our ecosystem. The solution needed to simplify investment decisions, provide clear asset allocation insights, and establish trust, while creating a fully functional platform from the ground up.",
      },
    ],
  },
  {
    type: "section",
    heading: "Project Brief",
    blocks: [
      {
        type: "ul",
        items: [
          {
            strong: "Retain maturing client assets:",
            text: "Provide a seamless, intuitive way to reinvest within our platform.",
          },
          {
            strong: "Build from scratch:",
            text: "Build a foundational wealth management platform, starting with mutual funds and expanding to broader investment products in future phases.",
          },
        ],
      },
    ],
  },
  {
    type: "section",
    heading: "Goal",
    blocks: [
      {
        type: "ol",
        items: [
          {
            title: "Understand Basic Information",
            points: ["Gather demographic and personal data about fund investors."],
          },
          {
            title: "Analyze Behavioral Preferences",
            points: ["Identify investment goals, habits, and patterns."],
          },
          {
            title: "Tailor Offerings",
            points: ["Use insights to customize products and services."],
          },
          {
            title: "Enhance Experience",
            points: ["Improve usability and engagement based on investor needs."],
          },
        ],
      },
      {
        type: "p",
        text: "While the long-term vision included services such as bonds, investment advice, tax planning, and risk management, the initial phase focused on building a robust mutual fund offering.",
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/cathay-wealth/image-2.webp",
        alt: "Annotated fund detail screens and a single-purchase flow, including a performance chart, an order confirmation, and a success state.",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    type: "section",
    heading: "Stage 1. Research Approach",
    blocks: [
      {
        type: "p",
        text: "Initiated the project with a comprehensive usability audit of the existing app, employing heuristic evaluation, user interviews, and performance analytics to identify friction points. This audit revealed significant areas for improvement, particularly in the app's navigation system, goal tracking features, and social engagement mechanisms.",
      },
    ],
  },
  {
    type: "section",
    heading: "1-1. Desktop Research – Investor Behavior",
    blocks: [
      {
        type: "p",
        text: "Conducted comprehensive desktop research using the \"Investment Behavior and Preferences Survey Report\" to understand investor demographics, preferences, and behaviors.",
      },
      {
        type: "ul",
        items: [
          {
            strong: "Gender:",
            text: "Near-equal ratio; slightly more female investors.",
          },
          {
            strong: "Region:",
            text: "Majority in northern Taiwan; lowest in eastern/island regions.",
          },
          {
            strong: "Age:",
            text: "Mostly 20–29 years old, with many having 10+ years of fund investment experience.",
          },
          {
            strong: "Education:",
            text: "Highest participation from graduate-level or higher education; lowest from high school graduates.",
          },
          {
            strong: "Occupation & Income:",
            text: "Financial and medical professionals had the highest participation; lowest among service workers.",
          },
          {
            strong: "Household Income:",
            text: "Most common range was NT$100,000–150,000/month.",
          },
          {
            strong: "Knowledge Source:",
            text: "Learned about funds from banks; primary ongoing information source was the internet.",
          },
          {
            strong: "Preferences:",
            text: "Favored funds recommended by financial specialists; common challenge was timing buy/sell decisions.",
          },
          {
            strong: "Investment Style:",
            text: "Preferred long-term, diversified strategies; typical monthly investment NT$5,000–10,000; total holdings NT$100,000–500,000.",
          },
          {
            strong: "Product Preference:",
            text: "Stock funds most popular, followed by fixed-income funds, with a majority being foreign funds.",
          },
        ],
      },
      {
        type: "p",
        text: "Overall insight: The platform should cater to varying risk preferences, ensure transparency, maintain clear communication channels, and provide guidance for investors who rely on professional advisors.",
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/cathay-wealth/image-3.webp",
        alt: "Orange fund app screens for search, filters, fund lists, and ranking, arranged on an orange background.",
        width: 1600,
        height: 900,
      },
      {
        src: "/images/portfolio/cathay-wealth/image-4.webp",
        alt: "Orange fund app flow from the home page and fund detail through a single purchase, confirmation, success, and a calendar for changing a systematic investment date.",
        width: 1600,
        height: 900,
      },
      {
        src: "/images/portfolio/cathay-wealth/image-5.webp",
        alt: "Diagram linking Understand Investor Behavior, Map the Investor Journey, and Competitor Analysis to a Wealth management Platform.",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    type: "section",
    heading: "1-2. Focus Group – Investor Journey Mapping",
    blocks: [
      {
        type: "p",
        text: "I conducted a focus group with wealth management colleagues and managers to co-create a detailed customer journey map and service blueprint, ensuring the platform's initial launch delivered a cohesive and intuitive user experience. To better understand how investors think and behave, I developed a set of guiding questions for user interviews:",
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/cathay-wealth/image-6.webp",
        alt: "Securities & Futures Institute page featuring a report titled Report on Fund Investor Behavior and Preferences, next to ESG report covers.",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    type: "section",
    heading: "1-3. Competitive Analysis – Feature Benchmarking",
    blocks: [
      {
        type: "p",
        text: "I analyzed two Chinese mutual fund platforms and one Taiwanese platform, comparing their structures and functionalities.",
      },
      {
        type: "p",
        text: "Outcome: Features were categorized into Basic, Advanced, and Unique groups, helping prioritize development in alignment with business goals.",
      },
    ],
  },
  {
    type: "section",
    heading: "Stage 2. Information Architecture",
    blocks: [
      {
        type: "p",
        text: "Based on research insights, the platform's core features included:",
      },
      {
        type: "ul",
        items: [
          {
            strong: "Fund Selection Tools:",
            text: "Rankings, filters, search, user behavior tracking.",
          },
          {
            strong: "Collection Tools:",
            text: "Favorites and watchlist management.",
          },
          {
            strong: "Marketing News:",
            text: "Market updates and investment insights.",
          },
          {
            strong: "Portfolio Reports:",
            text: "Performance summaries and analytics.",
          },
          {
            strong: "Investment Strategies:",
            text: "Dollar-cost averaging, lump-sum investment.",
          },
          {
            strong: "Notifications:",
            text: "Alerts and personalized updates.",
          },
        ],
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/cathay-wealth/image-7.webp",
        alt: "A scenario about starting wealth management, a whiteboard covered with sticky notes, and five questions about how people research and allocate investments.",
        width: 1600,
        height: 900,
      },
      {
        src: "/images/portfolio/cathay-wealth/image-8.webp",
        alt: "Investor journey map with stages for research, fund screens and strategies, and portfolio review, including actions, touch points, thoughts, and opportunities.",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    type: "section",
    heading: "Stage 3. Prototype Development",
    blocks: [
      {
        type: "p",
        text: "Developed a comprehensive information architecture that includes core features such as fund selection tools, portfolio reports, and personalized notifications. Created high-fidelity prototypes using Figma and conducted usability testing to gather feedback and iterate on designs.",
      },
      {
        type: "ul",
        items: [
          {
            strong: "Wireframe Development:",
            text: "Designed wireframes for each core feature, reviewed designs with the PM and stakeholders to align with business goals, and validated feature sets against competitor platforms.",
          },
          {
            strong: "UI Design & Development:",
            text: "Managed Scrum-based development cycles, delivered features in function-based batches to front-end developers, and ensured smooth collaboration between design, product, and engineering teams.",
          },
        ],
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/cathay-wealth/image-9.webp",
        alt: "Competitive analysis board comparing Fund Rich, Ant Fortune, and Lu Fax on platform architecture and fund details, with a research analysis flow underneath.",
        width: 1600,
        height: 900,
      },
      {
        src: "/images/portfolio/cathay-wealth/image-10.webp",
        alt: "Functional Importance Classification chart sorting fund features into Basic, Advanced, and Unique columns, marked with competitor logos.",
        width: 1600,
        height: 901,
      },
      {
        src: "/images/portfolio/cathay-wealth/image-11.webp",
        alt: "Main navigation mind map for a fund product, branching through Market, Fund Screener, Fund Info, Watch List, My, and Investment.",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    type: "section",
    heading: "Key Learnings",
    blocks: [
      {
        type: "ul",
        items: [
          {
            strong: "Creating Value:",
            text: "Competitive products require thorough market research and expert consultation.",
          },
          {
            strong: "Precision in Design:",
            text: "Logical, user-centered design improves usability and engagement.",
          },
          {
            strong: "Collaboration & Communication:",
            text: "Continuous cross-functional communication accelerates progress and aligns goals.",
          },
        ],
      },
    ],
  },
];

export default function CathayWealthPlatformPage() {
  return (
    <EmploymentCaseStudy
      title="Cathay Financial Holdings: 0→1 Client Wealth Platform"
      description="From concept to launch — delivering an intuitive, high-impact platform."
      category="Fintech"
      period="2018–2021"
      role="UX/UI Designer, UX Researcher"
      note="Work completed as an in-house employee. Shown with respect to confidentiality."
      hero={{
        src: "/images/portfolio/cathay-wealth/image-1.webp",
        alt: "Two phones showing an orange fund app: a home page with fund spotlight and trending funds, and an overview of account balance, fund holdings, and reference return rate.",
        width: 1400,
        height: 1400,
      }}
      segments={segments}
    />
  );
}
