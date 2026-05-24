import { createFileRoute, Link } from "@tanstack/react-router";
import { LifeBuoy, MessageCircle, BookOpen, Mail, ArrowRight, PlayCircle, Film, Monitor, Terminal, Smartphone, Clock } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help — Noctilua | Crystal Systems" },
      { name: "description", content: "Central de ajuda do Noctilua: guias, suporte e canais oficiais da Crystal Systems." },
      { property: "og:title", content: "Help — Noctilua" },
      { property: "og:description", content: "Suporte, guias e canais oficiais." },
    ],
  }),
  component: HelpPage,
});

function HelpPage() {
  const { t } = useI18n();
  const channels = [
    {
      icon: MessageCircle,
      title: t("help.ch.discord.title"),
      desc: t("help.ch.discord.desc"),
      href: "https://discord.gg/2NvTBz4",
      cta: t("help.ch.discord.cta"),
      badge: t("help.ch.discord.badge"),
      badgeTone: "text-emerald-300 border-emerald-300/40 bg-emerald-300/10",
    },
    {
      icon: BookOpen,
      title: t("help.ch.docs.title"),
      desc: t("help.ch.docs.desc"),
      href: "#",
      cta: t("help.ch.docs.cta"),
      badge: t("help.ch.docs.badge"),
      badgeTone: "text-primary border-primary/40 bg-primary/10",
    },
    {
      icon: Mail,
      title: t("help.ch.mail.title"),
      desc: t("help.ch.mail.desc"),
      href: "mailto:contact@crystalsystems.dev",
      cta: t("help.ch.mail.cta"),
      badge: t("help.ch.mail.badge"),
      badgeTone: "text-foreground/85 border-border bg-foreground/5",
    },
  ];
  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <LifeBuoy className="h-3.5 w-3.5" /> {t("help.badge")}
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
              {t("help.title")}
            </h1>
            <p className="mt-6 text-lg text-foreground/90 text-readable max-w-2xl mx-auto">
              {t("help.subtitle")}
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {channels.map((c, i) => (
              <a
                key={c.title}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group border-aura rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_50px_oklch(0.72_0.22_295_/_0.3)] animate-fade-up block"
                style={{ animationDelay: `${0.15 * (i + 1)}s` }}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 text-primary shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.35)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${c.badgeTone}`}>
                    {c.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-aura-soft">{c.title}</h3>
                <p className="mt-2 text-sm text-foreground/85 text-readable leading-relaxed">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all font-medium">
                  {c.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>

          {/* Demo video section — placeholder until real video is provided */}
          <section className="mt-20 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <div className="text-center mb-8">
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
                <Film className="h-3.5 w-3.5" /> {t("help.demo.badge")}
              </span>
              <h2 className="mt-5 font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">
                {t("help.demo.title")}
              </h2>
              <p className="mt-3 text-foreground/90 text-readable max-w-xl mx-auto">
                {t("help.demo.subtitle")}
              </p>
            </div>

            <div className="space-y-6 max-w-4xl mx-auto">
              {[
                { key: "external", label: "External", icon: Monitor, available: true, desc: t("help.demo.externalDesc") },
                { key: "executor", label: "Executor", icon: Terminal, available: false, desc: t("help.demo.executorDesc") },
                { key: "mobile", label: "iOS / Android", icon: Smartphone, available: false, desc: t("help.demo.mobileDesc") },
              ].map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={v.key} className="border-aura rounded-3xl p-2 shadow-[0_20px_80px_oklch(0.72_0.22_295_/_0.2)] animate-fade-up" style={{ animationDelay: `${0.1 * i}s` }}>
                    <div className="flex items-center justify-between px-4 pt-3 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent shadow-[0_0_18px_oklch(0.72_0.22_295_/_0.45)]">
                          <Icon className="h-4 w-4 text-primary-foreground" />
                        </span>
                        <span className="font-display text-base font-semibold text-aura-soft">{v.label}</span>
                      </div>
                      <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${v.available ? "text-emerald-300 border-emerald-300/40 bg-emerald-300/10" : "text-foreground/85 border-border bg-foreground/5"}`}>
                        {v.available ? t("common.available") : t("common.comingSoon")}
                      </span>
                    </div>
                    <div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-background/60">
                      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_30%_30%,oklch(0.72_0.22_295_/_0.35),transparent_60%),radial-gradient(ellipse_at_70%_70%,oklch(0.65_0.25_320_/_0.3),transparent_60%)]" />
                      <div className="absolute inset-0 [background:linear-gradient(120deg,transparent_30%,oklch(1_0_0_/_0.04)_50%,transparent_70%)] animate-pulse" />
                      <div className="absolute inset-0 [background-image:linear-gradient(oklch(1_0_0_/_0.06)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0_/_0.06)_1px,transparent_1px)] [background-size:48px_48px] opacity-40" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                        <div className="relative">
                          <div className="absolute inset-0 rounded-full bg-primary/30 blur-2xl animate-pulse" />
                          <div className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_50px_oklch(0.72_0.22_295_/_0.6)]">
                            {v.available ? (
                              <PlayCircle className="h-8 w-8 text-primary-foreground" strokeWidth={1.5} />
                            ) : (
                              <Clock className="h-7 w-7 text-primary-foreground" strokeWidth={1.5} />
                            )}
                          </div>
                        </div>
                        <p className="mt-4 font-display text-base text-aura-soft">{v.available ? t("help.demo.videoSoon") : t("common.comingSoon")}</p>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-foreground/80 max-w-xs">{v.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="mt-16 border-aura rounded-3xl p-10 text-center animate-fade-up shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.2)]">
            <h2 className="font-display text-3xl font-semibold text-glow text-aura-soft">{t("help.cta.title")}</h2>
            <p className="mt-3 text-foreground/90 text-readable">{t("help.cta.subtitle")}</p>
            <Link
              to="/duvidas"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-transform"
            >
              {t("help.cta.button")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}