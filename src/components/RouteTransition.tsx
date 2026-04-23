import { useRouterState } from "@tanstack/react-router";
import { memo } from "react";

/**
 * Lightweight top progress bar shown only while a route chunk is being
 * fetched or its loader is running. Memoized + isolated subscription so it
 * does not re-render the rest of the app on every router state change.
 */
export const RouteTransition = memo(function RouteTransition() {
  const isLoading = useRouterState({ select: (s) => s.isLoading || s.isTransitioning });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] overflow-hidden"
      style={{ opacity: isLoading ? 1 : 0, transition: "opacity 200ms ease" }}
    >
      {isLoading && (
        <div className="route-progress-bar h-full w-full bg-gradient-to-r from-transparent via-primary to-accent shadow-[0_0_12px_oklch(0.72_0.22_295_/_0.8)]" />
      )}
    </div>
  );
});