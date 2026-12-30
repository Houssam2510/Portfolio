<div align="center">

<img src="src/app/icon.svg" alt="Houssam Nadir" width="72" />

# Portfolio — Houssam Nadir

### Une page, deux langues, zéro framework CSS

**Le code de [houssam-nadir.me](https://houssam-nadir.me) : une page statique bilingue, dont tout le contenu vit dans deux fichiers et toute la couleur dans des tokens CSS.**

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![CSS](https://img.shields.io/badge/CSS-aucun%20framework-264de4?logo=css3&logoColor=white)](src/app/globals.css)
[![i18n](https://img.shields.io/badge/i18n-FR%20%2F%20EN-44528a)](src/i18n/config.ts)

**[houssam-nadir.me](https://houssam-nadir.me)** · [🇫🇷 Français](#-français) · [🇬🇧 English](#-english)

</div>

---

<details open>
<summary><h2 id="-français">&nbsp;🇫🇷&nbsp;&nbsp;Français</h2></summary>

<br/>

## Le parti pris

Un portfolio est un produit dont le contenu change bien plus souvent que le code. Celui-ci est donc construit autour d'une seule contrainte : **modifier le portfolio ne doit jamais vouloir dire toucher à un composant.**

| Décision | Ce que ça donne |
| --- | --- |
| 📝 **Le contenu est une donnée** | Projets, principes, stack, parcours, contact : tout est dans [`src/data/`](src/data/), typé. Mettre le portfolio à jour = éditer `content.fr.ts` / `content.en.ts` (et `cases.*.ts`). Aucun texte en dur dans un composant. |
| 🎨 **Aucun framework CSS** | Les tokens de design sont des propriétés CSS personnalisées dans [`src/app/globals.css`](src/app/globals.css), déclinées en thème clair **et** sombre. Rien à purger, rien à configurer. |
| 🎨 **La couleur appartient aux projets** | Chaque projet a son monde (`[data-project]` dans `globals.css`) : l'ouverture, sa section, sa démo, les outils et le repère de l'en-tête prennent sa couleur. Des aplats, ni halo ni dégradé décoratif. |
| 🕹 **Une démo par projet** | On pointe des présences, on règle un radar, on coupe un chemin d'attaque ([`src/components/demos/`](src/components/demos/)). Données fictives. Le mouvement s'arrête si le visiteur demande moins d'animations. |
| 🖥 **La page entière au survol** | S'arrêter sur un projet agrandit son écran et déroule sa vraie page, section par section, avec son nom et son adresse ([`Screen.tsx`](src/components/Screen.tsx)). Sur téléphone, c'est la version mobile du site qui défile, toute seule. |
| 🌍 **Deux langues, deux URLs** | La racine ne sert aucune page : chaque langue vit sous son préfixe (`/fr`, `/en`) pour avoir une URL partageable et un `hreflang` propre. Le middleware négocie l'`Accept-Language` du visiteur, français par défaut. `sitemap.ts` déclare chaque page comme la traduction de l'autre. |
| ⚡ **Statique** | Rendu statique, aucune base, aucune API. `opengraph-image.tsx`, `robots.ts` et `sitemap.ts` sont générés à la construction. |

## Les sections, dans l'ordre

`Hero` → `CaseStudies` → `Thesis` → `Skills` → `Timeline` → `Contact`

Par-dessus : une étagère d'écrans que le curseur parcourt, une **palette de commandes** (⌘K) pour sauter d'une section à l'autre, un bouton de thème, et une révélation au scroll.

## 🛠 Stack

| Couche | Technologie |
| --- | --- |
| **Framework** | Next.js 16 (App Router) · React 19 · TypeScript strict |
| **Styles** | CSS pur — tokens, thèmes clair/sombre, **pas** de Tailwind ni de CSS-in-JS |
| **Polices** | `next/font/google` — Mona Sans (tout le texte ; sa largeur variable sert aux titres et aux outils), JetBrains Mono (code) |
| **Animation** | CSS et SVG, aucune bibliothèque |
| **i18n** | Middleware maison (`/fr`, `/en`), négociation `Accept-Language`, `hreflang` dans le sitemap |
| **SEO** | `opengraph-image.tsx` généré, `robots.ts`, `sitemap.ts`, URL canonique |
| **Sécurité** | CSP déclarée dans `next.config.ts` |

## 🚀 Démarrer

```bash
git clone https://github.com/Houssam2510/Portfolio.git
cd Portfolio
npm install

npm run dev        # http://localhost:3000 → redirige vers /fr ou /en
npm run build      # build de production
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## 📁 Structure

```
src/
├── app/
│   ├── [locale]/          layout, page, HomeClient, opengraph-image.tsx
│   ├── globals.css        tous les styles et tokens (clair + sombre)
│   ├── icon.svg
│   ├── robots.ts          sitemap.ts
├── components/
│   ├── …                  en-tête, étagère, projet, démos, palette de commandes
│   └── sections/          Hero, CaseStudies, Thesis, Skills, Timeline, Contact
├── data/
│   ├── content.fr.ts      ← LE fichier à éditer (et son jumeau .en.ts)
│   ├── cases.fr.ts        ← les projets (et cases.en.ts)
│   └── types.ts
├── hooks/                 thème, suivi du défilement, saut d'ancre
├── i18n/                  config des locales + ContentProvider
├── lib/                   URL du site, captures des produits
└── middleware.ts          négociation de langue, redirection de la racine
```

## Configuration

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site : URL canonique, métadonnées OpenGraph, `robots.txt`, `sitemap.xml`. À définir dans l'environnement de déploiement — sans elle, ces URLs pointent vers `http://localhost:3000`. |

## Points connus

Deux compromis assumés, documentés plutôt que tus :

- **Les captures des produits sont figées** dans [`src/assets/full/`](src/assets/full/) (pages entières) et [`src/assets/shots/`](src/assets/shots/) (le haut) : elles ne suivent pas les sites en direct. Quand un produit change d'apparence, il faut les reprendre (page entière en WebP de 2400 px de large, coupée en morceaux de 3000 px, haut en JPEG 2400 × 1440 ; versions téléphone `m*.webp` et `-m.jpg` en 1170 px, données de démonstration seulement).
- **La CSP autorise `'unsafe-inline'`** pour les scripts et les styles, parce que le thème est appliqué par un script inline avant le premier paint et que la mise en forme repose sur des attributs `style`. Sortir les styles inline vers des CSS Modules permettrait de resserrer cette directive.

</details>

<details>
<summary><h2 id="-english">&nbsp;🇬🇧&nbsp;&nbsp;English</h2></summary>

<br/>

## The premise

A portfolio is a product whose content changes far more often than its code. So this one is built around a single constraint: **updating the portfolio must never mean touching a component.**

| Decision | What it buys |
| --- | --- |
| 📝 **Content is data** | Projects, principles, stack, timeline, contact: all of it lives in [`src/data/`](src/data/), typed. Updating the portfolio = editing `content.fr.ts` / `content.en.ts` (and `cases.*.ts`). No copy is hard-coded in a component. |
| 🎨 **No CSS framework** | Design tokens are custom CSS properties in [`src/app/globals.css`](src/app/globals.css), defined for light **and** dark. Nothing to purge, nothing to configure. |
| 🎨 **Colour belongs to the projects** | Each project has its own world (`[data-project]` in `globals.css`): the opening, its section, its demo, the tools and the header marker all take its colour. Flat colour, no glow and no decorative gradient. |
| 🕹 **One demo per project** | Check members in, tune a radar, cut an attack path ([`src/components/demos/`](src/components/demos/)). Fictional data. Motion stops when the visitor asks for less of it. |
| 🖥 **The whole page on hover** | Resting on a project enlarges its screen and plays its real page, section by section, with its name and address ([`Screen.tsx`](src/components/Screen.tsx)). On a phone, the site's mobile version plays by itself. |
| 🌍 **Two languages, two URLs** | The root serves no page: each language lives under its own prefix (`/fr`, `/en`) so the URL is shareable and `hreflang` is clean. The middleware negotiates the visitor's `Accept-Language`, defaulting to French. `sitemap.ts` declares each page as the other's translation. |
| ⚡ **Static** | Statically rendered, no database, no API. `opengraph-image.tsx`, `robots.ts` and `sitemap.ts` are generated at build time. |

## The sections, in order

`Hero` → `CaseStudies` → `Thesis` → `Skills` → `Timeline` → `Contact`

On top of them: a shelf of screens the cursor browses, a **command palette** (⌘K) to jump between sections, a theme toggle, and scroll-triggered reveals.

## 🛠 Tech stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16 (App Router) · React 19 · strict TypeScript |
| **Styling** | Plain CSS — tokens, light/dark themes, **no** Tailwind, no CSS-in-JS |
| **Fonts** | `next/font/google` — Mona Sans (all text; its variable width drives the headings and the tools), JetBrains Mono (code) |
| **Animation** | CSS and SVG, no library |
| **i18n** | Hand-rolled middleware (`/fr`, `/en`), `Accept-Language` negotiation, `hreflang` in the sitemap |
| **SEO** | Generated `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, canonical URL |
| **Security** | CSP declared in `next.config.ts` |

## 🚀 Getting started

```bash
git clone https://github.com/Houssam2510/Portfolio.git
cd Portfolio
npm install

npm run dev        # http://localhost:3000 → redirects to /fr or /en
npm run build      # production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## 📁 Project structure

```
src/
├── app/
│   ├── [locale]/          layout, page, HomeClient, opengraph-image.tsx
│   ├── globals.css        every style and token (light + dark)
│   ├── icon.svg
│   ├── robots.ts          sitemap.ts
├── components/
│   ├── …                  header, shelf, project, demos, command palette
│   └── sections/          Hero, CaseStudies, Thesis, Skills, Timeline, Contact
├── data/
│   ├── content.fr.ts      ← THE file to edit (and its .en.ts twin)
│   ├── cases.fr.ts        ← the projects (and cases.en.ts)
│   └── types.ts
├── hooks/                 theme, scroll tracking, anchor jump
├── i18n/                  locale config + ContentProvider
├── lib/                   site URL, product screenshots
└── middleware.ts          language negotiation, root redirect
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The site's public URL: canonical link, OpenGraph metadata, `robots.txt`, `sitemap.xml`. Set it in the deployment environment — without it, those URLs point at `http://localhost:3000`. |

## Known trade-offs

Two deliberate compromises, documented rather than hidden:

- **Product screenshots are frozen** in [`src/assets/full/`](src/assets/full/) (whole pages) and [`src/assets/shots/`](src/assets/shots/) (the top): they do not follow the live sites. When a product changes its look, retake them (whole page as 2400 px wide WebP, cut into 3000 px parts, top as a 2400 × 1440 JPEG; phone versions `m*.webp` and `-m.jpg` at 1170 px, demo data only).
- **The CSP allows `'unsafe-inline'`** for scripts and styles, because the theme is applied by an inline script before first paint and the layout relies on `style` attributes. Moving inline styles to CSS Modules would let that directive be tightened.

</details>

---

<div align="center">

<sub>© Houssam Nadir — génie informatique, Polytechnique Montréal.</sub>

</div>
