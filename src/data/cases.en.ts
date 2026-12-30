import type { CaseStudy } from "./types";

export const casesEn: CaseStudy[] = [
  {
    id: "tatami",
    line: "software for martial arts clubs.",
    name: "Tatami",
    kind: "main",
    status: "live",
    domainLabel: "Martial arts club management",
    url: "https://tatamicore.com",
    screenshotAlt: "Tatami home page, in French: “Teach. Tatami handles the rest.”",
    pitch: "The club teaches, Tatami handles the rest: members, attendance, payments and ranks.",
    stats: [
      { value: "1,100+", label: "tests, from the maths to the browser" },
      { value: "Twice", label: "every club isolated: queries and PostgreSQL" },
      { value: "Law 25", label: "consent, export, anonymisation" },
    ],
    tags: ["Next.js 16", "tRPC", "PostgreSQL 18", "Prisma", "Stripe", "Docker", "Playwright"],
    hood: {
      problem:
        "A club handles money, children and health information, often in a spreadsheet. A wrong balance or a leak between two clubs cannot be undone.",
      decision:
        "Facts never change: a correction adds a fact, and balances are recomputed. Money is stored in whole cents. Business rules know nothing of the database, the network or the clock, so each one is tested alone.",
      codeLabel: "One server in Montréal, one open door",
      code: `Caddy (HTTPS)  → web      Next.js + tRPC
                 → PostgreSQL  per-club isolation (Row-Level Security)
worker         → scheduled jobs, queue inside PostgreSQL
backup         → every hour, encrypted copy off the server

health data    encrypted by the app, every read is logged
roles          checked by the server; two-factor for anyone handling money`,
    },
  },
  {
    id: "job-radar",
    line: "a radar for job postings.",
    name: "Job Radar",
    kind: "main",
    status: "internal",
    domainLabel: "Real-time job monitoring",
    screenshotAlt: "Job Radar home page, in French: “See the job before everyone else.”",
    pitch: "Sees a job minutes after it is posted, scores it and prepares the application.",
    stats: [
      { value: "5,120", label: "validated career sites" },
      { value: "1.14 M", label: "postings covered" },
      { value: "671", label: "unit tests" },
    ],
    tags: ["Node.js", "Chrome and Firefox extension", "Playwright", "Telegram", "Docker"],
    hood: {
      problem:
        "A posting takes 2 to 72 hours to reach LinkedIn. By then, the first candidates have already gone through.",
      decision:
        "Query the address the career page itself calls, and compare posting IDs. Every point of the score shows its reason. The extension fills in the form, but nothing is ever sent without me.",
      codeLabel: "One pass",
      code: `read            about 1 request/s per domain
pre-score       title + location, deterministic
compare         on posting IDs
enrich          only if the score can clear the threshold
alert           Telegram, with a Carriv-tailored résumé on demand`,
    },
  },
  {
    id: "rempart",
    line: "a scanner that thinks like an attacker.",
    name: "Rempart",
    kind: "main",
    status: "open",
    domainLabel: "Security scanner",
    repo: "https://github.com/Houssam2510/rempart",
    screenshotAlt: "Rempart's GitHub page: “The security scanner that thinks in attack paths”",
    pitch: "Links flaws across code, cloud and CI to show the path an attacker would take.",
    stats: [
      { value: "319", label: "rules across 17 domains" },
      { value: "99.4", label: "out of 100 on the OWASP Python benchmark, synthetic" },
      { value: "245", label: "tests" },
    ],
    tags: ["Python", "SAST", "Terraform", "Kubernetes", "OSV, KEV, EPSS", "MCP server"],
    hood: {
      problem:
        "A typical scanner returns hundreds of alerts without saying which ones belong together. Nobody reads the list.",
      decision:
        "Build a resource graph and only call a chain proven when its pieces are really connected. The tool learns from every triage. Its limits are published: on five real repositories it had never seen, strict precision was 4%. It is 50% after fixes, on those same repositories.",
      codeLabel: "rempart scan .",
      code: `reads          code · dependencies · secrets · Terraform · Kubernetes · CI · AI agents
intelligence   data flow · reachability · resource graph
AI agent       reviews the code, proposes a fix, never closes a finding
outputs        terminal · HTML · SARIF · JSON · MCP`,
    },
  },
  {
    id: "carriv",
    line: "résumés you can defend.",
    name: "Carriv",
    kind: "main",
    status: "live",
    domainLabel: "Tailored résumés and letters",
    url: "https://carriv.com",
    screenshotAlt: "Carriv home page, in French: “The résumé you can defend in an interview”",
    pitch: "Tailors a résumé to a job posting in 30 seconds, without ever inventing anything.",
    note: "Connected to Job Radar: a résumé tailored to each posting it finds.",
    stats: [
      { value: "30 s", label: "per application, roughly" },
      { value: "10", label: "PDF templates an ATS can read" },
      { value: "0", label: "invented experience" },
    ],
    tags: ["SvelteKit", "TypeScript", "MongoDB", "OpenAI Structured Outputs", "Stripe", "Vercel"],
    hood: {
      problem:
        "Asking a chatbot to “write the résumé” produces invented experience that collapses in the interview.",
      decision:
        "The model rephrases, reorders and omits, but never fabricates. The ATS score comes out of a deterministic function: recomputed, it always gives the same number.",
      codeLabel: "POST /api/generate",
      code: `reserveCredit       atomic findOneAndUpdate { credits: { $gte: 1 } } → 402
analyzeJob          Structured Outputs
adaptCVAndLetter    Structured Outputs
scoreATS            deterministic matching, must=2 / nice=1
catch → refundCredit + alert     never paid for nothing`,
    },
  },
  {
    id: "sanade",
    line: "a tool that counts real time.",
    name: "Sanade",
    kind: "main",
    status: "live",
    domainLabel: "Time and priorities, web and mobile",
    url: "https://sanade.app",
    screenshotAlt: "Sanade home page, in French: “You have 3 h 20 left. Not eight hours.”",
    pitch: "Counts the hours you can really use, and turns them into two or three goals you can hold.",
    stats: [
      { value: "1,020", label: "tests" },
      { value: "94%", label: "of the domain covered" },
      { value: "2", label: "apps, one core" },
    ],
    tags: ["Next.js 16", "Expo", "tRPC", "Prisma", "PostgreSQL", "Turborepo"],
    hood: {
      problem:
        "Trackers show the gap between plan and reality for months, without ever doing anything about it.",
      decision:
        "Facts versus projections: every stored computation is disposable and recomputable. An architecture test forbids a fact from depending on a projection.",
      codeLabel: "An extraction never creates data",
      code: `raw text (FR / Darija / Arabic)
  → RawNote              stored verbatim
  → LLM + strict Zod schema
  → review screen        item-by-item approval
  → Trackable or LogEntry`,
    },
  },
  {
    id: "ratchet",
    name: "Ratchet",
    kind: "other",
    status: "open",
    domainLabel: "Cryptography",
    repo: "https://github.com/Houssam2510/e2ee-messenger-protocol",
    pitch:
      "Signal's protocol, reimplemented (X3DH and Double Ratchet): even a compromised server reads nothing. Reused in Yamor, a private messenger.",
    tags: ["TypeScript", "WebCrypto", "91 tests"],
  },
  {
    id: "cspm-lite",
    name: "CSPM-Lite",
    kind: "other",
    status: "open",
    domainLabel: "AWS security",
    repo: "https://github.com/Houssam2510/cspm-lite",
    pitch: "Checks an AWS account against CIS rules and blocks the deployment on a critical flaw. Rempart's ancestor.",
    tags: ["Python", "boto3", "CIS"],
  },
  {
    id: "studylumina",
    name: "StudyLumina",
    kind: "other",
    status: "closed",
    domainLabel: "Education",
    pitch: "Tells students whether they are ready for their exam, chapter by chapter, from their own course notes.",
    tags: ["Next.js", "pgvector", "Hybrid RAG"],
  },
];
