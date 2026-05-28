import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Monitor, Terminal, Smartphone, Check, Sparkles, Crown, Zap, ArrowRight, CheckCircle2, Clock, Rocket, Bell, Shield, Star, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title: "Preços — Noctilua | Crystal Systems" },
      { name: "description", content: "Planos e preços do Noctilua para External, Executor e Mobile (iOS / Android)." },
      { property: "og:title", content: "Preços — Noctilua" },
      { property: "og:description", content: "Escolha o plano ideal: External, Executor ou Mobile." },
    ],
  }),
  component: PrecosPage,
});

type PlatformKey = "external" | "executor" | "mobile";

type Plan = {
  nameKey: string;
  priceBRL: number;
  periodKey: string;
  highlight?: boolean;
  icon: typeof Zap;
  perks: string[]; // i18n keys
  cta: string;
  available: boolean;
  version?: string;
};

const PLATFORMS: {
  key: PlatformKey;
  label: string;
  icon: typeof Monitor;
  taglineKey: string;
  status: { available: boolean; version?: string; noteKey: string };
  plans: Plan[];
}[] = [
  {
    key: "external",
    label: "External",
    icon: Monitor,
    taglineKey: "prices.tagline.external",
    status: { available: true, version: "2.0", noteKey: "prices.status.availableNow" },
    plans: [
      {
        nameKey: "prices.day1",
        priceBRL: 9.9,
        periodKey: "prices.per1day",
        icon: Zap,
        perks: ["prices.perk.1device", "prices.perk.autoUpdates", "prices.perk.communitySupport"],
        cta: "Comprar",
        available: true,
      },
      {
        nameKey: "prices.day7",
        priceBRL: 39.9,
        periodKey: "prices.per7days",
        highlight: true,
        icon: Sparkles,
        perks: ["prices.perk.2devices", "prices.perk.advanced", "prices.perk.priority", "prices.perk.earlyAccess"],
        cta: "Comprar",
        available: true,
      },
      {
        nameKey: "prices.day30",
        priceBRL: 99.9,
        periodKey: "prices.per30days",
        icon: Crown,
        perks: ["prices.perk.2devices", "prices.perk.allUpdates", "prices.perk.priority", "prices.perk.vipRole", "prices.perk.premiumSupport"],
        cta: "Comprar",
        available: true,
      },
    ],
  },
  {
    key: "executor",
    label: "Executor",
    icon: Terminal,
    taglineKey: "prices.tagline.executor",
    status: { available: false, noteKey: "prices.status.inDev" },
    plans: [],
  },
  {
    key: "mobile",
    label: "iOS / Android",
    icon: Smartphone,
    taglineKey: "prices.tagline.mobile",
    status: { available: false, noteKey: "prices.status.inDev" },
    plans: [],
  },
];

