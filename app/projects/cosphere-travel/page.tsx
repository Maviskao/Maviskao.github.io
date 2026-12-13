import EmploymentCaseStudy, { type CaseStudySection } from '../../components/case-study/EmploymentCaseStudy'

export default function CosphereTravelPage() {
  const sections: CaseStudySection[] = [
    {
      heading: 'Overview',
      type: 'text',
      body: `
        <p>CoSphere is a travel companion matching platform designed for solo travelers who want to find compatible travel buddies based on destination, travel dates, budget, and personality fit.</p>
        <p>This project combines traditional UX research with AI-assisted research and development. I simultaneously worked as the product owner, UI/UX designer, and builder using AI pair-programming tools.</p>
      `,
    },
    {
      heading: 'Problem Definition & Inspiration',
      type: 'text',
      body: `
        <p>Modern travelers often face challenges when looking for travel companions:</p>
        <ul>
          <li>Existing platforms are cluttered and disorganized</li>
          <li>Lack of trust mechanisms</li>
          <li>Difficult to quickly find partners that match travel style, budget, and schedule</li>
        </ul>
        <p>My goal was to create a lightweight, interactive travel companion matching platform that leverages AI collaboration to rapidly prototype and launch.</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/problem.webp', alt: 'Modern travelers facing challenges when looking for travel companions' },
      ],
    },
    {
      heading: 'AI-assisted Workflow',
      type: 'text',
      body: `
        <p>In this project, I acted as both product designer and AI collaborator. I led the research, design, and feature decisions, while AI tools accelerated prototyping and coding.</p>
        <ul>
          <li><strong>Research & Insights:</strong> Half of user interviews were conducted by ChatGPT, the other half by me, ensuring cross-validated findings.</li>
          <li><strong>Personas & Journeys:</strong> I created personas and user journey maps; Gemini helped visualize them in clear, structured tables.</li>
          <li><strong>Implementation & Code:</strong> Claude Code translated my feature flows and responsive layouts into working frontend code, while GPT reviewed and validated security.</li>
          <li><strong>AI-generated Components:</strong> Initial interfaces—including homepage, travel buddy & trip cards, exploration page, favorites, and user profiles—were built and coded by AI.</li>
        </ul>
        <p><strong>My contribution:</strong> I defined the overall page structure and matching flows, fine-tuned UI elements (buttons, card layouts, colors), controlled the user experience, and curated AI outputs to keep what mattered while removing unnecessary elements.</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ia1.webp', alt: 'AI-assisted workflow: research and definition phase' },
        { src: '/images/portfolio/cosphere/ia2.webp', alt: 'AI-assisted workflow: design and implementation phase' },
      ],
    },
    {
      heading: 'Problem Statement',
      type: 'text',
      body: `
        <p>Travelers struggle to find compatible companions because trip style, pace, and expectations are difficult to assess before the trip. Even when matched, the journey breaks down during planning due to poor collaboration tools.</p>
        <p>Based on user interviews, this map captures pain points at every stage of traveling with companions—from initial motivation, companion search, and trip planning, to challenges faced during the trip.</p>
      `,
    },
    {
      heading: 'User Research',
      type: 'text',
      body: `
        <p>To move quickly while maintaining rigor, I combined AI-assisted research, secondary research, and real interviews:</p>
        <ul>
          <li>10 AI-simulated interviews and 10 real user interviews with Taiwanese and Canadian participants (validated by cross-checking with real user data)</li>
          <li>Competitive analysis (Bumble BFF, GAFFL, Couchsurfing)</li>
          <li>Community research (Reddit r/solotravel, TripAdvisor threads)</li>
          <li>Affinity mapping</li>
        </ul>
      `,
      images: [
        { src: '/images/portfolio/cosphere/research.webp', alt: 'User research: interviews, competitive analysis, and affinity mapping' },
      ],
    },
    {
      heading: 'Insight 1: The Trust Gap',
      type: 'text',
      body: `
        <p>While 70% of users currently rely on Facebook groups to find travel buddies, they report high anxiety regarding scams and safety. The lack of verification on these platforms forces users to spend excessive time filtering information manually.</p>
        <p><strong>Key finding:</strong> Trust and authenticity are the primary barriers to entry. Users expressed a willingness to pay (approx. CAD $5–10/mo) if safety can be guaranteed.</p>
      `,
    },
    {
      heading: 'Insight 2: Companionship, Not Dating',
      type: 'text',
      body: `
        <p>85% of participants are open to a dedicated travel companion platform, but they drew a hard line: No "Dating App Vibes". Users emphasized that they are looking for partners to split costs and provide safety, not romantic dates.</p>
        <p><strong>Key finding:</strong> The UI/UX must strictly differentiate itself from dating apps. The focus should be on the "Journey", not just the "Face."</p>
      `,
    },
    {
      heading: 'Insight 3: Logistics Drive Compatibility',
      type: 'text',
      body: `
        <p>Regarding matching criteria, over half (55%) of users ranked "Itinerary Alignment" (destination, dates, budget) as more critical than personality tests. Shared interests alone are insufficient; concrete travel plans are the core connector for solo travelers.</p>
        <p><strong>Key finding:</strong> Matching should be based on itineraries and travel styles, not just abstract personality traits.</p>
      `,
    },
    {
      heading: 'Key Personas',
      type: 'text',
      body: `
        <p>This platform is a two-sided marketplace, with both Hosts and Members.</p>
        <p><strong>Persona 1: Alex (28) – Trip Host</strong></p>
        <ul>
          <li><strong>Background:</strong> Software engineer, has stable vacation time, enjoys well-organized trips.</li>
          <li><strong>Personality:</strong> "Efficient Planner," dislikes wasting time and uncertainty.</li>
          <li><strong>Goals:</strong> Find travel companions who can plan the trip efficiently together. Companions should have similar budget and energy levels. Avoid spending time on unproductive chatting.</li>
          <li><strong>Pain Points:</strong> Previous companions were too spontaneous, causing delays in the itinerary. Hates arguing about accommodation details right before departure.</li>
        </ul>
        <p><strong>Persona 2: Bella (24) – Trip Member</strong></p>
        <ul>
          <li><strong>Background:</strong> Recent marketing graduate, limited budget, eager to explore the world.</li>
          <li><strong>Personality:</strong> "Easy-going Adventurer," happy to follow, but values safety and style alignment.</li>
          <li><strong>Goals:</strong> Join a trip that already has a rough plan in place. The Host must seem reliable and easy to communicate with. The trip style (e.g., budget travel, frugal travel) must be clear.</li>
          <li><strong>Pain Points:</strong> Afraid of joining a "bad group" or encountering a controlling Host. Not confident in planning skills; starting from scratch is too exhausting.</li>
        </ul>
      `,
      images: [
        { src: '/images/portfolio/cosphere/persona1.webp', alt: 'Key persona: Alex, Trip Host' },
        { src: '/images/portfolio/cosphere/persona2.webp', alt: 'Key persona: Bella, Trip Member' },
      ],
    },
    {
      heading: 'Dual User Journey Map',
      type: 'images',
      images: [
        { src: '/images/portfolio/cosphere/journey.webp', alt: 'Dual user journey map: Host and Member perspectives' },
      ],
    },
    {
      heading: 'Features & Architecture',
      type: 'text',
      body: `
        <p><strong>Product Core:</strong> Enable users to quickly find compatible travel companions and co-create enjoyable travel experiences, bridging the gap between "finding friends" and "planning trips."</p>
        <p><strong>Feature Prioritization Framework:</strong> We categorize features into three layers based on User Value, Feasibility, and Experience Impact:</p>
        <table>
          <thead>
            <tr><th>Layer</th><th>Focus</th><th>Example Features</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Core (High Value & High Feasibility)</strong></td>
              <td>Essential functions that directly help users find and connect with travel companions</td>
              <td>Travel buddy search & matching, Trip creation & shared itinerary, Basic messaging & invitations</td>
            </tr>
            <tr>
              <td><strong>Enhancement (Medium Impact)</strong></td>
              <td>Features that improve user experience or engagement</td>
              <td>Personality quiz for travel style insights, Favorites & recommendations, Trip updates & diary posts</td>
            </tr>
            <tr>
              <td><strong>Advanced / Nice-to-Have (High Experience Impact, Lower Feasibility)</strong></td>
              <td>Features that enhance delight and long-term retention</td>
              <td>AI-assisted itinerary suggestions, Social sharing & community feed, Behavioral analytics & trust metrics</td>
            </tr>
          </tbody>
        </table>
        <ul>
          <li><strong>User Value:</strong> Each feature must help users find companions or plan trips more effectively.</li>
          <li><strong>Feasibility:</strong> Focus on technically implementable functions for MVP.</li>
          <li><strong>Experience Impact:</strong> Features should meaningfully improve the overall travel experience.</li>
        </ul>
      `,
      images: [
        { src: '/images/portfolio/cosphere/features.webp', alt: 'Features & architecture: product core and feature layers' },
      ],
    },
    {
      heading: 'Feature Prioritization (P0/P1/P2)',
      type: 'text',
      body: `
        <p>Based on User Value, Feasibility, and Experience Impact, features are categorized into P0 (must-have), P1 (enhancement), and P2 (subsequent) levels to determine development order and resource allocation.</p>
      `,
    },
    {
      heading: 'Design & Iteration',
      type: 'text',
      body: `
        <p>Based on research insights (Insight #3 & #4), I conducted three major design iterations to progressively optimize the matching experience and interface usability.</p>
      `,
    },
    {
      heading: 'Iteration 1: Personality Cards',
      type: 'text',
      body: `
        <p><strong>Before:</strong> Text-only descriptions; users struggled to quickly categorize themselves.</p>
        <p><strong>After:</strong> Cards generated based on questionnaire responses to match users' travel styles, presented with visuals + one-line slogan + keyword tags.</p>
        <p><strong>Result:</strong> 90% of users could identify the card that matched their travel style within 5 seconds.</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ui1.webp', alt: 'Iteration 1: Personality Cards interface' },
      ],
    },
    {
      heading: 'Iteration 2: Matching Interface',
      type: 'text',
      body: `
        <p><strong>Before:</strong> List-style percentage similarity (Style 75%, Budget 60%), not intuitive.</p>
        <p><strong>After:</strong> Radar chart visualizing compatibility across Style / Budget / Time / Pace.</p>
        <p><strong>Result:</strong> User understanding of "why a match was made" improved from 60% to 87%.</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ui2.webp', alt: 'Iteration 2: Matching interface with compatibility radar chart' },
      ],
    },
    {
      heading: 'Iteration 3: Comment Area',
      type: 'text',
      body: `
        <p><strong>Before:</strong> Comment feature lacked guidance; users were unsure how to start interacting.</p>
        <p><strong>After:</strong> Introduced a comment area to facilitate user communication; planned future feature: shared to-do list for collaborative itinerary planning.</p>
        <p><strong>Result:</strong> Reduced user anxiety around interaction and provided a foundational channel for communication.</p>
      `,
    },
    {
      heading: 'Reflection & Next Steps',
      type: 'text',
      body: `
        <p><strong>AI is an accelerator, not a silver bullet:</strong> AI speeds up research and development, but human-centered insights and empathy remain critical.</p>
        <p><strong>Trust mechanisms should be designed early:</strong> The initial MVP omitted evaluation/review features (P1), later identified as crucial for users to take the first step.</p>
      `,
    },
    {
      heading: 'Next Steps / Planned Enhancements',
      type: 'text',
      body: `
        <ul>
          <li><strong>P1 (Enhancement):</strong> Review Function & Trust Indicators — Builds trust, key feature after MVP.</li>
          <li><strong>P1 (Enhancement):</strong> Travel Diary — Increases user engagement.</li>
          <li><strong>P1 (Enhancement):</strong> Post-Match Interaction (Chat) — Completes the experience loop.</li>
          <li><strong>P1 (Enhancement):</strong> AI-Generated Travel Inspiration Wall — Inspires creativity and co-creation.</li>
          <li><strong>P1 (Enhancement):</strong> Group Collaboration & Shared To-Do List — Enables collaborative itinerary planning.</li>
        </ul>
      `,
    },
    {
      heading: 'Key Take away',
      type: 'text',
      body: `
        <p>This project gave me a deep understanding that in modern product development, a designer's value goes beyond "creating perfect visuals." It lies in balancing AI efficiency with the human touch.</p>
      `,
    },
  ]

  return (
    <main>
      <EmploymentCaseStudy
        duration="Duration: 4 Months"
        sections={sections}
      />
    </main>
  )
}
