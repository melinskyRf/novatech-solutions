import { useRouter, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Priority-based route prefetching.
 *
 * Strategy:
 * 1. Determine the most-likely-next route given the current pathname
 *    (heuristic graph below).
 * 2. Prefetch that route immediately on idle (highest priority).
 * 3. Prefetch the remaining routes during subsequent idle slots.
 *
 * Combined with `defaultPreload: "intent"` (hover) and `preload="viewport"`
 * on visible nav links, this gives a 3-tier prefetch system:
 *   - viewport: links currently rendered are prefetched on mount
 *   - priority: most-likely-next route is prefetched on idle
 *   - intent:   any link prefetches on hover/touch as a final fallback
 */

const ALL_ROUTES = ["/", "/about", "/help", "/duvidas"] as const;
type RoutePath = (typeof ALL_ROUTES)[number];

// Heuristic: from each route, which is the most likely next destination,
// followed by the rest in descending priority.
const PRIORITY_GRAPH: Record<RoutePath, RoutePath[]> = {
  "/": ["/about", "/help", "/duvidas"],
  "/about": ["/help", "/duvidas", "/"],
  "/help": ["/duvidas", "/about", "/"],
  "/duvidas": ["/help", "/about", "/"],
};

function whenIdle(cb: () => void, timeout = 1500) {
  if (typeof window === "undefined") return () => {};
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(cb, 200);
  return () => window.clearTimeout(id);
}

export function RoutePrefetcher() {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    // Skip on slow connections to respect user data.
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData) return;
    if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return;

    const current = (ALL_ROUTES as readonly string[]).includes(pathname)
      ? (pathname as RoutePath)
      : "/";
    const queue = PRIORITY_GRAPH[current];
    const cancels: Array<() => void> = [];

    queue.forEach((to, index) => {
      // Stagger by priority: earlier entries get earlier idle slots.
      const cancel = whenIdle(() => {
        // preloadRoute is a no-op if already cached.
        router.preloadRoute({ to }).catch(() => {});
      }, 1500 + index * 400);
      cancels.push(cancel);
    });

    return () => cancels.forEach((c) => c());
  }, [pathname, router]);

  return null;
}