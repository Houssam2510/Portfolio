"use client";

import { useState } from "react";
import Kinetic from "@/components/Kinetic";
import { Arrow } from "@/components/Project";
import { contact } from "@/data";
import { useContent } from "@/i18n/ContentProvider";

export default function Contact() {
  const c = useContent().content.contactSection;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers refusé : l'adresse reste affichée et cliquable.
    }
  };

  return (
    <section id="contact" className="band-ink contact">
      <div className="wrap">
        <h2>
          <Kinetic text={c.title} />
        </h2>
        <p>{c.body}</p>
        <div className="contact-row">
          <a href={`mailto:${contact.email}`} className="contact-mail">
            {contact.email}
          </a>
          <button type="button" onClick={copy}>
            <span aria-live="polite">{copied ? c.copied : c.copy}</span>
          </button>
          <a href={contact.linkedin} target="_blank" rel="noopener">
            LinkedIn <Arrow />
          </a>
          <a href={contact.github} target="_blank" rel="noopener">
            GitHub <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
