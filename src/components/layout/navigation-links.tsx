"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { navigation } from "@/config/navigation";
import { localePath, type Locale } from "@/i18n/config";

type NavigationProps = {
  locale: Locale;
  label: string;
  labels: Record<(typeof navigation)[number]["id"], string>;
};

type MobileNavigationProps = NavigationProps & {
  openLabel: string;
  closeLabel: string;
  contact: { href: string; label: string };
};

function navItems({ locale, labels, pathname, onNavigate, onHighlight }: NavigationProps & {
  pathname: string;
  onNavigate?: () => void;
  onHighlight?: (link: HTMLAnchorElement) => void;
}) {
  return navigation.map(({ id, href }) => {
    const path = localePath(locale, href);
    const active = href ? pathname === path || pathname.startsWith(`${path}/`) : pathname === path;
    return <Link key={id} href={path} aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      onPointerEnter={(event) => onHighlight?.(event.currentTarget)}
      onFocus={(event) => onHighlight?.(event.currentTarget)}>{labels[id]}</Link>;
  });
}

export function NavigationLinks({ locale, label, labels }: NavigationProps) {
  const pathname = usePathname();
  const [highlight, setHighlight] = useState<{ left: number; width: number } | null>(null);
  const [highlightVisible, setHighlightVisible] = useState(false);

  function showHighlight(link: HTMLAnchorElement) {
    setHighlight({ left: link.offsetLeft, width: link.offsetWidth });
    setHighlightVisible(true);
  }

  return <nav className="site-header__nav" aria-label={label}
    onPointerLeave={(event) => {
      const focusedLink = event.currentTarget.querySelector<HTMLAnchorElement>("a:focus");
      if (focusedLink) showHighlight(focusedLink);
      else setHighlightVisible(false);
    }}
    onBlur={(event) => {
      if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
        const hoveredLink = event.currentTarget.querySelector<HTMLAnchorElement>("a:hover");
        if (hoveredLink) showHighlight(hoveredLink);
        else if (!event.currentTarget.matches(":hover")) setHighlightVisible(false);
      }
    }}>
    {highlight && <span className={`site-header__hoverPill ${highlightVisible ? "site-header__hoverPillVisible" : ""}`}
      style={{ width: highlight.width, transform: `translateX(${highlight.left}px)` }} aria-hidden="true" />}
    {navItems({ locale, label, labels, pathname, onHighlight: showHighlight })}
  </nav>;
}

export function MobileNavigation({ locale, label, labels, openLabel, closeLabel, contact }: MobileNavigationProps) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const isOpen = openPath === pathname;

  useEffect(() => {
    if (!isOpen) return;
    function closeOutside(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (!toggleRef.current?.contains(target) && !navRef.current?.contains(target)) setOpenPath(null);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen]);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key === "Escape" && isOpen) {
      setOpenPath(null);
      toggleRef.current?.focus();
    }
  }

  return (
    <>
      <button ref={toggleRef} className="site-header__menuToggle" type="button"
        aria-label={isOpen ? closeLabel : openLabel} aria-expanded={isOpen} aria-controls="mobile-navigation"
        onClick={() => setOpenPath(isOpen ? null : pathname)} onKeyDown={closeOnEscape}>
        <span className="site-header__menuLine" aria-hidden="true" />
        <span className="site-header__menuLine" aria-hidden="true" />
        <span className="site-header__menuLine" aria-hidden="true" />
      </button>
      <nav ref={navRef} id="mobile-navigation"
        className={`site-header__nav site-header__mobileNav ${isOpen ? "site-header__mobileNavOpen" : ""}`}
        aria-label={label} onKeyDown={closeOnEscape}>
        {navItems({ locale, label, labels, pathname, onNavigate: () => setOpenPath(null) })}
        <a className="site-header__mobileContact" href={contact.href} onClick={() => setOpenPath(null)}>
          {contact.label}<span aria-hidden="true">↗</span>
        </a>
      </nav>
    </>
  );
}
