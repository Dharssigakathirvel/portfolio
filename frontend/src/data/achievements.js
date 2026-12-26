/**
 * Structured Achievements & Responsibility data.
 *
 * HOW TO ADD REAL PHOTOS, CERTIFICATES, OR DOCUMENTS:
 * 1. Place your real image/PDF files inside:
 *      public/assets/achievements/<id>/
 *    For example:
 *      public/assets/achievements/sih-2025/award-photo-1.jpg
 *      public/assets/achievements/sih-2025/certificate.jpg
 * 2. Add entries to the `photos`, `certificates`, or `documents` arrays below:
 *      photos: [
 *        {
 *          src: "/assets/achievements/sih-2025/award-photo-1.jpg",
 *          alt: "Presenting our hardware prototype at SIH 2025",
 *          caption: "Team presentation during the SIH 2025 hardware round",
 *        },
 *      ],
 *      certificates: [
 *        {
 *          src: "/assets/achievements/sih-2025/certificate.jpg",
 *          alt: "SIH 2025 Pre-Finalist Certificate",
 *          caption: "Official Pre-Finalist Certificate — SIH 2025",
 *        },
 *      ],
 *      documents: [
 *        {
 *          label: "View Presentation Deck (PDF)",
 *          href: "/assets/achievements/sih-2025/deck.pdf",
 *        },
 *      ],
 *
 * Cards on the page display ONLY the core text — all photos, certificates,
 * and supporting documents remain hidden until a visitor clicks the card.
 */

export const competitions = [
  {
    id: "sih-2025",
    illustration: "sih-2025",
    category: "Competition & Award",
    emoji: "🚀",
    title: "SIH Pre-Finalist",
    event: "Smart India Hackathon (SIH) 2025",
    where: "Kongu Engineering College",
    dateYear: "2025",
    roleOrContribution: "Hardware Track Team Member · Pre-Finalist (Top 51)",
    desc: "Selected among the Top 16 hardware teams in Intra College Level, at SIH internal hackathon conducted by KEC.",
    photos: [],
    certificates: [],
    documents: [],
  },
  {
    id: "ekna-2025-technotalk",
    illustration: "ekna-2025-technotalk",
    category: "Competition & Award",
    emoji: "🏆",
    title: "2nd Prize – TechnoTalk",
    event: "EKNA'25",
    where: "Anna University Regional Campus, Coimbatore",
    dateYear: "2025",
    roleOrContribution: "Speaker & Presenter · 2nd Prize Winner",
    desc: "Awarded 2nd Prize for a technical presentation for technical on spot topics.",
    photos: [],
    certificates: [],
    documents: [],
  },
  {
    id: "vivere-paper-presentation",
    illustration: "vivere-paper-presentation",
    category: "Competition & Award",
    emoji: "🌱",
    title: "3rd Prize – Paper Presentation",
    event: "Vivere",
    where: "Kongu Engineering College",
    dateYear: "2025",
    roleOrContribution: "Author & Presenter · 3rd Prize Winner",
    desc: "Recognised for a paper on the Smart Irrigation System at a national level engineering symposium.",
    photos: [],
    certificates: [],
    documents: [],
  },
  {
    id: "eec-debate-competition",
    illustration: "eec-debate-competition",
    category: "Competition & Award",
    emoji: "🎙️",
    title: "1st Prize - Debate Competition",
    event: "NEXT GEN EARTH TALKS - Debate",
    where: "Kongu Engineering College",
    dateYear: "2026",
    roleOrContribution: "Debater & Speaker · 1st Prize Winner",
    desc: "Recognised for a paper on the Smart Irrigation System at a national level engineering symposium.",
    photos: [],
    certificates: [],
    documents: [],
  },
];

export const roles = [
  {
    id: "ief-coordinator",
    illustration: "ief-coordinator",
    category: "Position of Responsibility",
    emoji: "🤝",
    title: "Co-Chairman Electrical and Instrumentation sciences",
    org: "Institute and Innovation Council · IEF",
    where: "KEC · 2025–27",
    dateYear: "2025–2027",
    roleOrContribution: "Coordinator · EEE & EIE Department",
    desc: "Organising E-Horizon events, technical events, guest lectures and industry interaction programmes for the Cluster of EEE & EIE.",
    photos: [],
    certificates: [],
    documents: [],
  },
  {
    id: "eee-association-member",
    illustration: "eee-association-member",
    category: "Position of Responsibility",
    emoji: "📋",
    title: "Joint Secretary",
    org: "EEE Association",
    where: "KEC · 2025–27",
    dateYear: "2025–2027",
    roleOrContribution: "Joint Secretary · Technical Events & Workshop Organisation",
    desc: "Driving workshops, symposiums and hands on sessions that bridges classroom theory with real world engineering.",
    photos: [],
    certificates: [],
    documents: [],
  },
  
];
