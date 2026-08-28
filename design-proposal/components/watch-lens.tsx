"use client";

import { useEffect, useRef, useState } from "react";
import { CropHandles } from "@/components/crop-frame";

type Box = {
  top: number;
  left: number;
  width: number;
  height: number;
};

function watchTarget(node: EventTarget | null): HTMLElement | null {
  if (!(node instanceof Element)) return null;
  if (node.closest("[data-watch-skip], form")) return null;

  const logo = node.closest("[data-watch-logo]");
  if (logo instanceof HTMLElement) return logo;

  const media = node.closest("img, picture, .eagle-stack");
  if (media instanceof Element) {
    const stack = media.closest(".eagle-stack");
    if (stack instanceof HTMLElement) return stack;
    return media instanceof HTMLElement ? media : null;
  }

  const heading = node.closest("h1, h2");
  return heading instanceof HTMLElement ? heading : null;
}

function readBox(el: HTMLElement): Box | null {
  if (!el.isConnected) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return null;
  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
  };
}

export function WatchLens() {
  const targetRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [box, setBox] = useState<Box | null>(null);

  useEffect(() => {
    const root = document.getElementById("watch-root");
    if (!root) return;

    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!hover.matches) return;

    const observer = new ResizeObserver(() => schedule());

    function paint() {
      rafRef.current = null;
      const el = targetRef.current;
      if (!el) {
        setBox(null);
        return;
      }
      const next = readBox(el);
      if (!next) {
        targetRef.current = null;
        observer.disconnect();
        setBox(null);
        return;
      }
      setBox(next);
    }

    function schedule() {
      if (rafRef.current != null) return;
      rafRef.current = requestAnimationFrame(paint);
    }

    function moveTo(next: HTMLElement | null) {
      if (next === targetRef.current) {
        if (next) schedule();
        return;
      }
      observer.disconnect();
      targetRef.current = next;
      if (!next) {
        setBox(null);
        return;
      }
      observer.observe(next);
      const measured = readBox(next);
      if (!measured) {
        targetRef.current = null;
        setBox(null);
        return;
      }
      setBox(measured);
    }

    function onPointerOver(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      moveTo(watchTarget(event.target));
    }

    function onPointerLeave() {
      moveTo(null);
    }

    function onScrollOrResize() {
      if (targetRef.current) schedule();
    }

    root.addEventListener("pointerover", onPointerOver);
    root.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      root.removeEventListener("pointerover", onPointerOver);
      root.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      observer.disconnect();
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  if (!box) return null;

  return (
    <div
      className="pointer-events-none fixed z-50 border border-line bg-mark/15"
      style={{
        top: box.top,
        left: box.left,
        width: box.width,
        height: box.height,
      }}
      aria-hidden
    >
      <CropHandles />
    </div>
  );
}
