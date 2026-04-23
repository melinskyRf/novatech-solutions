import { Link } from "@tanstack/react-router";
import { Home, Info, LifeBuoy, HelpCircle } from "lucide-react";
import moonLogo from "@/assets/moon-logo.png";

const navItems = [
  { to: "/", label: "Início", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/help", label: "Help", icon: LifeBuoy },
  { to: "/duvidas", label: "Dúvidas", icon: HelpCircle },
] as const;

export function SiteHeader() {
  return (
    <header className="container relative mx-auto flex items-center justify-between gap-4 px-6 py-6">
      <Link to="/" className="flex items-center gap-3 shrink-0 group">
        <img
          src={moonLogo}
          alt="Crystal Systems"
          className="h-11 w-11 drop-shadow-[0_0_18px_oklch(0.72_0.22_295_/_0.9)] transition-transform group-hover:scale-110"
        />
        <span className="font-display text-lg font-semibold tracking-wide text-glow">
          Crystal Systems
        </span>
      </Link>
      <nav className="hidden md:flex items-center gap-1 glass rounded-full px-2 py-2 mx-auto absolute left-1/2 -translate-x-1/2 border border-primary/20 shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.25)]">
        {navItems.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: true }}
            className="group flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-full transition-all text-muted-foreground hover:text-foreground hover:bg-primary/15"
            activeProps={{
              className:
                "flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-full bg-gradient-to-r from-primary/40 to-accent/30 text-foreground shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.5)] font-medium",
            }}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="hidden md:block w-[180px] shrink-0" aria-hidden />
    </header>
  );
}