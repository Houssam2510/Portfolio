"use client";

import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RevealEngine from "@/components/RevealEngine";
import CaseStudies from "@/components/sections/CaseStudies";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Thesis from "@/components/sections/Thesis";
import Timeline from "@/components/sections/Timeline";
import type { Content } from "@/data/types";
import { useScrollChrome } from "@/hooks/useScrollChrome";
import { useSmoothJump } from "@/hooks/useSmoothJump";
import { useTheme } from "@/hooks/useTheme";
import { ContentProvider } from "@/i18n/ContentProvider";
import type { Locale } from "@/i18n/config";

export default function HomeClient({ content, locale }: { content: Content; locale: Locale }) {
  const { theme, toggleTheme } = useTheme();
  useScrollChrome();
  useSmoothJump();

  return (
    <ContentProvider value={{ content, locale }}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main id="contenu">
        <Hero />
        <CaseStudies />
        <Thesis />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <Footer />
      <RevealEngine />
      <CommandPalette />
    </ContentProvider>
  );
}
