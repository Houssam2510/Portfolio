import { casesEn } from "./cases.en";
import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Houssam Nadir · Computer Engineering, Polytechnique Montréal",
    description:
      "Computer engineering student at Polytechnique Montréal. Three products in production, built solo (Tatami, Carriv, Sanade), plus Job Radar and Rempart, an open source security scanner.",
    ogAlt: "Houssam Nadir, computer engineering at Polytechnique Montréal. Three products in production.",
    ogRole: "Computer engineering · Polytechnique Montréal",
    ogLine: "Three products in production, built solo.",
  },

  ui: {
    skipToContent: "Skip to content",
    toggleTheme: "Toggle theme",
    contact: "Contact me",
    openPalette: "Open command palette",
    paletteLabel: "Go to a project",
    paletteFilter: "Filter the list",
    paletteEscape: "Esc",
    switchLanguage: "Passer en français",
    status: {
      live: "In production",
      internal: "Personal tool",
      open: "Open source",
      closed: "Not deployed for now",
    },
    viewLive: "View live",
    viewCode: "View the code",
    privateRepo: "Private repo, demo on request",
    underTheHood: "Under the hood",
    theProblem: "The problem",
    theDecision: "The decision",
    pause: "Pause",
    play: "Play",
    footer: "© 2026 Houssam Nadir. Designed and coded in Montréal.",
  },

  hero: {
    statement: "designs and builds complete products, from the first screen to production.",
    verb: "builds",
    role: "Computer engineering, Polytechnique Montréal",
    shelfLabel: "The projects",
    see: "See the project",
  },

  sections: {
    cases: { title: "Projects", intro: "Every project has its demo. Its real page plays next to it, top to bottom." },
    others: { title: "Other projects", more: "See everything on GitHub" },
    thesis: { title: "How I work" },
    skills: { title: "Tools", intro: "Pick a project and its tools light up." },
    timeline: { title: "Career path" },
  },

  contactSection: {
    title: "Tell me what you are building.",
    body: "Product, security or data: write to me, I reply within 24 h.",
    copy: "Copy the address",
    copied: "Address copied",
  },

  demos: {
    note: "Demo, fictional data",
    tatami: {
      hint: "Tap a member to check them in.",
      title: "Karate, 6 pm",
      count: "present",
      done: "Everyone is here. Have a good class!",
      reset: "Start over",
    },
    radar: {
      hint: "Raise the minimum score: the noise goes away.",
      threshold: "Minimum score",
      delay: "LinkedIn and Indeed show them 2 h to 72 h later.",
      empty: "No posting at this level.",
      jobs: [
        { title: "Software development", place: "Montréal", score: 91 },
        { title: "Cloud security", place: "Toronto", score: 84 },
        { title: "Data engineering", place: "Montréal", score: 76 },
        { title: "Site reliability", place: "Vancouver", score: 63 },
        { title: "Technical support", place: "Ottawa", score: 48 },
        { title: "Software sales", place: "Calgary", score: 32 },
      ],
    },
    rempart: {
      hint: "Cut one link and the attack path falls.",
      steps: [
        { label: "Attacker", detail: "sends a crafted URL" },
        { label: "SSRF", detail: "api/app.py:31" },
        { label: "IMDSv1 allowed", detail: "infra/main.tf:26" },
        { label: "Cloud credentials", detail: "instance role" },
      ],
      cuts: ["Filter outgoing URLs", 'http_tokens = "required"'],
      open: "Critical: the path is open",
      closed: "Path cut, the credentials are out of reach",
    },
    carriv: {
      hint: "Pick a line of the résumé to see where it comes from.",
      cv: "Tailored résumé",
      source: "Source",
      refused: "Refused",
      lines: [
        { text: "Automated sales reports in Python", from: "Profile, experience 2: “Python scripts for weekly reports”" },
        { text: "Designed a REST API used by three teams", from: "Profile, experience 1: “internal API, 3 client teams”" },
        { text: "Led the training of new employees", from: "Profile, volunteering: “welcoming and training recruits”" },
        { text: "Eight years of experience with Kubernetes", from: null },
      ],
      refusedWhy: "The posting asks for it, but nothing in the profile proves it. The line is not written.",
    },
    sanade: {
      hint: "Move the time.",
      now: "It is",
      left: "You have left",
      over: "The day is over. Get some rest.",
      slider: "Time of day",
      blocks: [
        { label: "Class", from: 540, to: 1020 },
        { label: "Dinner", from: 1110, to: 1170 },
        { label: "Sport", from: 1200, to: 1240 },
        { label: "Routine", from: 1350, to: 1380 },
      ],
    },
  },

  principles: [
    {
      title: "AI where it helps, code where it has to be right.",
      body: "An LLM reads and rephrases very well. A score, a credit or a balance comes out of a tested function.",
      proofs: [
        { label: "Carriv", detail: "deterministic ATS score" },
        { label: "Job Radar", detail: "LLM-free ranking" },
        { label: "Rempart", detail: "the AI agent never closes a finding" },
      ],
    },
    {
      title: "An untested invariant does not exist.",
      body: "A product rule that does not fail CI is only a wish.",
      proofs: [
        { label: "Tatami", detail: "every club isolated twice" },
        { label: "Sanade", detail: "a fact never depends on a computation" },
        { label: "Ratchet", detail: "no private key on the wire" },
      ],
    },
    {
      title: "Publish the bad numbers too.",
      body: "A tool whose limits are known beats a tool whose scores are advertised.",
      proofs: [
        { label: "Rempart", detail: "4% precision on its first real run, published" },
        { label: "Tatami", detail: "security: a self-assessment, labelled as one" },
        { label: "Ratchet", detail: "what it does not protect is documented" },
      ],
    },
  ],

  caseStudies: casesEn,

  skills: [
    { category: "dev", name: "Strict TypeScript", usedIn: "Tatami, Carriv, Sanade" },
    { category: "dev", name: "Next.js, React", usedIn: "Tatami, Sanade" },
    { category: "dev", name: "SvelteKit", usedIn: "Carriv" },
    { category: "dev", name: "Node.js, tRPC", usedIn: "Tatami, Job Radar" },
    { category: "dev", name: "Python", usedIn: "Rempart" },
    { category: "dev", name: "Expo, React Native", usedIn: "Sanade" },
    { category: "dev", name: "C, C++", usedIn: "Polytechnique" },
    { category: "cloud", name: "PostgreSQL, Prisma, RLS", usedIn: "Tatami, Sanade" },
    { category: "cloud", name: "Docker, Caddy, Linux", usedIn: "Tatami, Job Radar" },
    { category: "cloud", name: "GitHub Actions", usedIn: "Tatami, Rempart" },
    { category: "cloud", name: "Vercel, serverless", usedIn: "Carriv" },
    { category: "cloud", name: "MongoDB", usedIn: "Carriv" },
    { category: "cloud", name: "pgvector, hybrid RAG", usedIn: "StudyLumina" },
    { category: "secu", name: "Static analysis, data flow", usedIn: "Rempart" },
    { category: "secu", name: "Cloud posture, Terraform, IAM", usedIn: "Rempart, CSPM-Lite" },
    { category: "secu", name: "Applied cryptography", usedIn: "Ratchet" },
    { category: "secu", name: "Privacy, Québec Law 25", usedIn: "Tatami" },
    { category: "secu", name: "Payments, signed webhooks", usedIn: "Carriv, Tatami" },
    { category: "secu", name: "Network reconnaissance", usedIn: "TryHackMe" },
  ],

  skillGroups: [
    { id: "dev", label: "Product and backend" },
    { id: "cloud", label: "Data and infrastructure" },
    { id: "secu", label: "Security" },
  ],

  timeline: [
    {
      date: "Dec. 2027",
      title: "B.Eng. computer engineering",
      org: "Polytechnique Montréal",
      lines: ["GPA: 3.65 (winter 2026)", "Cybersecurity: A", "Distributed systems and cloud: B+"],
    },
    {
      date: "2025 and 2026",
      title: "Products built solo",
      org: "Three in production",
      lines: ["Tatami, Carriv, Sanade", "Job Radar, Rempart, Ratchet"],
    },
    {
      date: "Dec. 2025",
      title: "Advent of Cyber",
      org: "TryHackMe",
      lines: ["Hands-on cybersecurity certificate."],
    },
    {
      date: "Since Oct. 2024",
      title: "Brand representative",
      org: "Qualcomm, Snapdragon PC",
      lines: ["Making a technology clear in two minutes, to anyone."],
    },
  ],

  navLinks: [
    { id: "travaux", label: "Projects" },
    { id: "approche", label: "Approach" },
    { id: "capacites", label: "Tools" },
    { id: "parcours", label: "Career" },
  ],

  paletteItems: [
    { id: "tatami", label: "Tatami", hint: "martial arts clubs" },
    { id: "job-radar", label: "Job Radar", hint: "job monitoring" },
    { id: "rempart", label: "Rempart", hint: "security scanner" },
    { id: "carriv", label: "Carriv", hint: "tailored résumés" },
    { id: "sanade", label: "Sanade", hint: "time and priorities" },
    { id: "approche", label: "Approach", hint: "three rules" },
    { id: "capacites", label: "Tools", hint: "and their proof" },
    { id: "parcours", label: "Career path", hint: "Polytechnique" },
    { id: "contact", label: "Contact", hint: "email, LinkedIn" },
  ],
};
