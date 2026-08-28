"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

let cached: MediaQueryList | null = null;

function motionQuery() {
  cached ??= window.matchMedia(QUERY);
  return cached;
}

function subscribe(onChange: () => void) {
  const query = motionQuery();
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot() {
  return motionQuery().matches;
}

// The server cannot know the user's motion preference, so it renders the
// still state and lets hydration turn autoplay on.
function getServerSnapshot() {
  return true;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * True while the element crosses the middle band of the viewport. Stacked
 * blocks never share that band, so it also keeps two carousels on the same
 * page from running at the same time.
 */
export function useInViewCenter(ref: RefObject<Element | null>) {
  const [centered, setCentered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setCentered(entry.isIntersecting),
      { rootMargin: "-45% 0px -45% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return centered;
}

/**
 * Steps through an ordered set on a timer. Reduced motion switches it off
 * entirely; `paused` covers everything else that should hold the timer, and
 * changing `delay` restarts the current step.
 */
export function useAutoplay({
  delay,
  paused = false,
  onAdvance,
}: {
  delay: number;
  paused?: boolean;
  onAdvance: () => void;
}) {
  const reduced = usePrefersReducedMotion();
  const advance = useRef(onAdvance);
  const running = !reduced && !paused;

  useEffect(() => {
    advance.current = onAdvance;
  });

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => advance.current(), delay);
    return () => window.clearInterval(timer);
  }, [running, delay]);

  return running;
}