function PrecosPage() {
  const [active, setActive] = useState<PlatformKey>("external");
  const current = PLATFORMS.find((p) => p.key === active)!;
  const { t, price } = useI18n();

  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />

        <section className="container mx-auto px-6 pt-10 pb-16 text-center">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-foreground/90">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Preços
          </div>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
            {t("prices.title")}
          </h1>
          <p className="mt-6 text-lg text-foreground/90 text-readable max-w-2xl mx-auto">
            {t("prices.subtitle")}
          </p>

          {/* Platform tabs */}
          <div className="mt-10 inline-flex glass rounded-full p-1.5 border border-primary/20 shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.25)]">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              const isActive = p.key === active;
              return (
                <button
                  key={p.key}
                  onClick={() => setActive(p.key)}
                  className={`relative inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-primary/50 to-accent/40 text-foreground font-semibold shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.55)]"
                      : "text-foreground/85 hover:text-foreground text-readable font-medium"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* Status of current platform */}
          <div className="mt-6 flex items-center justify-center gap-3 text-sm">
            {current.status.available ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 text-emerald-200 px-3 py-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t(current.status.noteKey)}
                {current.status.version && (
                  <span className="ml-1 text-emerald-100/90">· v{current.status.version}</span>
                )}
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/5 text-foreground/85 px-3 py-1">
                <Clock className="h-3.5 w-3.5" />
                {t(current.status.noteKey)}
              </span>
            )}
          </div>
          <p className="mt-3 text-foreground/85 text-readable text-sm max-w-md mx-auto">{t(current.taglineKey)}</p>
        </section>

        {/* Plans */}
        <section className="container mx-auto px-6 pb-24">
          {current.plans.length === 0 ? (
            <div className="max-w-2xl mx-auto">
              <div className="relative glass rounded-3xl p-10 md:p-14 text-center overflow-hidden border-primary/30 animate-fade-up">
                <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />
                <div className="relative">
                  <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)]">
                    <Rocket className="h-7 w-7 text-foreground" />
                  </div>
                  <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
                    <Clock className="h-3 w-3" />
                    {t("common.comingSoon")}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-glow text-aura-soft mb-3">
                    {t("prices.willNotify")}
                  </h3>
                  <p className="text-sm md:text-base text-foreground/90 text-readable max-w-md mx-auto mb-6">
                    {t("prices.willNotifyDesc")}
                  </p>
                  <a
                    href="https://discord.gg/2NvTBz4"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3 text-foreground font-semibold text-sm shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-all"
                  >
                    <Bell className="h-4 w-4" />
                    {t("home.notifyMe")}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {current.plans.map((plan, i) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.nameKey}
                  className={`glass relative rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 animate-fade-up ${
                    plan.highlight
                      ? "border-primary/50 shadow-[0_0_40px_oklch(0.72_0.22_295_/_0.35)] bg-primary/5"
                      : "hover:border-primary/40"
                  }`}
                  style={{ animationDelay: `${0.1 + i * 0.1}s` }}
                >
                  {plan.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold text-foreground shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.6)]">
                        {t("prices.mostPopular")}
                      </span>
                    </div>
                  )}

                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.45)]">
                    <Icon className="h-6 w-6 text-foreground" />
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-aura-soft">{t(plan.nameKey)}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-4xl text-glow text-aura-strong">{price(plan.priceBRL)}</span>
                    <span className="text-sm text-foreground/85 text-readable">{t(plan.periodKey)}</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-sm text-foreground/90 text-readable">
                        <Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                        <span>{t(perk)}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.available ? (
                    <a
                      href="https://discord.gg/2NvTBz4"
                      target="_blank"
                      rel="noreferrer"
                      className={`mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                        plan.highlight
                          ? "bg-gradient-to-r from-primary to-accent text-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-[1.02]"
                          : "bg-foreground/10 text-foreground hover:bg-primary/20 border border-primary/30"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t("common.buyOnDiscord")}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      disabled
                      className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold bg-foreground/5 text-foreground/60 cursor-not-allowed border border-border"
                    >
                      {plan.cta}
                    </button>
                  )}
                  <p className="mt-3 text-[11px] text-foreground/70 text-readable text-center">
                    {t("prices.priceNote")}
                  </p>
                </div>
              );
            })}
          </div>
          )}

          {/* Compra via Discord — banner */}
          <div className="mt-12 max-w-4xl mx-auto glass rounded-2xl p-5 md:p-6 flex flex-col md:flex-row items-center gap-4 border-primary/25 animate-fade-up">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.5)] shrink-0">
              <MessageCircle className="h-6 w-6 text-foreground" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="font-display text-base font-semibold text-aura-soft">{t("prices.howItWorks")}</div>
              <p className="text-xs md:text-sm text-foreground/85 text-readable mt-1 leading-relaxed">{t("prices.howDesc")}</p>
            </div>
            <a
              href="https://discord.gg/2NvTBz4"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-foreground shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.45)] hover:scale-105 transition-all whitespace-nowrap"
            >
              {t("common.goToDiscord")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Trust strip — destaques para os outros usuários */}
          <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Shield, title: t("prices.trust.secure.title"), desc: t("prices.trust.secure.desc") },
              { icon: Star, title: t("prices.trust.community.title"), desc: t("prices.trust.community.desc") },
              { icon: Sparkles, title: t("prices.trust.updates.title"), desc: t("prices.trust.updates.desc") },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass rounded-2xl p-5 flex items-start gap-3 hover:border-primary/40 hover:-translate-y-1 transition-all animate-fade-up"
                  style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.45)] shrink-0">
                    <Icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-aura-soft">{item.title}</div>
                    <p className="text-xs text-foreground/85 text-readable mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}