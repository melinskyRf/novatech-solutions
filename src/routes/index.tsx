import { createFileRoute } from "@tanstack/react-router";
import { Shield, Zap, Code2, Layers, ArrowRight, ExternalLink, CheckCircle2, Sparkles, Rocket, Bell, Monitor, Terminal, Smartphone, Tag } from "lucide-react";
import moonLogo from "@/assets/moon-logo.png";
import { SiteHeader } from "@/components/SiteHeader";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Index,
});

const features = [
  { icon: Shield, title: "Segurança", desc: "Proteção avançada e código verificado para sua tranquilidade." },
  { icon: Zap, title: "Otimização", desc: "Performance refinada para execução fluida e estável." },
  { icon: Code2, title: "Implementação", desc: "Scripts personalizados e APIs robustas." },
  { icon: Layers, title: "Flexibilidade", desc: "Ajustável às suas necessidades e fluxo de trabalho." },
];

function Index() {
  const { t } = useI18n();
  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      {/* Content */}
      <div className="relative z-10">
        <SiteHeader />

        {/* Hero */}
        <section className="container mx-auto flex min-h-[80vh] flex-col items-center justify-center px-6 pt-16 pb-20 text-center">
          <div className="relative mx-auto h-44 w-44">
            <div className="absolute inset-0 rounded-full bg-primary/30 blur-3xl animate-pulse-glow" />
            <img
              src={moonLogo}
              alt="Noctilua"
              width={176}
              height={176}
              className="relative h-44 w-44 animate-float drop-shadow-[0_0_60px_oklch(0.72_0.22_295_/_0.95)]"
            />
          </div>
          <h1
            className="mt-8 font-display text-7xl md:text-8xl font-semibold text-glow text-aura-strong tracking-wider animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Noctilua
          </h1>
          <p
            className="mt-4 text-lg text-foreground/95 text-readable max-w-xl mx-auto animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            {t("home.tagline")}
          </p>

          <div
            className="mt-10 flex flex-col items-center gap-4 animate-fade-up"
            style={{ animationDelay: "0.6s" }}
          >
            <button
              disabled
              className="group relative inline-flex items-center gap-3 rounded-full bg-foreground/95 px-10 py-4 text-background font-semibold text-base shadow-card cursor-not-allowed overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              {t("home.unavailable")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="flex items-center gap-3">
              <a
                href="https://discord.gg/2NvTBz4"
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm hover:bg-primary/20 transition"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
                Discord
              </a>
              <a
                href="https://www.virustotal.com/"
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm hover:bg-primary/20 transition"
              >
                <Shield className="h-4 w-4" />
                Virus Total
              </a>
            </div>
          </div>
        </section>

        {/* Versions strip */}
        <section className="container mx-auto px-6 -mt-4 pb-10">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Monitor, label: "External", version: "v2.0", available: true },
              { icon: Terminal, label: "Executor", version: "Em breve", available: false },
              { icon: Smartphone, label: "iOS / Android", version: "Em breve", available: false },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.label}
                  className="glass rounded-2xl p-4 flex items-center gap-3 hover:border-primary/40 transition"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.45)]">
                    <Icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-foreground text-readable">{v.label}</div>
                    <div
                      className={`text-xs ${
                        v.available ? "text-emerald-300" : "text-foreground/70"
                      } text-readable`}
                    >
                      {v.available ? `Atual · ${v.version}` : v.version}
                    </div>
                  </div>
                  {v.available && <CheckCircle2 className="h-4 w-4 text-emerald-300" />}
                </div>
              );
            })}
          </div>
          <div className="mt-6 text-center">
            <Link
              to="/precos"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-2.5 text-sm font-semibold text-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-all"
            >
              <Tag className="h-4 w-4" />
              {t("home.viewPrices")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Early access CTA */}
        <section className="container mx-auto px-6 pt-4 pb-20">
          <div className="max-w-3xl mx-auto animate-fade-up">
            <div className="relative glass rounded-3xl p-8 md:p-10 text-center overflow-hidden border-primary/30">
              {/* Glow accents */}
              <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
                  <Rocket className="h-3 w-3" />
                  {t("common.comingSoon")}
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-glow text-aura-soft mb-3">
                  {t("home.earlyAccess")}
                </h3>
                <p className="text-sm md:text-base text-foreground/90 text-readable max-w-lg mx-auto mb-6">
                  {t("home.earlyDesc")}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="https://discord.gg/2NvTBz4"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3 text-foreground font-semibold text-sm shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:shadow-[0_0_45px_oklch(0.72_0.22_295_/_0.8)] hover:scale-105 transition-all duration-300"
                  >
                    <Bell className="h-4 w-4" />
                    {t("home.notifyMe")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <Link
                    to="/precos"
                    className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm hover:bg-primary/15 hover:border-primary/40 transition"
                  >
                    {t("home.fullDetails")}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-6 py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="glass group rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-primary/10 hover:border-primary/40 animate-fade-up"
                style={{ animationDelay: `${0.8 + i * 0.15}s` }}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <f.icon className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold tracking-wider uppercase text-aura-soft">{f.title}</h3>
                <p className="mt-2 text-sm text-foreground/90 text-readable leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="container mx-auto px-6 pb-24">
          <div className="glass rounded-3xl p-10 md:p-14 max-w-4xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl text-gradient text-aura-soft mb-6">Sobre o projeto</h2>
            <p className="text-foreground/90 text-readable leading-relaxed">
              Este projeto foi criado com o propósito de desenvolver um executor para Roblox — uma ferramenta
              projetada para executar scripts personalizados no ambiente do jogo. O objetivo é oferecer aos
              usuários uma experiência aprimorada, permitindo automações, melhorias e a criação de
              funcionalidades personalizadas, sempre respeitando os termos de uso da plataforma e promovendo
              uma utilização ética e responsável.
            </p>
            <a
              href="https://discord.gg/2NvTBz4"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-primary hover:text-accent transition"
            >
              Saiba mais no Discord <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>

        <footer className="border-t border-border/50 py-8 text-center text-sm text-foreground/80 text-readable">
          © {new Date().getFullYear()} Crystal Systems · Noctilua
        </footer>
      </div>
    </div>
  );
}
