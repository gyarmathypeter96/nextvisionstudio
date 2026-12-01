export interface VideoSeoPageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  problemTitle: string;
  problemText: string;
  benefits: Array<{ title: string; text: string }>;
  project: {
    title: string;
    text: string;
    image: string;
    alt: string;
    href: string;
  };
  faq: Array<{ question: string; answer: string }>;
  related: Array<{ label: string; href: string }>;
  // Show three real project videos instead of the single project block.
  showExamples?: boolean;
}

export const videoSeoPages: Record<string, VideoSeoPageData> = {
  corporate: {
    slug: "corporate-video-production-dublin",
    showExamples: true,
    metaTitle: "Corporate Video Production Dublin | Business Films",
    metaDescription:
      "Book corporate video production in Dublin for interviews, service explainers and training films. See client work and request a proposal for your project.",
    eyebrow: "Videographer Dublin · corporate & business video",
    title: "Corporate & Business Video Production in Dublin",
    lead:
      "Corporate video production in Dublin for service explainers, interviews, customer stories and training. We plan the message, film your team and agree the main film and shorter edits before production.",
    problemTitle: "What corporate videos can you commission?",
    problemText:
      "Commission a service film for your website, an interview with your team or customers, or a series for staff training. We agree who the videos are for, what you need delivered and who approves the edits before deciding how to film.",
    benefits: [
      { title: "Service and company films", text: "Show customers what your team does and how the work happens. A finished film can sit on your website or be used in a sales conversation." },
      { title: "Interviews and customer stories", text: "Record the people who know the project. Build the edit around their answers, with footage from the workplace or project to put those answers into context." },
      { title: "Onboarding and training videos", text: "Break a process into lessons staff can revisit. Agree which steps to demonstrate, who checks the instructions and whether the finished videos stay internal." },
    ],
    project: {
      title: "VentSolve",
      text: "Ongoing brand, educational and internal video produced for customers, campaigns and staff training.",
      image: "/images/portfolio/SUeoIgRtH0I.webp",
      alt: "Corporate video production for VentSolve in Dublin",
      href: "/case-studies/ventsolve-content-production/",
    },
    faq: [
      { question: "What corporate videos do you produce?", answer: "We produce service explainers, interviews, customer stories, training videos, product demonstrations and campaign edits for Dublin businesses." },
      { question: "Can you help with the script?", answer: "Yes. We shape the message, interview questions, talking points and shot list before filming." },
      { question: "Can one shoot create several videos?", answer: "Yes. Planning every output before the shoot makes it possible to create a main film and multiple shorter edits from the same production." },
      { question: "Do you film outside Dublin?", answer: "Dublin is the main service area, and projects elsewhere in Ireland can be discussed when the brief requires it." },
      { question: "How much does corporate video production cost in Dublin?", answer: "The quote depends on planning, speakers, filming time, crew, locations and the number of final edits. A focused interview has a smaller scope than a multi location film or training series. We confirm deliverables, deadlines and revision rounds in writing before booking." },
    ],
    related: [
      { label: "How much does a videographer cost in Dublin?", href: "/how-much-does-a-videographer-cost-in-dublin/" },
      { label: "How to plan a business video production in Dublin", href: "/blog/business-video-production-planning-dublin/" },
      { label: "Case study: SG Studios Dublin podcast studio content", href: "/case-studies/sg-studios-dublin-podcast-studio-content/" },
      { label: "Event videography Dublin", href: "/event-videographer-dublin/" },
    ],
  },
  event: {
    slug: "event-videographer-dublin",
    metaTitle: "Event Videographer Dublin | Event Video Production",
    metaDescription:
      "Event videographer in Dublin for conferences, launches, live performances and branded events. Highlight films and social edits by NextVision Studio.",
    eyebrow: "Event videographer Dublin",
    title: "Event video that keeps working after the room is empty.",
    lead:
      "Capture the people, atmosphere and key moments, then turn the day into a highlight film and short content for your next campaign.",
    problemTitle: "A good event should create more than a one-day memory.",
    problemText:
      "The right coverage gives sponsors, attendees and future customers a clear reason to engage with the event again.",
    benefits: [
      { title: "Show the atmosphere", text: "Natural crowd moments, speakers, details and movement make the experience feel real." },
      { title: "Protect the key moments", text: "The schedule and must-have shots are agreed before the event begins." },
      { title: "Create campaign assets", text: "Receive a main highlight film and short vertical edits ready for social media." },
    ],
    project: {
      title: "Gut Fest Dublin",
      text: "Event coverage that connected education, food, movement and the energy of the day in one story and several short edits.",
      image: "/images/portfolio/JVA_WxYY3p0.webp",
      alt: "Gut Fest event videography in Dublin",
      href: "/case-studies/gut-fest-event-videography-dublin/",
    },
    faq: [
      { question: "What events do you film?", answer: "We cover conferences, launches, workshops, live performances, branded events and community events in Dublin." },
      { question: "Can you deliver short social clips?", answer: "Yes. Vertical clips can be planned alongside the main highlight film and delivered ready for Reels, TikTok and Shorts." },
      { question: "Do you record speakers and interviews?", answer: "Yes. Speaker coverage and short attendee or organiser interviews can be included when agreed before the event." },
      { question: "How far ahead should I book?", answer: "Booking early gives us time to review the schedule and key moments, but short-notice availability can still be checked." },
      { question: "How much does an event videographer cost in Dublin?", answer: "The quote depends on event length, locations, crew, speaker recordings, highlight films, social edits and delivery urgency. Brief coverage requires less production time than full day coverage with several cameras. The written proposal confirms exactly what is included." },
    ],
    related: [
      { label: "How much does a videographer cost in Dublin?", href: "/how-much-does-a-videographer-cost-in-dublin/" },
      { label: "Case study: Pogány Induló live concert video", href: "/case-studies/pogany-indulo-live-concert-video/" },
      { label: "How to plan a business video production in Dublin", href: "/blog/business-video-production-planning-dublin/" },
      { label: "Corporate video production Dublin", href: "/corporate-video-production-dublin/" },
    ],
  },
};
