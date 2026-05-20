import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Info, LifeBuoy, HelpCircle, Heart, Tag } from "lucide-react";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import moonLogo from "@/assets/moon-logo.png";

const navItems = [
  { to: "/", label: "Início", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/help", label: "Help", icon: LifeBuoy },
  { to: "/duvidas", label: "Dúvidas", icon: HelpCircle },
  { to: "/precos", label: "Preços", icon: Tag },
  { to: "/doe", label: "Doe", icon: Heart },
] as const;

export const SiteHeader = memo(function SiteHeader() {
  // Subscribe only to pathname so the header doesn't re-render on every
  // router state tick (loaders, search params, etc).
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  // Recompute indicator position when active route changes or nav resizes.
  useLayoutEffect(() => {
    const navEl = navRef.current;
    const activeEl = itemRefs.current[pathname];
    if (!navEl || !activeEl) {
      setIndicator(null);
      return;
    }
    const navRect = navEl.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    setIndicator({ left: itemRect.left - navRect.left, width: itemRect.width });
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      const navEl = navRef.current;
      const activeEl = itemRefs.current[pathname];
      if (!navEl || !activeEl) return;
      const navRect = navEl.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      setIndicator({ left: itemRect.left - navRect.left, width: itemRect.width });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pathname]);

  return (
    <header className="container relative mx-auto flex items-center justify-between gap-4 px-6 py-6">
      <Link to="/" className="flex items-center gap-3 shrink-0 group">
        <img
          src={moonLogo}
          alt="Crystal Systems"
          className="h-11 w-11 drop-shadow-[0_0_18px_oklch(0.72_0.22_295_/_0.9)] transition-transform group-hover:scale-110"
        />
        <span className="font-display text-lg font-semibold tracking-wide text-glow text-aura-soft">
          Crystal Systems
        </span>
      </Link>
      <nav
        ref={navRef}
        className="hidden md:flex relative items-center gap-1 glass rounded-full px-2 py-2 mx-auto absolute left-1/2 -translate-x-1/2 border border-primary/20 shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.25)]"
      >
        {/* Sliding active indicator (CSS-only transition) */}
        {indicator && (
          <span
            aria-hidden
            className="nav-indicator absolute top-2 bottom-2 rounded-full bg-gradient-to-r from-primary/45 to-accent/35 shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.55)] pointer-events-none"
            style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width, left: 0 }}
          />
        )}
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              ref={(el) => {
                itemRefs.current[to] = el;
              }}
              preload="viewport"
              activeOptions={{ exact: true }}
              className={`relative z-10 flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                isActive
                  ? "text-foreground font-semibold text-readable"
                  : "text-foreground/85 hover:text-foreground text-readable"
              }`}
            >
              <Icon className={`h-3.5 w-3.5 transition-transform duration-200 ${isActive ? "scale-110" : ""}`} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden md:block w-[180px] shrink-0" aria-hidden />
    </header>
  );
});