"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./editorial";
import { LanguageMenu } from "./LanguageMenu";
import { ModeSwitch } from "./mode/ModeSwitch";

export const primaryLinks = [
  { href: "/about", label: "Who we are", match: ["/about"] },
  { href: "/events", label: "What’s on", match: ["/events"] },
  { href: "/programs", label: "What we do", match: ["/programs"] },
  { href: "/journal", label: "Journal", match: ["/journal", "/artblossom"] },
  { href: "/contact", label: "Join us", match: ["/contact"] },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const page = document.querySelectorAll<HTMLElement>("main, .site-footer");
    page.forEach((element) => (element.inert = true));
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    return () => {
      page.forEach((element) => (element.inert = false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const current = (match: string[]) =>
    match.some((path) => pathname === path || pathname.startsWith(`${path}/`)) ? "page" : undefined;

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header-bar">
        <Link className="header-brand" href="/" aria-label="Mind Over Numb home" onClick={closeMenu}>
          <Logo />
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          {primaryLinks.map((link) => (
            <Link href={link.href} aria-current={current(link.match)} key={link.href}>{link.label}</Link>
          ))}
        </nav>
        <ModeSwitch className="header-mode" />
        <LanguageMenu />
        <button
          ref={toggleRef}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span className="menu-toggle-lines" aria-hidden="true" />
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>
      <div
        className={`menu-panel${menuOpen ? " is-open" : ""}`}
        id="mobile-navigation"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) closeMenu();
        }}
      >
        <nav aria-label="Mobile navigation">
          {primaryLinks.map((link, index) => (
            <Link href={link.href} aria-current={current(link.match)} key={link.href}>
              <span aria-hidden="true">0{index + 1}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="menu-panel-mode">
          <p className="label">Your experience</p>
          <ModeSwitch className="mode-switch-large" />
        </div>
        <Link className="button" href="/events">Find your next experience</Link>
        <LanguageMenu mobile />
      </div>
    </header>
  );
}
