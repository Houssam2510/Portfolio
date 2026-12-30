"use client";

import { contact } from "@/data";
import { useContent } from "@/i18n/ContentProvider";

export default function Footer() {
  const { content } = useContent();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>{content.ui.footer}</span>
        <a href={contact.github} target="_blank" rel="noopener">GitHub</a>
        <a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
    </footer>
  );
}
