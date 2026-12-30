import type { NextConfig } from "next";

/**
 * En-têtes de sécurité.
 *
 * La CSP autorise 'unsafe-inline' pour les scripts et les styles : le thème est
 * appliqué par un script inline avant le premier paint, et la mise en forme
 * repose sur des attributs style. Elle garde malgré tout sa valeur en
 * restreignant les origines (aucun script, iframe ou requête vers un tiers non
 * listé). Les polices sont auto-hébergées par next/font, d'où font-src 'self'.
 */
// React a besoin de eval() en développement (reconstruction des piles d'appel).
// Il ne l'utilise jamais en production, où la directive reste stricte.
const devEval = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${devEval}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // 90 : les pages des projets sont faites de petit texte, 75 le brouille.
  images: { qualities: [75, 90] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
