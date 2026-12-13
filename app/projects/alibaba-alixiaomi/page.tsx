import type { Metadata } from "next";
import EmploymentCaseStudy, { type StudySegment } from "../../components/EmploymentCaseStudy";

export const metadata: Metadata = {
  title: "Alibaba's chatbot Alixiaomi - From Help Center to AI Chatbot | Mavis Kao",
  description:
    "Enhancing Taobao users’ self-service experience with intelligent, automated support.",
};

const segments: StudySegment[] = [
  {
    type: "section",
    heading: "Overview",
    blocks: [
      {
        type: "p",
        text: "The Help Center of Alibaba’s Taobao and Tmall serves as the primary self-service platform for millions of users seeking assistance with e-commerce services. It provides FAQs, step-by-step guides, and multiple contact options to help customers quickly resolve common issues without relying solely on hotline support.",
      },
      {
        type: "p",
        text: "As part of this project, I worked as a User Researcher to improve the overall help-seeking experience, focusing on understanding customer needs and pain points. The project involved enhancing Alibaba’s AI Chatbot, Alixiaomi, which helps automate support interactions, improve customer satisfaction, and reduce operational costs.",
      },
    ],
  },
  {
    type: "section",
    heading: "Challenges",
    blocks: [
      {
        type: "p",
        text: "The existing customer support system faced several limitations:",
      },
      {
        type: "cards",
        items: [
          {
            title: "Help Center ineffectiveness",
            text: "Users struggled to find solutions on the web interface, and FAQ content didn’t address e-commerce issues.",
          },
          {
            title: "Insufficient support staff",
            text: "A shortage of customer service representatives led to longer response times.",
          },
          {
            title: "Unresolved after contact",
            text: "Even after contacting support, users often left with issues unresolved.",
          },
        ],
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/alixiaomi/image-2.webp",
        alt: "Slide titled Issues, with three illustrations: Help Center Ineffectiveness, Insufficient Support Staff, and Unresolved Issues Despite Contact.",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    type: "section",
    heading: "Project Brief",
    blocks: [
      {
        type: "p",
        text: "My goal was to improve the e-commerce user experience by enabling faster problem-solving through the Help Center and a smooth transition to AI-powered customer service. I implemented a three-phase research plan to integrate the AI Chatbot, focusing on uncovering user pain points, optimizing interaction flows, and expanding AI service opportunities.",
      },
    ],
  },
  {
    type: "section",
    heading: "Research & Implementation Phases",
    blocks: [
      {
        type: "ol",
        items: [
          {
            title: "Phase 1 – Improve Customer Service Experience",
            points: [
              "Identified key pain points in Help Center usage and set objectives to enhance the user experience.",
              "Proposed improvements to FAQ content and overall support flow.",
              "Coordinated with the team to plan a smooth transition from Help Center self-service to AI Chatbot support.",
              "Methods included user interviews, journey mapping, monthly satisfaction analysis, usability testing, and card sorting.",
            ],
          },
          {
            title: "Phase 2 – Add High-Frequency Purchase Functions",
            points: [
              "Once after-sales support flows were stabilized, expanded the chatbot into high-frequency purchase scenarios (such as mobile top-ups) to increase daily engagement.",
              "Designed and validated interaction flows through user flow diagrams, focus groups, and cross-functional collaboration with product and engineering teams.",
            ],
          },
          {
            title: "Phase 3 – Expand AI Service Opportunities",
            points: [
              "Conducted user surveys and market analysis to identify AI Chatbot applications beyond e-commerce, including intelligent shopping guidance and services in transportation, entertainment, and lifestyle sectors.",
              "Performed competitor analysis to shape the expansion roadmap.",
            ],
          },
        ],
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/alixiaomi/image-3.webp",
        alt: "Customer Journey Map with a teal timeline of icons, a red emotion line, and rows of small symbols underneath.",
        width: 1600,
        height: 901,
      },
      {
        src: "/images/portfolio/alixiaomi/image-4.webp",
        alt: "Board titled User Satisfaction & Usability Testing, showing charts, a card-sorting photo, and Alibaba Group classification tables.",
        width: 1600,
        height: 901,
      },
      {
        src: "/images/portfolio/alixiaomi/image-5.webp",
        alt: "Slide titled User Flow & Service Optimization, with a process row above a phone top-up journey map.",
        width: 1600,
        height: 901,
      },
      {
        src: "/images/portfolio/alixiaomi/image-6.webp",
        alt: "Slide titled AI Service Expansion Research, with an adoption curve, pie charts, bar charts, and comparison tables.",
        width: 1600,
        height: 901,
      },
    ],
  },
  {
    type: "section",
    heading: "Key Insights",
    blocks: [
      {
        type: "cards",
        items: [
          {
            title: "User adaptation",
            text: "Integrating AI chatbots requires respecting existing user habits to avoid disruption or abandonment.",
          },
          {
            title: "Consistency",
            text: "A consistent journey across Help Center and chatbot interactions is essential for trust.",
          },
          {
            title: "Efficiency gains",
            text: "Automating repetitive queries improves both user experience and operational efficiency.",
          },
        ],
      },
    ],
  },
  {
    type: "section",
    heading: "Outcome / Impact",
    blocks: [
      {
        type: "p",
        text: "The project established a foundation for AI Chatbot integration into Alibaba’s customer service ecosystem.",
      },
      {
        type: "stats",
        items: [
          {
            value: "−40%",
            label: "Service call time",
            text: "From 5 to 3 minutes via optimized chatbot, CRM, and KBS integrations.",
          },
          {
            value: "+14%",
            label: "After-sales satisfaction",
            text: "Increase within one quarter.",
          },
          {
            value: "120",
            label: "Tests & interviews",
            text: "Bi-weekly usability sessions refining chatbot interactions.",
          },
        ],
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/alixiaomi/image-7.webp",
        alt: "Before and after of a help center: a list of service topics beside three phones showing an Ali Xiaomi chat, a voice button, and a Chinese New Year promotion card.",
        width: 1600,
        height: 901,
      },
    ],
  },
];

export default function AlibabaAlixiaomiPage() {
  return (
    <EmploymentCaseStudy
      title="Alibaba's chatbot Alixiaomi - From Help Center to AI Chatbot"
      description="Enhancing Taobao users’ self-service experience with intelligent, automated support."
      category="E-commerce"
      period="2014–2016 · 12 months"
      role="UX Researcher"
      note="Work completed as an in-house employee. Shown with respect to confidentiality."
      hero={{
        src: "/images/portfolio/alixiaomi/image-1.webp",
        alt: "Phone on a dark background titled AI Chatbot Ali Xiaomi, showing a chat with Ali Xiaomi Robot about flight tickets and a reply from an Ali Advisor.",
        width: 1400,
        height: 1400,
      }}
      segments={segments}
    />
  );
}
