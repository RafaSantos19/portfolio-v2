"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { navigation } from "@/config/navigation";
import { localePath, type Locale } from "@/i18n/config";
import styles from "./site-header.module.css";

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

function navItems({ locale, labels, pathname, onNavigate }: NavigationProps & {
  pathname: string;
  onNavigate?: () => void;
}) {
  return navigation.map(({ id, href }) => {
    const path = localePath(locale, href);
    const active = href ? pathname === path || pathname.startsWith(`${path}/`) : pathname === path;
    return <Link key={id} href={path} aria-current={active ? "page" : undefined}
      onClick={onNavigate}>{labels[id]}</Link>;
  });
}

export function NavigationLinks({ locale, label, labels }: NavigationProps) {
  const pathname = usePathname();
  return <nav className={styles.nav} aria-label={label}>
    {navItems({ locale, label, labels, pathname })}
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
      <button ref={toggleRef} className={styles.menuToggle} type="button"
        aria-label={isOpen ? closeLabel : openLabel} aria-expanded={isOpen} aria-controls="mobile-navigation"
        onClick={() => setOpenPath(isOpen ? null : pathname)} onKeyDown={closeOnEscape}>
        <span className={styles.menuLine} aria-hidden="true" />
        <span className={styles.menuLine} aria-hidden="true" />
        <span className={styles.menuLine} aria-hidden="true" />
      </button>
      <nav ref={navRef} id="mobile-navigation"
        className={`${styles.nav} ${styles.mobileNav} ${isOpen ? styles.mobileNavOpen : ""}`}
        aria-label={label} onKeyDown={closeOnEscape}>
        {navItems({ locale, label, labels, pathname, onNavigate: () => setOpenPath(null) })}
        <a className={styles.mobileContact} href={contact.href} onClick={() => setOpenPath(null)}>
          {contact.label}<span aria-hidden="true">↗</span>
        </a>
      </nav>
    </>
  );
}
