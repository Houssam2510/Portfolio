import { casesFr } from "./cases.fr";
import type { Content } from "./types";

export const fr: Content = {
  meta: {
    title: "Houssam Nadir · Génie informatique, Polytechnique Montréal",
    description:
      "Étudiant en génie informatique à Polytechnique Montréal. Trois produits en production, construits seul (Tatami, Carriv, Sanade), plus Job Radar et Rempart, un scanner de sécurité open source.",
    ogAlt: "Houssam Nadir, génie informatique à Polytechnique Montréal. Trois produits en production.",
    ogRole: "Génie informatique · Polytechnique Montréal",
    ogLine: "Trois produits en production, construits seul.",
  },

  ui: {
    skipToContent: "Aller au contenu",
    toggleTheme: "Basculer le thème",
    contact: "Me contacter",
    openPalette: "Ouvrir la palette de commandes",
    paletteLabel: "Aller à un projet",
    paletteFilter: "Filtrer la liste",
    paletteEscape: "Échap",
    switchLanguage: "Switch to English",
    status: {
      live: "En production",
      internal: "Outil personnel",
      open: "Open source",
      closed: "Pas déployé pour le moment",
    },
    viewLive: "Voir en ligne",
    viewCode: "Voir le code",
    privateRepo: "Dépôt privé, démo sur demande",
    underTheHood: "Sous le capot",
    theProblem: "Le problème",
    theDecision: "La décision",
    pause: "Pause",
    play: "Lecture",
    footer: "© 2026 Houssam Nadir. Conçu et codé à Montréal.",
  },

  hero: {
    statement: "conçoit et construit des produits complets, du premier écran à la production.",
    verb: "construit",
    role: "Génie informatique, Polytechnique Montréal",
    shelfLabel: "Les projets",
    see: "Voir le projet",
  },

  sections: {
    cases: { title: "Projets", intro: "Chaque projet a sa démo. Sa vraie page défile à côté, en entier." },
    others: { title: "Autres projets", more: "Tout voir sur GitHub" },
    thesis: { title: "Ma façon de travailler" },
    skills: { title: "Outils", intro: "Choisissez un projet, ses outils s'allument." },
    timeline: { title: "Parcours" },
  },

  contactSection: {
    title: "Parlons de ce que vous construisez.",
    body: "Produit, sécurité ou données : écrivez-moi, je réponds sous 24 h.",
    copy: "Copier l'adresse",
    copied: "Adresse copiée",
  },

  demos: {
    note: "Démo, données fictives",
    tatami: {
      hint: "Touchez un membre pour pointer sa présence.",
      title: "Karaté, 18 h",
      count: "présents",
      done: "Tout le monde est là. Bon cours !",
      reset: "Recommencer",
    },
    radar: {
      hint: "Montez le score minimum : le bruit disparaît.",
      threshold: "Score minimum",
      delay: "LinkedIn et Indeed les affichent 2 h à 72 h plus tard.",
      empty: "Aucune offre à ce niveau.",
      jobs: [
        { title: "Développement logiciel", place: "Montréal", score: 91 },
        { title: "Sécurité infonuagique", place: "Toronto", score: 84 },
        { title: "Ingénierie des données", place: "Montréal", score: 76 },
        { title: "Fiabilité des systèmes", place: "Vancouver", score: 63 },
        { title: "Soutien technique", place: "Ottawa", score: 48 },
        { title: "Ventes, logiciel", place: "Calgary", score: 32 },
      ],
    },
    rempart: {
      hint: "Coupez un lien, le chemin d'attaque tombe.",
      steps: [
        { label: "Attaquant", detail: "envoie une URL piégée" },
        { label: "SSRF", detail: "api/app.py:31" },
        { label: "IMDSv1 permis", detail: "infra/main.tf:26" },
        { label: "Identifiants cloud", detail: "rôle de l'instance" },
      ],
      cuts: ["Filtrer les URL sortantes", 'http_tokens = "required"'],
      open: "Critique : le chemin est ouvert",
      closed: "Chemin coupé, les identifiants sont hors d'atteinte",
    },
    carriv: {
      hint: "Choisissez une ligne du CV pour voir d'où elle vient.",
      cv: "CV adapté",
      source: "Source",
      refused: "Refusée",
      lines: [
        { text: "Automatisé les rapports de vente en Python", from: "Profil, expérience 2 : « scripts Python pour les rapports hebdomadaires »" },
        { text: "Conçu une API REST utilisée par trois équipes", from: "Profil, expérience 1 : « API interne, 3 équipes clientes »" },
        { text: "Animé la formation des nouveaux employés", from: "Profil, bénévolat : « accueil et formation des recrues »" },
        { text: "Huit ans d'expérience avec Kubernetes", from: null },
      ],
      refusedWhy: "L'offre le demande, mais rien dans le profil ne le prouve. La ligne n'est pas écrite.",
    },
    sanade: {
      hint: "Déplacez l'heure.",
      now: "Il est",
      left: "Il te reste",
      over: "La journée est finie. Repose-toi.",
      slider: "Heure de la journée",
      blocks: [
        { label: "Cours", from: 540, to: 1020 },
        { label: "Souper", from: 1110, to: 1170 },
        { label: "Sport", from: 1200, to: 1240 },
        { label: "Routine", from: 1350, to: 1380 },
      ],
    },
  },

  principles: [
    {
      title: "L'IA là où elle aide, le code là où il faut être sûr.",
      body: "Un LLM lit et reformule très bien. Un score, un crédit ou un solde sort d'une fonction testée.",
      proofs: [
        { label: "Carriv", detail: "score ATS déterministe" },
        { label: "Job Radar", detail: "classement sans LLM" },
        { label: "Rempart", detail: "l'agent IA ne ferme jamais une alerte" },
      ],
    },
    {
      title: "Un invariant non testé n'existe pas.",
      body: "Une règle produit qui ne fait pas échouer la CI n'est qu'un vœu.",
      proofs: [
        { label: "Tatami", detail: "chaque club isolé deux fois" },
        { label: "Sanade", detail: "un fait ne dépend jamais d'un calcul" },
        { label: "Ratchet", detail: "aucune clé privée sur le réseau" },
      ],
    },
    {
      title: "On publie aussi les mauvais chiffres.",
      body: "Un outil dont on connaît les limites vaut mieux qu'un outil dont on vante les scores.",
      proofs: [
        { label: "Rempart", detail: "4 % de précision au premier essai réel, publié" },
        { label: "Tatami", detail: "sécurité : autoévaluation, écrite comme telle" },
        { label: "Ratchet", detail: "ce qu'il ne protège pas est documenté" },
      ],
    },
  ],

  caseStudies: casesFr,

  skills: [
    { category: "dev", name: "TypeScript strict", usedIn: "Tatami, Carriv, Sanade" },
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
    { category: "cloud", name: "pgvector, RAG hybride", usedIn: "StudyLumina" },
    { category: "secu", name: "Analyse statique, flux de données", usedIn: "Rempart" },
    { category: "secu", name: "Posture cloud, Terraform, IAM", usedIn: "Rempart, CSPM-Lite" },
    { category: "secu", name: "Cryptographie appliquée", usedIn: "Ratchet" },
    { category: "secu", name: "Vie privée, Loi 25", usedIn: "Tatami" },
    { category: "secu", name: "Paiement, webhooks signés", usedIn: "Carriv, Tatami" },
    { category: "secu", name: "Reconnaissance réseau", usedIn: "TryHackMe" },
  ],

  skillGroups: [
    { id: "dev", label: "Produit et backend" },
    { id: "cloud", label: "Données et infrastructure" },
    { id: "secu", label: "Sécurité" },
  ],

  timeline: [
    {
      date: "Déc. 2027",
      title: "B.Ing. génie informatique",
      org: "Polytechnique Montréal",
      lines: ["GPA : 3,65 (hiver 2026)", "Cybersécurité : A", "Systèmes répartis et infonuagique : B+"],
    },
    {
      date: "2025 et 2026",
      title: "Produits construits seul",
      org: "Trois en production",
      lines: ["Tatami, Carriv, Sanade", "Job Radar, Rempart, Ratchet"],
    },
    {
      date: "Déc. 2025",
      title: "Advent of Cyber",
      org: "TryHackMe",
      lines: ["Certificat de cybersécurité pratique."],
    },
    {
      date: "Depuis oct. 2024",
      title: "Représentant de marque",
      org: "Qualcomm, Snapdragon PC",
      lines: ["Rendre une technologie claire en deux minutes, à n'importe qui."],
    },
  ],

  navLinks: [
    { id: "travaux", label: "Projets" },
    { id: "approche", label: "Approche" },
    { id: "capacites", label: "Outils" },
    { id: "parcours", label: "Parcours" },
  ],

  paletteItems: [
    { id: "tatami", label: "Tatami", hint: "clubs d'arts martiaux" },
    { id: "job-radar", label: "Job Radar", hint: "veille d'emploi" },
    { id: "rempart", label: "Rempart", hint: "scanner de sécurité" },
    { id: "carriv", label: "Carriv", hint: "CV sur mesure" },
    { id: "sanade", label: "Sanade", hint: "temps et priorités" },
    { id: "approche", label: "Approche", hint: "trois règles" },
    { id: "capacites", label: "Outils", hint: "et leurs preuves" },
    { id: "parcours", label: "Parcours", hint: "Polytechnique" },
    { id: "contact", label: "Contact", hint: "courriel, LinkedIn" },
  ],
};
