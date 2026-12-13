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
        type: "ul",
        items: [
          {
            strong: "Fragmented communication:",
            text: "Parents and PAs relied on WeChat for messaging, risking client retention when PAs changed jobs.",
          },
          {
            strong: "Limited functionality:",
            text: "The first app version only supported homework tracking and multimedia viewing.",
          },
          {
            strong: "Lack of engagement and transparency:",
            text: "Parents had limited insight into children’s course progress and activity participation.",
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
        text: "Upgrade EF Parents (EFP) to a V2 version to better serve both parents and Progress Advisors (PAs) by enhancing existing features and introducing new functionalities:",
      },
      {
        type: "ul",
        items: [
          {
            strong: "In-app messaging:",
            text: "Replace external communication channels like WeChat to centralize parent and PA interactions.",
          },
          {
            strong: "Homework and course progress:",
            text: "Enable children to access courses, complete homework, and take tests, with grading and progress visibility, giving parents a clear and real-time view of their children’s learning progress.",
          },
          {
            strong: "Activity bookings & news updates:",
            text: "Allow parents to self-register for school activities and receive the latest EF updates.",
          },
          {
            strong: "Multimedia management:",
            text: "Organize and share photos and videos from classes, making learning activities more transparent.",
          },
          {
            strong: "Profile & financial management:",
            text: "Provide parents with the ability to update personal information, receive notifications, and view transaction details.",
          },
          {
            strong: "PA workspace & tools:",
            text: "Provide Progress Advisors with a secure, centralized workspace to manage conversations, grade assignments, and coordinate activities.",
          },
        ],
      },
      {
        type: "p",
        text: "Before planning the V2 upgrade, it was essential to clarify the needs of both user groups — parents and Progress Advisors (PAs). In V1, the app only served parents, while PAs relied on EF’s internal system and WeChat for communication. This created fragmented workflows and posed risks for client retention.",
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
    heading: "Research Methods",
    blocks: [
      {
        type: "ul",
        items: [
          {
            strong: "Secondary Research:",
            text: "Reviewed EF’s previous research reports to build a foundational understanding of both parent and PA behaviors, and to identify existing pain points.",
          },
          {
            strong: "Stakeholder Discussions:",
            text: "Collaborated with PMs and internal stakeholders to clarify business goals, define priorities, and align app features with organizational objectives.",
          },
          {
            strong: "Wireframing & Prototyping:",
            text: "Designed modular interfaces for messaging, homework, multimedia, activity registration, and profile management.",
          },
          {
            strong: "User Interviews:",
            text: "Conducted in-person sessions with both parents and PAs simultaneously in China, Russia, and Jakarta to capture perspectives from both sides of the interaction.",
          },
          {
            strong: "Usability Testing:",
            text: "Iteratively tested wireframes and prototypes with parents and PAs together, ensuring communication and workflow needs were addressed for both roles.",
          },
          {
            strong: "Iterative Feedback Loop:",
            text: "Incorporated feedback from both parent and PA participants into UI refinements, ensuring the upgraded app served the needs of both roles.",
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
    ],
  },
  {
    type: "section",
    heading: "Design Process Steps",
    blocks: [
      {
        type: "h3",
        text: "Wireframing",
      },
      {
        type: "p",
        text: "Developed low-fidelity wireframes to transform requirements into clear user flows and layouts. These wireframes acted as a communication bridge with stakeholders, ensuring alignment on core modules—messaging, study, scheduling, media, and profile—before investing in higher-fidelity design. This stage allowed us to quickly explore alternatives and validate priorities for both parents and PAs.",
      },
      {
        type: "h3",
        text: "Prototyping",
      },
      {
        type: "p",
        text: "Developed interactive prototypes in Axure for both the parent and PA sides of the application. The prototypes incorporated dynamic variables to simulate realistic interactions.",
      },
      {
        type: "p",
        text: "For example, booking events for two children updated counters in real time, similar to a shopping cart experience. These details allowed us to test not only navigation but also functional logic across different user scenarios. In addition, usability test scripts were written around the five core modules (messaging, study, scheduling, media, and profile), ensuring consistency and completeness during evaluation sessions.",
      },
      {
        type: "h3",
        text: "User Research",
      },
      {
        type: "p",
        text: "Conducted in-person user interviews and usability testing sessions with both parents and PAs in China, Russia, and Jakarta. By involving both roles simultaneously, we captured perspectives from each side of the interaction and observed how workflows connected across the two. Testing early prototypes provided actionable insights to refine communication flows, activity booking, and content organization.",
      },
      {
        type: "h3",
        text: "UI Design",
      },
      {
        type: "p",
        text: "Built on validated insights to design high-fidelity interfaces consistent with EF’s brand guidelines. The UI emphasized clarity, accessibility, and trustworthiness, while unifying the experience for both parents and PAs. Iterative design refinements focused on reducing friction in daily tasks, improving visibility into course progress, and creating a cohesive system that supported both communication and learning engagement.",
      },
    ],
  },
  {
    type: "images",
    images: [
      {
        src: "/images/portfolio/ef-parents/image-5.webp",
        alt: "Hand-drawn wireframe sketches beside task flows for a parent schedule homepage and booking an event.",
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
      {
        src: "/images/portfolio/ef-parents/image-8.webp",
        alt: "Study screens for High Flyers lessons, homework, unit reports, and attendance statistics.",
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
        text: "The upgraded EF Parents platform integrated communication and learning features into one ecosystem, reducing reliance on external tools like WeChat and strengthening client retention. By introducing in-app messaging, improved homework and course progress tracking, multimedia organization, and activity registration, the app enhanced the overall user experience for both parents and Progress Advisors while supporting children’s learning journey more effectively.",
      },
      {
        type: "p",
        text: "Success was measured by:",
      },
      {
        type: "ul",
        items: [
          {
            strong: "In-app engagement:",
            text: "Growth in parent–PA interactions shifting from WeChat to the app.",
          },
          {
            strong: "Feature adoption:",
            text: "High uptake of new functionalities such as messaging, activity booking, and multimedia sharing.",
          },
          {
            strong: "Retention impact:",
            text: "Stronger client loyalty by keeping parent–PA communication within EF’s ecosystem.",
          },
          {
            strong: "Satisfaction:",
            text: "Positive feedback from usability testing and improved perception of EF’s digital experience.",
          },
        ],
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
