"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { textAlex } from "@/lib/homepage-contact";
import { PRIMARY_NAV } from "@/lib/homepage-sections";

const workRoutes = new Set(["/services", "/ai-mentoring", "/custom-ai-provisioning", "/audit", "/speaking", "/intake/digital-identity"]);

export default function Header() {
  const path = usePathname();
  const mobile = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [path]);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (mobile.current?.open && !mobile.current.contains(event.target as Node)) mobile.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !mobile.current?.open) return;
      mobile.current.open = false;
      trigger.current?.focus();
    };
    const resize = window.matchMedia("(min-width: 880px)");
    const onResize = () => { if (resize.matches && mobile.current) mobile.current.open = false; };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    resize.addEventListener?.("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
      resize.removeEventListener?.("change", onResize);
    };
  }, []);

  const links = (close = false) => PRIMARY_NAV.map(({ href, label }) => (
    <a key={href} href={href} aria-current={path === href ? "page" : `${path}${hash}` === href || (label === "Work with me" && (workRoutes.has(path) || path.startsWith("/services/"))) || (label === "Ideas" && path.startsWith("/concepts/")) ? "location" : undefined} onClick={close ? () => { if (mobile.current) mobile.current.open = false; } : undefined}>{label}</a>
  ));

  return (
    <header className="af-header af-shell">
      <div className="af-wrap af-header-inner">
        <a className="af-brand" href="/" aria-current={path === "/" ? "page" : undefined}>The Armchair Futurist</a>
        <nav className="af-nav" aria-label="Primary">{links()}</nav>
        <div className="af-header-end">
          <a className="af-header-cta" href={textAlex} aria-label="Text Alex on WhatsApp" data-af-action="text_alex" data-af-location="header" target="_blank" rel="noopener noreferrer">Text Alex <ArrowUpRight size={16} aria-hidden="true" /></a>
          <details className="af-mobile-nav" ref={mobile}>
            <summary ref={trigger}><Menu size={20} aria-hidden="true" /><span className="af-sr">Menu</span></summary>
            <nav className="af-mobile-links" aria-label="Mobile primary">
              {links(true)}
              <a href="/assessment" data-af-action="assessment_start" data-af-location="mobile_menu">Take the free assessment</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
