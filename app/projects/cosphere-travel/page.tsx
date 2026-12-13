import EmploymentCaseStudy, { type CaseStudySection } from '../../components/EmploymentCaseStudy'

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
      heading: 'Key Insights',
      type: 'text',
      body: `
        <div class="grid gap-4 sm:grid-cols-3">
          <div class="rounded-2xl border border-[#dfddd4] bg-[#fbfaf7] p-5">
            <p class="text-2xl font-extrabold tracking-tight text-[#e86f59]">70%</p>
            <p class="mt-1 font-bold text-[#151515]">The Trust Gap</p>
            <p class="mt-2 text-sm leading-relaxed text-[#5c5c57]">Rely on Facebook groups but fear scams due to lack of verification. Willing to pay CAD $5–10/mo if safety is guaranteed.</p>
          </div>
          <div class="rounded-2xl border border-[#dfddd4] bg-[#fbfaf7] p-5">
            <p class="text-2xl font-extrabold tracking-tight text-[#e86f59]">85%</p>
            <p class="mt-1 font-bold text-[#151515]">Companionship, Not Dating</p>
            <p class="mt-2 text-sm leading-relaxed text-[#5c5c57]">Want a dedicated platform with zero “dating app vibes.” Focus must be on the Journey, not just the Face.</p>
          </div>
          <div class="rounded-2xl border border-[#dfddd4] bg-[#fbfaf7] p-5">
            <p class="text-2xl font-extrabold tracking-tight text-[#e86f59]">55%</p>
            <p class="mt-1 font-bold text-[#151515]">Logistics Drive Fit</p>
            <p class="mt-2 text-sm leading-relaxed text-[#5c5c57]">Ranked Itinerary Alignment (destination, dates, budget) above abstract personality tests.</p>
          </div>
        </div>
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
        <p><strong>Feature Prioritization Framework (P0 / P1 / P2):</strong> Based on User Value, Feasibility, and Experience Impact, features are grouped into P0 (Core / Must-Have), P1 (Enhancement), and P2 (Advanced / Nice-to-Have) to guide MVP scope and resource allocation:</p>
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
      heading: 'Design & Iteration',
      type: 'text',
      body: `
        <p>Based on research insights (Insight #2 &amp; #3), I conducted three major design iterations to progressively optimize the matching experience and interface usability.</p>
      `,
    },
    {
      heading: 'Iteration 1: Personality Cards',
      type: 'text',
      body: `
        <div class="space-y-3">
          <div class="rounded-xl border border-[#dfddd4] bg-[#fbfaf7] p-4 text-sm leading-relaxed"><span class="mr-2 inline-block rounded-full bg-[#e5e3dc] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">Before</span> Text-only descriptions; users struggled to quickly categorize themselves.</div>
          <div class="rounded-xl border border-[#dfddd4] bg-[#fbfaf7] p-4 text-sm leading-relaxed"><span class="mr-2 inline-block rounded-full bg-[#f2eee7] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">After</span> Cards generated from questionnaire responses with visuals, a one-line slogan, and keyword tags.</div>
          <div class="rounded-xl border border-[#f5cb4e]/60 bg-[#f5cb4e]/15 p-4 text-sm leading-relaxed text-[#151515]"><span class="mr-2 inline-block rounded-full bg-[#f5cb4e] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">Result</span> <strong>90% of users</strong> identified their matching travel style card within 5 seconds.</div>
        </div>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ui1.webp', alt: 'Iteration 1: Personality Cards interface' },
      ],
    },
    {
      heading: 'Iteration 2: Matching Interface',
      type: 'text',
      body: `
        <div class="space-y-3">
          <div class="rounded-xl border border-[#dfddd4] bg-[#fbfaf7] p-4 text-sm leading-relaxed"><span class="mr-2 inline-block rounded-full bg-[#e5e3dc] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">Before</span> List-style percentage similarity (Style 75%, Budget 60%), not intuitive.</div>
          <div class="rounded-xl border border-[#dfddd4] bg-[#fbfaf7] p-4 text-sm leading-relaxed"><span class="mr-2 inline-block rounded-full bg-[#f2eee7] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">After</span> Radar chart visualizing compatibility across Style / Budget / Time / Pace.</div>
          <div class="rounded-xl border border-[#f5cb4e]/60 bg-[#f5cb4e]/15 p-4 text-sm leading-relaxed text-[#151515]"><span class="mr-2 inline-block rounded-full bg-[#f5cb4e] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">Result</span> User understanding of “why a match was made” improved from <strong>60% to 87%</strong>.</div>
        </div>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ui2.webp', alt: 'Iteration 2: Matching interface with compatibility radar chart' },
      ],
    },
    {
      heading: 'Iteration 3: Comment Area',
      type: 'text',
      body: `
        <div class="space-y-3">
          <div class="rounded-xl border border-[#dfddd4] bg-[#fbfaf7] p-4 text-sm leading-relaxed"><span class="mr-2 inline-block rounded-full bg-[#e5e3dc] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">Before</span> Comment feature lacked guidance; users were unsure how to start interacting.</div>
          <div class="rounded-xl border border-[#dfddd4] bg-[#fbfaf7] p-4 text-sm leading-relaxed"><span class="mr-2 inline-block rounded-full bg-[#f2eee7] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">After</span> Introduced a structured comment area to facilitate communication, plus planned shared to-do lists.</div>
          <div class="rounded-xl border border-[#f5cb4e]/60 bg-[#f5cb4e]/15 p-4 text-sm leading-relaxed text-[#151515]"><span class="mr-2 inline-block rounded-full bg-[#f5cb4e] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#151515]">Result</span> Reduced user anxiety around initiating conversation and created a clear communication channel.</div>
        </div>
      `,
    },
    {
      heading: 'Reflection & Next Steps',
      type: 'text',
      body: `
        <p><strong>AI is an accelerator, not a silver bullet:</strong> AI speeds up research and development, but human-centered insights and empathy remain critical.</p>
        <p><strong>Trust mechanisms should be designed early:</strong> The initial MVP deferred verification and review features (P1), which testing later proved essential for users to take the first step.</p>
        <p><strong>Planned P1 Enhancements:</strong></p>
        <ul>
          <li><strong>Review &amp; Trust Indicators:</strong> Strengthen safety and credibility post-MVP.</li>
          <li><strong>Travel Diary &amp; Inspiration Wall:</strong> Encourage ongoing engagement and trip co-creation.</li>
          <li><strong>Post-Match Chat &amp; Shared To-Do List:</strong> Complete the end-to-end itinerary planning loop.</li>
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
    <EmploymentCaseStudy
      duration="Aug–Dec 2025 · 4 Months (+ Phase 2)"
      role="Product Owner, UI/UX Designer, AI-Assisted Builder"
      heroImage={{
        src: '/images/portfolio/cosphere/ui1.webp',
        alt: 'CoSphere Travel companion matching interface',
      }}
      sections={sections}
    />
  )
}
