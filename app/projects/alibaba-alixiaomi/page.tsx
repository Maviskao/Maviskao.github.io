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
    heading: "Duration",
    blocks: [
      {
        type: "p",
        text: "12 months",
      },
    ],
  },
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
        text: "As part of this project, I worked as a User Researcher to improve the overall help-seeking experience, focusing on understanding customer needs and pain points. The project involved enhancing Alibaba’s AI Chatbot (AliMe), which helps automate support interactions, improve customer satisfaction, and reduce operational costs.",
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
        type: "ul",
        items: [
          {
            strong: "Help Centre Ineffectiveness",
            text: "Users struggled to find solutions through the help centre’s web interface, and FAQ content doesn’t address e-commerce issues.",
          },
          {
            strong: "Insufficient Support Staff",
            text: "A shortage of customer service representatives led to increased response times.",
          },
          {
            strong: "Unresolved Issues Despite Contact",
            text: "Even after contacting support, users often left issues unresolved, impacting satisfaction.",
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
              "Designed interaction flows for high-frequency purchase scenarios within the AI Chatbot.",
              "Validated concepts through user flow diagrams, focus groups, and cross-functional collaboration with product and engineering teams.",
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
    ],
  },
  {
    type: "section",
    heading: "Key Insights",
    blocks: [
      {
        type: "ul",
        items: [
          {
            strong: "User Adaptation",
            text: "Successfully integrating AI Chatbots requires understanding and respecting existing user habits to avoid disruption or abandonment.",
          },
          {
            strong: "Consistency",
            text: "Maintaining a consistent support journey across Help Center and AI Chatbot interactions is essential for user trust and satisfaction.",
          },
          {
            strong: "Efficiency Gains",
            text: "Automating repetitive tasks and streamlining common queries can significantly improve both user experience and operational efficiency.",
          },
        ],
      },
    ],
  },
  {
    type: "images",
    images: [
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
    heading: "Outcome / Impact",
    blocks: [
      {
        type: "p",
        text: "The project established a foundation for AI Chatbot integration into Alibaba’s customer service ecosystem.",
      },
      {
        type: "ul",
        items: [
          {
            strong: "Enhanced Efficiency",
            text: "Optimized AI Chatbot, CRM, and KBS integrations, reducing customer service call time by 40% (from 5 to 3 minutes).",
          },
          {
            strong: "Improved Customer Satisfaction",
            text: "Achieved a 14% increase in after-sales satisfaction scores within one quarter.",
          },
          {
            strong: "Extensive User Research",
            text: "Conducted 120 bi-weekly usability tests and interviews to refine AI Chatbot interactions, ensuring a seamless and user-friendly experience.",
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
      period="2014–2016"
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
