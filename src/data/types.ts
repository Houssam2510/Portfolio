export type Stat = { value: string; label: string };

export type Principle = {
  title: string;
  body: string;
  proofs: { label: string; detail: string }[];
};

/**
 * main  : pleine largeur, avec sa démo (components/demos) et sa capture.
 * other : une ligne dans « Autres projets ».
 *
 * La couleur de chaque projet vit dans globals.css ([data-project="…"]).
 */
export type CaseStudy = {
  id: string;
  name: string;
  kind: "main" | "other";
  status: "live" | "internal" | "open" | "closed";
  domainLabel: string;
  url?: string;
  repo?: string;
  screenshotAlt?: string;
  /** La fin de la phrase d'ouverture : « Houssam Nadir construit … ». */
  line?: string;
  /** Une phrase. Si elle en demande deux, elle est trop longue. */
  pitch: string;
  note?: string;
  stats?: Stat[];
  tags: string[];
  /** Le raisonnement d'ingénierie, replié sous « Sous le capot ». */
  hood?: { problem: string; decision: string; codeLabel: string; code: string };
};

export type Skill = {
  category: "dev" | "cloud" | "secu";
  name: string;
  /** Où la compétence a été mise en œuvre : une preuve plutôt qu'un pourcentage. */
  usedIn: string;
};

export type TimelineEntry = {
  date: string;
  title: string;
  org?: string;
  lines: string[];
};

/** Les textes des démos. Leur logique vit dans components/demos. */
export type Demos = {
  note: string;
  tatami: { hint: string; title: string; count: string; done: string; reset: string };
  radar: {
    hint: string;
    threshold: string;
    delay: string;
    empty: string;
    jobs: { title: string; place: string; score: number }[];
  };
  rempart: {
    hint: string;
    steps: { label: string; detail: string }[];
    /** Un correctif par lien, à partir du deuxième maillon. */
    cuts: [string, string];
    open: string;
    closed: string;
  };
  carriv: {
    hint: string;
    cv: string;
    source: string;
    refused: string;
    refusedWhy: string;
    /** from: null = rien ne prouve la ligne, elle est refusée. */
    lines: { text: string; from: string | null }[];
  };
  sanade: {
    hint: string;
    now: string;
    left: string;
    over: string;
    slider: string;
    /** Engagements, en minutes depuis minuit. */
    blocks: { label: string; from: number; to: number }[];
  };
};

/**
 * Toutes les chaînes affichées par le site. Une seule forme par langue,
 * vérifiée par le compilateur : une clé oubliée dans une traduction est une
 * erreur de build.
 */
export type Content = {
  meta: { title: string; description: string; ogAlt: string; ogRole: string; ogLine: string };
  ui: {
    skipToContent: string;
    toggleTheme: string;
    contact: string;
    openPalette: string;
    paletteLabel: string;
    paletteFilter: string;
    paletteEscape: string;
    switchLanguage: string;
    status: Record<CaseStudy["status"], string>;
    viewLive: string;
    viewCode: string;
    privateRepo: string;
    underTheHood: string;
    theProblem: string;
    theDecision: string;
    pause: string;
    play: string;
    footer: string;
  };
  hero: { statement: string; verb: string; role: string; shelfLabel: string; see: string };
  sections: {
    cases: { title: string; intro: string };
    others: { title: string; more: string };
    thesis: { title: string };
    skills: { title: string; intro: string };
    timeline: { title: string };
  };
  contactSection: { title: string; body: string; copy: string; copied: string };
  demos: Demos;
  principles: Principle[];
  caseStudies: CaseStudy[];
  skills: Skill[];
  skillGroups: { id: Skill["category"]; label: string }[];
  timeline: TimelineEntry[];
  navLinks: { id: string; label: string }[];
  paletteItems: { id: string; label: string; hint: string }[];
};
