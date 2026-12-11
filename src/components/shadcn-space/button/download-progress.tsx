"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, DownloadIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DownloadState = "idle" | "downloading" | "done" | "error";
const DOWNLOAD_REVEAL_MS = 900;

type DownloadLabels = {
  download: string;
  preparing: string;
  downloading: string;
  ready: string;
  retry: string;
  cancel: string;
};

export function DownloadProgressButton({
  href,
  labels,
  className,
}: {
  href: string;
  labels: DownloadLabels;
  className?: string;
}) {
  const [state, setState] = useState<DownloadState>("idle");
  const [progress, setProgress] = useState<number | null>(null);
  const requestRef = useRef<XMLHttpRequest | null>(null);
  const revealTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (requestRef.current) {
        requestRef.current.onabort = null;
        requestRef.current.abort();
      }
      if (revealTimerRef.current !== null) window.clearTimeout(revealTimerRef.current);
    };
  }, []);

  function start() {
    if (requestRef.current || revealTimerRef.current !== null) return;

    const request = new XMLHttpRequest();
    requestRef.current = request;
    setProgress(null);
    setState("downloading");

    request.open("GET", href);
    request.responseType = "blob";
    request.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        setProgress(Math.min(100, Math.round((event.loaded / event.total) * 100)));
      }
    };
    request.onload = () => {
      requestRef.current = null;
      if (request.status < 200 || request.status >= 300 || !(request.response instanceof Blob)) {
        setState("error");
        return;
      }

      setProgress(100);
      revealTimerRef.current = window.setTimeout(() => {
        revealTimerRef.current = null;
        const url = URL.createObjectURL(request.response);
        const link = document.createElement("a");
        link.href = url;
        link.download = href.split("/").pop() || "curriculo.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        setState("done");
      }, DOWNLOAD_REVEAL_MS);
    };
    request.onerror = () => {
      requestRef.current = null;
      setState("error");
    };
    request.onabort = () => {
      requestRef.current = null;
      setProgress(null);
      setState("idle");
    };
    request.send();
  }

  function cancel() {
    if (requestRef.current) {
      requestRef.current.abort();
    } else if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
      setProgress(null);
      setState("idle");
    }
  }

  return (
    <span className="inline-flex max-w-full items-center gap-2">
      <Button
        variant="portfolioOutline"
        size="portfolio"
        className={cn("home__heroButton home__resumeButton relative min-w-48 overflow-hidden", className)}
        onClick={state === "downloading" ? undefined : start}
        aria-busy={state === "downloading"}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0 left-0 bg-primary/15 transition-[width,opacity] duration-500 motion-reduce:transition-none",
            state === "idle" || state === "error" ? "opacity-0" : "opacity-100",
          )}
          style={{ width: `${progress ?? 0}%` }}
        />
        <span className="relative flex items-center gap-2" aria-live="polite">
          {state === "idle" && <><DownloadIcon className="home__downloadIcon" aria-hidden="true" />{labels.download}</>}
          {state === "downloading" && (progress === null ? labels.preparing : <><span className="tabular-nums" aria-hidden="true">{progress}%</span>{labels.downloading}</>)}
          {state === "done" && <><CheckIcon aria-hidden="true" />{labels.ready}</>}
          {state === "error" && <><XIcon aria-hidden="true" />{labels.retry}</>}
        </span>
      </Button>
      {state === "downloading" && (
        <Button variant="ghost" size="icon" className="size-12 shrink-0 rounded-full" onClick={cancel} aria-label={labels.cancel}>
          <XIcon aria-hidden="true" />
        </Button>
      )}
    </span>
  );
}
