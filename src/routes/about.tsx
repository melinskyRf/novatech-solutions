import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Shield, Rocket, ArrowRight, Users, Code2, Star, Heart, MessageCircle, Quote, Eye, Compass, Gem } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Noctilua | Crystal Systems" },
      { name: "description", content: "Conheça a Crystal Systems e a história por trás do Noctilua, o executor mais elegante para Roblox." },
      { property: "og:title", content: "About — Noctilua" },
      { property: "og:description", content: "Quem somos, missão e visão da Crystal Systems." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();
  const pillars = [
    { icon: Shield, title: t("about.pillars.security.title"), desc: t("about.pillars.security.desc") },
    { icon: Sparkles, title: t("about.pillars.design.title"), desc: t("about.pillars.design.desc") },
    { icon: Rocket, title: t("about.pillars.performance.title"), desc: t("about.pillars.performance.desc") },
  ];
  const stats = [
    { icon: Users, value: "2.4k+", label: t("about.stats.members") },
    { icon: Code2, value: "12k+", label: t("about.stats.code") },
    { icon: Star, value: "100%", label: t("about.stats.feedback") },
    { icon: Heart, value: "24/7", label: t("about.stats.community") },
  ];
  const values = [
    { icon: Eye, title: t("about.values.transparency.title"), desc: t("about.values.transparency.desc") },
    { icon: Compass, title: t("about.values.community.title"), desc: t("about.values.community.desc") },
    { icon: Gem, title: t("about.values.quality.title"), desc: t("about.values.quality.desc") },
  ];
  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> {t("about.badge")}
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
              Crystal Systems
            </h1>
            <p className="mt-6 text-lg text-foreground/90 text-readable max-w-2xl mx-auto">
              {t("about.tagline")}
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="glass rounded-2xl px-4 py-5 text-center border border-primary/15 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
              >
                <Icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <div className="font-display text-2xl text-gradient">{value}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-foreground/85 text-readable">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className="group border-aura rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_50px_oklch(0.72_0.22_295_/_0.3)] animate-fade-up"
                style={{ animationDelay: `${0.15 * (i + 1)}s` }}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 text-primary shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.35)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-aura-soft">{p.title}</h3>
                <p className="mt-2 text-sm text-foreground/85 text-readable leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Nossa história */}
          <section className="mt-20 grid gap-10 md:grid-cols-5 items-center animate-fade-up">
            <div className="md:col-span-2">
              <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
                <Quote className="h-3 w-3" /> {t("about.history.badge")}
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">
                {t("about.history.title")}
              </h2>
            </div>
            <div className="md:col-span-3 space-y-4 text-foreground/90 text-readable">
              <p>{t("about.history.p1")}</p>
              <p>{t("about.history.p2")}</p>
            </div>
          </section>

          {/* Valores */}
          <section className="mt-20">
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">{t("about.values.title")}</h2>
              <p className="mt-3 text-foreground/90 text-readable max-w-xl mx-auto">{t("about.values.subtitle")}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className="glass rounded-2xl p-6 hover:-translate-y-1 hover:border-primary/40 transition-all animate-fade-up"
                  style={{ animationDelay: `${0.1 * i}s` }}
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.45)] mb-4">
                    <v.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-aura-soft">{v.title}</h3>
                  <p className="mt-2 text-sm text-foreground/85 text-readable leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 border-aura rounded-3xl p-10 text-center animate-fade-up shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.2)]">
            <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
              <Rocket className="h-3 w-3" /> {t("about.mission.badge")}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">{t("about.mission.title")}</h2>
            <p className="mt-4 text-foreground/90 text-readable max-w-2xl mx-auto">
              {t("about.mission.desc")}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://discord.gg/2NvTBz4"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-transform"
              >
                <MessageCircle className="h-4 w-4" />
                {t("about.mission.join")}
              </a>
              <Link
                to="/help"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-foreground hover:bg-primary/15 hover:border-primary/40 transition"
              >
                {t("about.mission.help")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}