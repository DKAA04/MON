"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const languages = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "nl", label: "NL", name: "Nederlands" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "es", label: "ES", name: "Español" },
  { code: "fi", label: "FI", name: "Suomi" },
];

export function LanguageMenu({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname() || "/";
  const sourceUrl = encodeURIComponent(
    `https://mind-over-numb.nadia-haririan.chatgpt.site${pathname}`,
  );

  const languageLinks = (
    <>
      <Link href={pathname} hrefLang="en">EN <span>English</span></Link>
      {languages.map((language) => (
        <a
          href={`https://translate.google.com/translate?sl=en&tl=${language.code}&u=${sourceUrl}`}
          hrefLang={language.code}
          key={language.code}
        >
          {language.label} <span>{language.name}</span>
        </a>
      ))}
    </>
  );

  if (mobile) {
    return (
      <nav className="language-menu-mobile" aria-label="Choose language">
        <p>Language</p>
        <div className="language-menu-mobile-links">{languageLinks}</div>
      </nav>
    );
  }

  return (
    <details className="language-menu">
      <summary>EN<span className="sr-only">, choose language</span></summary>
      <div className="language-menu-list">{languageLinks}</div>
    </details>
  );
}
