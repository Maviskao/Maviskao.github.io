import type { Metadata } from "next";
import EmploymentCaseStudy, { type StudySegment } from "../../components/EmploymentCaseStudy";

export const metadata: Metadata = {
  title: "EF Parents App: Unified Communication & Learning | Mavis Kao",
  description:
    "Connecting parents and Progress Advisors through messaging, learning, and activity tracking. Led UX research and UI/UX design for EF Parents App V2, a dual-sided ecosystem for parents and Progress Advisors.",
};

const segments: StudySegment[] = [
  {
    type: "section",
    heading: "Overview",
    blocks: [
      {
        type: "p",
        text: "EF Parents (EFP) is a platform designed to help parents monitor their children’s English learning progress. The initial version allowed parents to track homework and view multimedia from classes (photos and videos), but lacked a communication channel between parents and Progress Advisors (PAs). Most PAs communicated via WeChat, creating a risk of client attrition if a PA left, as parents might be redirected to competitors.",
      },
      {
        type: "p",
        text: "The project aimed to upgrade the app (V2) by enhancing existing functionalities and adding new features to centralize communication, improve learning engagement, and strengthen parent–PA relationships. The key goals were to increase in-app communication, provide parents with greater transparency into their children’s learning journey, and reduce reliance on external platforms like WeChat.",
      },
    ],
  },
  {
    type: "section",
    heading: "Challenge",
    blocks: [
      {
        type: "cards",
        items: [
          {
            title: "Fragmented communication",
            text: "Parents and PAs relied on WeChat, risking client retention when PAs changed jobs.",
          },
          {
            title: "Limited functionality",
            text: "V1 only supported homework tracking and multimedia viewing.",
          },
          {
            title: "Low transparency",
            text: "Parents had limited insight into course progress and activity participation.",
          },
        ],
      },
    ],
  },
  {
    type: "section",
    heading: "Project Brief",
    blocks: [
      {
        type: "p",
        text: "Upgrade EF Parents to V2 to serve both parents and Progress Advisors by enhancing existing features and introducing new ones:",
      },
      {
        type: "cards",
        items: [
          { title: "In-app messaging", text: "Replace WeChat to centralize parent–PA interactions." },
          { title: "Homework & progress", text: "Courses, homework, tests, and grading with real-time progress for parents." },
          { title: "Activities & news", text: "Self-register for school activities and get the latest EF updates." },
          { title: "Multimedia", text: "Organize and share class photos and videos." },
          { title: "Profile & finance", text: "Update personal info, get notifications, and view transactions." },
          { title: "PA workspace", text: "A secure hub to manage conversations, grade assignments, and coordinate activities." },
        ],
      },
      {
        type: "callout",
        label: "Why both sides",
        text: "V1 only served parents while PAs relied on internal systems and WeChat — creating fragmented workflows and retention risk.",
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/ef-parents/image-2.webp",
        alt: "Role-based pain points table comparing V1 and V2 for parents and Progress Advisors.",
        width: 1600,
        height: 1080,
      },
      {
        src: "/images/portfolio/ef-parents/image-3.webp",
        alt: "Feature Diagram showing five core modules — Messaging, Study, Scheduling, Media, and Profile — structured around stakeholder alignment.",
        width: 1600,
        height: 1080,
      },
    ],
  },
  {
    type: "section",
    heading: "Discovery & Alignment",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "3", label: "Markets", text: "China, Russia, and Jakarta." },
          { value: "2", label: "User roles", text: "Parents and PAs tested together." },
          { value: "5", label: "Core modules", text: "Messaging, study, scheduling, media, profile." },
        ],
      },
      {
        type: "cards",
        items: [
          { title: "Secondary research", text: "Reviewed EF’s past reports to understand parent and PA behaviors and pain points." },
          { title: "Stakeholder alignment", text: "Aligned with PMs on business goals, priorities, and feature scope." },
          { title: "Multi-market interviews", text: "In-person sessions with parents and PAs simultaneously across China, Russia, and Jakarta." },
        ],
      },
    ],
  },
  {
    type: "section",
    heading: "Design Process Steps",
    blocks: [
      {
        type: "ol",
        items: [
          {
            title: "Wireframing",
            points: [
              "Low-fidelity wireframes turned requirements into clear flows and layouts.",
              "Aligned stakeholders on the five core modules before high-fidelity work.",
            ],
          },
          {
            title: "Prototyping",
            points: [
              "Interactive Axure prototypes for both parent and PA sides, using dynamic variables.",
              "E.g. booking events for two children updated counters in real time, like a shopping cart.",
              "Usability scripts written around the five core modules.",
            ],
          },
          {
            title: "Usability Testing (Parents & PAs)",
            points: [
              "Iteratively tested early prototypes with both parents and PAs together across three markets.",
              "Observed cross-role handoffs to refine communication flows, activity booking, and content hierarchy.",
            ],
          },
          {
            title: "UI Design",
            points: [
              "High-fidelity interfaces aligned with EF’s brand guidelines.",
              "Focused on clarity, accessibility, trust, and visibility into course progress.",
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
        src: "/images/portfolio/ef-parents/image-4.webp",
        alt: "Design Process Steps showing four stages: Research, Define & Ideate, Test & Refine, and Deliver.",
        width: 1600,
        height: 1080,
      },
      {
        src: "/images/portfolio/ef-parents/image-5.webp",
        alt: "Hand-drawn wireframe sketches beside task flows for a parent schedule homepage and booking an event.",
        width: 1600,
        height: 1080,
      },
    ],
  },
  {
    type: "section",
    heading: "Outcome",
    blocks: [
      {
        type: "p",
        text: "The upgraded EF Parents V2 design launched and unified communication and learning flows for both parents and Progress Advisors. Following a leadership transition, the team strategically pivoted the ongoing rollout to a WeChat Mini Program to reduce engineering investment while keeping parent–PA communication accessible.",
      },
      {
        type: "cards",
        columns: 2,
        items: [
          { title: "Validated V2 launch", text: "Shipped the upgraded learning, homework, media, and booking experience." },
          { title: "Cost-effective pivot", text: "Transitioned to a WeChat Mini Program after a leadership change to lower development cost." },
          { title: "Dual-role alignment", text: "Established shared workflows between parents and PAs across three markets." },
          { title: "Usability validation", text: "Positive feedback from joint parent–PA testing improved overall digital experience." },
        ],
      },
      {
        type: "callout",
        label: "Confidentiality Note",
        text: "Final UI screens below show the Parent-facing experience; internal Progress Advisor (PA) workspace screens are omitted due to company confidentiality.",
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/ef-parents/image-8.webp",
        alt: "Study screens for High Flyers lessons, homework, unit reports, and attendance statistics.",
        width: 1600,
        height: 1080,
      },
      {
        src: "/images/portfolio/ef-parents/image-6.webp",
        alt: "Media screens of a parent app, showing photo albums, a video player, and class photos of children.",
        width: 1600,
        height: 1080,
      },
      {
        src: "/images/portfolio/ef-parents/image-7.webp",
        alt: "Scheduling screens listing events such as Sing & Dance, Course Orientation, and DIY Waffles, with attending states and a Book an event button.",
        width: 1600,
        height: 1080,
      },
    ],
  },
];

export default function EfParentsPage() {
  return (
    <EmploymentCaseStudy
      title="EF Parents App: Unified Communication & Learning"
      description="Connecting parents and Progress Advisors through messaging, learning, and activity tracking"
      category="EdTech"
      period="9 months"
      role="UX Researcher, UI/UX Designer"
      note="Work completed as an in-house employee. Shown with respect to confidentiality."
      hero={{
        src: "/images/portfolio/ef-parents/image-1.webp",
        alt: "EF Parents phone mockups: a High Flyers lesson screen with current and previous lessons, and a Media screen of class photos and videos.",
        width: 1400,
        height: 1400,
      }}
      segments={segments}
    />
  );
}
