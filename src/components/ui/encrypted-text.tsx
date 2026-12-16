"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";

type EncryptedTextProps = {
  text: string;
  className?: string;
  revealDelayMs?: number;
  flipDelayMs?: number;
  charset?: string;
  encryptedClassName?: string;
  revealedClassName?: string;
};

const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&?";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function scramble(text: string, charset: string, revealed: number) {
  return Array.from(text, (character, index) =>
    index < revealed || /\s/.test(character)
      ? character
      : charset[Math.floor(Math.random() * charset.length)] ?? character,
  );
}

export function EncryptedText({
  text,
  className,
  revealDelayMs = 50,
  flipDelayMs = 50,
  charset = DEFAULT_CHARSET,
  encryptedClassName,
  revealedClassName,
}: EncryptedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(() => Array.from(text));
  const [revealed, setRevealed] = useState(text.length);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia(REDUCED_MOTION).matches || !charset.length) return;

    let frame = 0;
    let lastFlip = 0;
    let started = 0;

    const update = (now: number) => {
      const count = Math.min(text.length, Math.floor((now - started) / Math.max(1, revealDelayMs)));
      if (count === text.length) {
        setDisplay(Array.from(text));
        setRevealed(count);
        return;
      }
      if (now - lastFlip >= flipDelayMs) {
        setDisplay(scramble(text, charset, count));
        lastFlip = now;
      }
      setRevealed(count);
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame((now) => {
      started = now;
      setDisplay(scramble(text, charset, 0));
      setRevealed(0);
      frame = requestAnimationFrame(update);
    });

    const query = window.matchMedia(REDUCED_MOTION);
    const stopForReducedMotion = () => {
      if (!query.matches) return;
      cancelAnimationFrame(frame);
      setDisplay(Array.from(text));
      setRevealed(text.length);
    };
    query.addEventListener("change", stopForReducedMotion);
    return () => {
      cancelAnimationFrame(frame);
      query.removeEventListener("change", stopForReducedMotion);
    };
  }, [inView, text, charset, revealDelayMs, flipDelayMs]);

  const parts = text.split(/(\s+)/);
  return (
    <span
      ref={ref}
      className={cn(className)}
      role="text"
      aria-label={text}
    >
      {parts.map((part, partIndex) => {
        const start = parts.slice(0, partIndex).join("").length;
        if (/^\s+$/.test(part)) return part;
        return <span key={`${partIndex}-${part}`} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(part).map((character, index) => {
            const position = start + index;
            return <span key={position} className="relative inline-block align-baseline">
              <span className="invisible">{character}</span>
              <span className={cn("absolute inset-0 text-center", position < revealed ? revealedClassName : encryptedClassName)}>{display[position] ?? character}</span>
            </span>;
          })}
        </span>;
      })}
    </span>
  );
}
