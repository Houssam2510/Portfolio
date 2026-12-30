import { ImageResponse } from "next/og";
import { getContent } from "@/data";
import { isLocale, locales } from "@/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const size = { width: 1200, height: 630 };

// En dur : ImageResponse ne résout pas les variables CSS.
const PROJECTS = [
  { name: "Tatami", bg: "#17181b", fg: "#ffffff" },
  { name: "Job Radar", bg: "#c23c1c", fg: "#ffffff" },
  { name: "Rempart", bg: "#1b1636", fg: "#ffffff" },
  { name: "Carriv", bg: "#efdccb", fg: "#3a1c0b" },
  { name: "Sanade", bg: "#1f5a40", fg: "#ffffff" },
];

/**
 * Le texte alternatif doit suivre la langue de la page. Un `export const alt`
 * est figé au niveau du module ; generateImageMetadata reçoit params et permet
 * donc de le traduire.
 */
export async function generateImageMetadata({
  params,
}: {
  params: { locale: string } | Promise<{ locale: string }>;
}) {
  // Selon le contexte de build, Next passe params directement ou sous forme
  // de promesse : on accepte les deux plutôt que de supposer.
  const resolved = await params;
  const locale = isLocale(resolved?.locale) ? resolved.locale : "fr";
  return [{ id: locale, alt: getContent(locale).meta.ogAlt, size, contentType: "image/png" }];
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = getContent(isLocale(locale) ? locale : "fr");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f6f4",
          color: "#141416",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 72px 0" }}>
          <div style={{ fontSize: 68, letterSpacing: -2.5 }}>Houssam Nadir</div>
          <div style={{ fontSize: 36, marginTop: 20, color: "#5c5c60" }}>{c.meta.ogRole}</div>
          <div style={{ fontSize: 36, marginTop: 6, color: "#5c5c60" }}>{c.meta.ogLine}</div>
        </div>
        <div style={{ display: "flex", height: 250, width: 1200 }}>
          {PROJECTS.map((p) => (
            <div
              key={p.name}
              style={{
                display: "flex",
                flex: 1,
                alignItems: "flex-end",
                padding: "26px 28px",
                background: p.bg,
                color: p.fg,
                fontSize: 32,
              }}
            >
              {p.name}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
