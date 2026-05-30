import { createFileRoute } from "@tanstack/react-router";
import { Heart, Coffee, Sparkles, Copy, Check, Star, Crown, Zap } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/doe")({
  head: () => ({
    meta: [
      { title: "Apoie o Projeto — Noctilua | Crystal Systems" },
      { name: "description", content: "Apoie o desenvolvimento do Noctilua com uma doação. Cada contribuição ajuda a manter o projeto vivo." },
      { property: "og:title", content: "Doe — Noctilua" },
      { property: "og:description", content: "Apoie o futuro do Noctilua com uma doação." },
    ],
  }),
  component: DoePage,
});

const supporters = [
  "Lucas M.", "Aurora", "Pedro G.", "Mei", "João V.", "Stella", "Rafa", "Nova",
  "Bruno", "Yara", "Caio", "Luna", "Igor", "Vega",
];

function DoePage() {
  const [copied, setCopied] = useState(false);
  const { t, price } = useI18n();
  const pixKey = "noctilua@crystalsystems.dev";

  const tiers = [
    {
      icon: Coffee,
      title: t("doe.tiers.coffee.title"),
      amountBRL: 5,
      description: t("doe.tiers.coffee.desc"),
      perks: [t("doe.perk.thanks"), t("doe.perk.role")],
    },
    {
      icon: Sparkles,
      title: t("doe.tiers.dust.title"),
      amountBRL: 25,
      description: t("doe.tiers.dust.desc"),
      perks: [t("doe.perk.prev"), t("doe.perk.beta"), t("doe.perk.roleVip")],
      featured: true,
    },
    {
      icon: Crown,
      title: t("doe.tiers.moon.title"),
      amountBRL: 100,
      description: t("doe.tiers.moon.desc"),
      perks: [t("doe.perk.prev"), t("doe.perk.credits"), t("doe.perk.roadmap")],
    },
  ];
  const stats = [
    { icon: Heart, label: t("doe.stats.supporters"), value: "127" },
    { icon: Star, label: t("doe.stats.goal"), value: "62%" },
    { icon: Zap, label: t("doe.stats.total"), value: price(3400) },
  ];

  const copyPix = async () => {
    try {
      await navigator.clipboard.writeText(pixKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-5xl">
          {/* Hero */}
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <Heart className="h-3.5 w-3.5 fill-primary" /> {t("doe.badge")}
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
              {t("doe.title")}
            </h1>
            <p className="mt-6 text-lg text-foreground/90 max-w-2xl mx-auto text-readable">
              {t("doe.subtitle")}
            </p>
          </div>

          {/* Stats strip */}
          <div className="mt-12 grid grid-cols-3 gap-3 md:gap-6 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.15s" }}>
            {stats.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="glass rounded-2xl px-4 py-5 text-center border border-primary/15 hover:border-primary/40 transition-colors"
              >
                <Icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <div className="font-display text-2xl md:text-3xl text-gradient">{value}</div>
                <div className="mt-1 text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground/85 text-readable">{label}</div>
              </div>
            ))}
          </div>

          {/* Monthly goal */}
          <div className="mt-10 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.25s" }}>
            <div className="flex items-center justify-between text-xs text-foreground/80 mb-2">
              <span className="uppercase tracking-[0.2em]">{t("doe.goal.label")} · {price(500)}</span>
              <span className="text-primary font-semibold">{price(310)} / {price(500)}</span>
            </div>
            <div className="h-2.5 rounded-full bg-foreground/10 overflow-hidden border border-border/40">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.7)] animate-pulse-glow"
                style={{ width: "62%" }}
              />
            </div>
          </div>

          {/* Tiers */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map(({ icon: Icon, title, amountBRL, description, perks, featured }, i) => (
              <div
                key={title}
                className={`relative border-aura rounded-3xl p-8 animate-fade-up transition-all duration-500 hover:-translate-y-2 ${
                  featured
                    ? "shadow-[0_15px_70px_oklch(0.72_0.22_295_/_0.4)] md:scale-[1.04] md:-mt-2"
                    : "shadow-[0_8px_30px_oklch(0.1_0.05_280_/_0.4)] hover:shadow-[0_15px_50px_oklch(0.72_0.22_295_/_0.3)]"
                }`}
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.6)]">
                    ⭐ {t("doe.featured")}
                  </span>
                )}
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.4)] mb-5">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-2xl text-foreground text-aura-soft">{title}</h3>
                <p className="mt-1 font-display text-3xl text-gradient">{price(amountBRL)}{amountBRL >= 100 ? "+" : ""}</p>
                <p className="mt-4 text-sm text-foreground/85 text-readable">{description}</p>

                <ul className="mt-5 space-y-2 border-t border-border/40 pt-5">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-sm text-foreground/85">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://discord.gg/2NvTBz4"
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02] ${
                    featured
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)]"
                      : "glass border border-primary/30 text-foreground hover:border-primary/60"
                  }`}
                >
                  {t("doe.support")}
                </a>
              </div>
            ))}
          </div>

          {/* Pix card */}
          <div className="mt-16 border-aura rounded-3xl p-8 md:p-10 animate-fade-up text-center shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.18)]">
            <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
              <Zap className="h-3 w-3" /> {t("doe.pix.fast")}
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-foreground text-aura-soft">
              {t("doe.pix.title")}
            </h2>
            <p className="mt-3 text-foreground/85 text-readable max-w-md mx-auto">
              {t("doe.pix.desc")}
            </p>
            <button
              onClick={copyPix}
              className="mt-6 inline-flex items-center gap-3 rounded-full glass border border-primary/30 px-6 py-3 text-sm font-mono text-foreground hover:border-primary/60 hover:shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] transition-all"
            >
              <span>{pixKey}</span>
              {copied ? (
                <Check className="h-4 w-4 text-primary animate-scale-in" />
              ) : (
                <Copy className="h-4 w-4 text-foreground/70" />
              )}
            </button>
            {copied && (
              <p className="mt-3 text-xs text-primary text-aura-soft animate-fade-in">{t("doe.pix.copied")}</p>
            )}
          </div>

          {/* Supporters wall */}
          <div className="mt-16 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="text-center mb-6">
              <h3 className="font-display text-xl text-foreground/90 text-aura-soft">
                {t("doe.hall.title")}
              </h3>
              <p className="mt-2 text-sm text-foreground/80 text-readable">
                {t("doe.hall.subtitle")}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {supporters.map((name, i) => (
                <span
                  key={name}
                  className="glass rounded-full px-3.5 py-1.5 text-xs text-foreground/85 border border-primary/15 hover:border-primary/40 hover:text-foreground transition-colors animate-fade-up"
                  style={{ animationDelay: `${0.5 + i * 0.03}s` }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center animate-fade-up">
            <p className="text-foreground/85 text-readable italic">
              {t("doe.outro")}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
