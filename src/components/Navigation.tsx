"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/portfolio";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Track actual document order, including sections without a navigation item.
    // Navigation order is not necessarily the same as the page's reading order.
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const navIds = new Set(links.map(link => link.href));
    let frame = 0;
    const syncSection = () => {
      let current = "";
      const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 72;
      const readingLine = headerHeight + 48;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) current = `#${section.id}`;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "#contact";
      setActive(navIds.has(current) ? current : "");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; syncSection(); });
    };
    syncSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (open) return;
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!header) return;
    const updateOffset = () => document.documentElement.style.setProperty("--anchor-offset", `${header.getBoundingClientRect().height + 20}px`);
    updateOffset();
    const observer = new ResizeObserver(updateOffset);
    observer.observe(header);
    return () => observer.disconnect();
  }, [open]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function followSection(href: string) {
    setActive(href);
    setOpen(false);
    const section = document.getElementById(href.slice(1));
    if (section) {
      if (!section.hasAttribute("tabindex")) section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    }
  }

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <a href="#top" className="wordmark" aria-label={`${profile.name}, back to top`}>
          <span className="identity-mark" aria-hidden="true"><span /></span>
          <span>Deeptangshu<span className="wordmark-surname"> Paul</span><span className="accent-text">.</span></span>
        </a>
        <button ref={toggleRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <nav id="primary-navigation" aria-label="Main navigation" className={`primary-navigation${open ? " is-open" : ""}`} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggleRef.current) setOpen(false);
        }}>
          {links.map(({ href, label }) => <a key={href} href={href} aria-current={active === href ? "location" : undefined} onClick={() => followSection(href)}>{label}</a>)}
          <a className="resume-link" href={profile.resume}>View résumé<span aria-hidden="true" className="resume-corner" /></a>
        </nav>
      </div>
    </header>
  );
}
