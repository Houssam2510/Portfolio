import type { CaseStudy } from "./types";

export const casesFr: CaseStudy[] = [
  {
    id: "tatami",
    line: "le logiciel des clubs d'arts martiaux.",
    name: "Tatami",
    kind: "main",
    status: "live",
    domainLabel: "Gestion de clubs d'arts martiaux",
    url: "https://tatamicore.com",
    screenshotAlt: "Page d'accueil de Tatami : « Enseignez. Tatami s'occupe du reste. »",
    pitch: "Le club enseigne, Tatami s'occupe du reste : membres, présences, paiements et grades.",
    stats: [
      { value: "1 100+", label: "tests, du calcul au navigateur" },
      { value: "2 fois", label: "chaque club isolé : requêtes et PostgreSQL" },
      { value: "Loi 25", label: "consentements, export, anonymisation" },
    ],
    tags: ["Next.js 16", "tRPC", "PostgreSQL 18", "Prisma", "Stripe", "Docker", "Playwright"],
    hood: {
      problem:
        "Un club gère de l'argent, des enfants et des renseignements de santé, souvent dans un tableur. Une erreur de solde ou une fuite entre deux clubs n'est pas rattrapable.",
      decision:
        "Les faits ne changent jamais : une correction ajoute un fait, et les soldes sont recalculés. L'argent est en cents entiers. Les règles métier ne connaissent ni la base, ni le réseau, ni l'heure, donc chacune se teste seule.",
      codeLabel: "Un serveur à Montréal, une seule porte ouverte",
      code: `Caddy (HTTPS)  → web      Next.js + tRPC
                 → PostgreSQL  isolation par club (Row-Level Security)
worker         → tâches planifiées, file dans PostgreSQL
sauvegarde     → chaque heure, copie chiffrée hors du serveur

santé          chiffrée par l'application, chaque lecture journalisée
rôles          vérifiés par le serveur ; double authentification pour l'argent`,
    },
  },
  {
    id: "job-radar",
    line: "un radar à offres d'emploi.",
    name: "Job Radar",
    kind: "main",
    status: "internal",
    domainLabel: "Veille d'emploi en temps réel",
    screenshotAlt: "Page d'accueil de Job Radar : « Voir l'offre avant tout le monde. »",
    pitch: "Voit une offre d'emploi quelques minutes après sa publication, la note et prépare la candidature.",
    stats: [
      { value: "5 120", label: "sites carrière validés" },
      { value: "1,14 M", label: "offres couvertes" },
      { value: "671", label: "tests unitaires" },
    ],
    tags: ["Node.js", "Extension Chrome et Firefox", "Playwright", "Telegram", "Docker"],
    hood: {
      problem:
        "Une offre met de 2 à 72 heures à arriver sur LinkedIn. À ce moment-là, les premiers candidats sont déjà passés.",
      decision:
        "Interroger l'adresse que la page carrière appelle elle-même, et comparer les identifiants d'offre. Chaque point du score a sa raison affichée. L'extension remplit le formulaire, mais rien n'est jamais envoyé sans moi.",
      codeLabel: "Un passage",
      code: `lecture         environ 1 requête/s par domaine
pré-score       titre + lieu, déterministe
comparaison     sur les identifiants d'offre
enrichissement  seulement si le score peut passer le seuil
alerte          Telegram, avec CV adapté par Carriv sur demande`,
    },
  },
  {
    id: "rempart",
    line: "un scanner qui pense comme un attaquant.",
    name: "Rempart",
    kind: "main",
    status: "open",
    domainLabel: "Scanner de sécurité",
    repo: "https://github.com/Houssam2510/rempart",
    screenshotAlt: "Page GitHub de Rempart : « The security scanner that thinks in attack paths »",
    pitch: "Relie les failles du code, du cloud et de la CI pour montrer le chemin qu'un attaquant prendrait.",
    stats: [
      { value: "319", label: "règles, dans 17 domaines" },
      { value: "99,4", label: "sur 100 au banc d'essai OWASP Python, synthétique" },
      { value: "245", label: "tests" },
    ],
    tags: ["Python", "SAST", "Terraform", "Kubernetes", "OSV, KEV, EPSS", "Serveur MCP"],
    hood: {
      problem:
        "Un scanner classique rend une liste de centaines d'alertes sans dire lesquelles vont ensemble. Personne ne la lit.",
      decision:
        "Construire un graphe des ressources et ne déclarer une chaîne prouvée que si ses pièces sont vraiment reliées. L'outil apprend de chaque tri. Ses limites sont publiées : sur cinq dépôts réels jamais vus, la précision stricte était de 4 %. Elle est à 50 % après correctifs, sur ces mêmes dépôts.",
      codeLabel: "rempart scan .",
      code: `lecture        code · dépendances · secrets · Terraform · Kubernetes · CI · agents IA
intelligence   flux de données · accessibilité · graphe des ressources
agent IA       relit le code, propose un correctif, ne ferme jamais une alerte
sorties        terminal · HTML · SARIF · JSON · MCP`,
    },
  },
  {
    id: "carriv",
    line: "des CV qu'on peut défendre.",
    name: "Carriv",
    kind: "main",
    status: "live",
    domainLabel: "CV et lettres sur mesure",
    url: "https://carriv.com",
    screenshotAlt: "Page d'accueil de Carriv : « Le CV que vous pouvez défendre en entrevue »",
    pitch: "Adapte un CV à une offre en 30 secondes, sans jamais rien inventer.",
    note: "Relié à Job Radar : un CV taillé pour chaque offre repérée.",
    stats: [
      { value: "30 s", label: "par candidature, environ" },
      { value: "10", label: "modèles PDF lisibles par les ATS" },
      { value: "0", label: "expérience inventée" },
    ],
    tags: ["SvelteKit", "TypeScript", "MongoDB", "OpenAI Structured Outputs", "Stripe", "Vercel"],
    hood: {
      problem:
        "Demander à un chatbot de « faire le CV » produit des expériences inventées qui s'effondrent en entretien.",
      decision:
        "Le modèle reformule, réordonne et omet, mais ne fabrique jamais. Le score ATS sort d'une fonction déterministe : recalculé, il donne toujours le même nombre.",
      codeLabel: "POST /api/generate",
      code: `reserveCredit       findOneAndUpdate atomique { credits: { $gte: 1 } } → 402
analyzeJob          Structured Outputs
adaptCVAndLetter    Structured Outputs
scoreATS            matching déterministe, must=2 / nice=1
catch → refundCredit + alerte     jamais payé pour rien`,
    },
  },
  {
    id: "sanade",
    line: "un outil qui compte le vrai temps.",
    name: "Sanade",
    kind: "main",
    status: "live",
    domainLabel: "Temps et priorités, web et mobile",
    url: "https://sanade.app",
    screenshotAlt: "Page d'accueil de Sanade : « Il te reste 3 h 20. Pas huit heures. »",
    pitch: "Compte les heures où tu peux vraiment agir, et en tire deux ou trois objectifs tenables.",
    stats: [
      { value: "1 020", label: "tests" },
      { value: "94 %", label: "du domaine couvert" },
      { value: "2", label: "applications, un seul cœur" },
    ],
    tags: ["Next.js 16", "Expo", "tRPC", "Prisma", "PostgreSQL", "Turborepo"],
    hood: {
      problem:
        "Les trackers affichent l'écart entre le prévu et le fait pendant des mois, sans jamais rien en faire.",
      decision:
        "Faits contre projections : tout calcul stocké est jetable et recalculable. Un test d'architecture interdit qu'un fait dépende d'une projection.",
      codeLabel: "Une extraction ne crée jamais de donnée",
      code: `texte brut (FR / darija / arabe)
  → RawNote              stockée telle quelle
  → LLM + schéma Zod strict
  → écran de revue       validation item par item
  → Trackable ou LogEntry`,
    },
  },
  {
    id: "ratchet",
    name: "Ratchet",
    kind: "other",
    status: "open",
    domainLabel: "Cryptographie",
    repo: "https://github.com/Houssam2510/e2ee-messenger-protocol",
    pitch:
      "Le protocole de Signal, réimplémenté (X3DH et Double Ratchet) : même un serveur compromis ne lit rien. Réutilisé dans Yamor, une messagerie privée.",
    tags: ["TypeScript", "WebCrypto", "91 tests"],
  },
  {
    id: "cspm-lite",
    name: "CSPM-Lite",
    kind: "other",
    status: "open",
    domainLabel: "Sécurité AWS",
    repo: "https://github.com/Houssam2510/cspm-lite",
    pitch: "Vérifie un compte AWS contre les règles CIS et bloque le déploiement en cas de faille critique. L'ancêtre de Rempart.",
    tags: ["Python", "boto3", "CIS"],
  },
  {
    id: "studylumina",
    name: "StudyLumina",
    kind: "other",
    status: "closed",
    domainLabel: "Éducation",
    pitch:
      "Dit à un étudiant s'il est prêt pour son examen, chapitre par chapitre, à partir de ses propres cours.",
    tags: ["Next.js", "pgvector", "RAG hybride"],
  },
];
