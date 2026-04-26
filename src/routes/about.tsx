import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Shield, Rocket, ArrowRight, Users, Code2, Star, Heart } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";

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

const pillars = [
  { icon: Shield, title: "Segurança em primeiro lugar", desc: "Cada linha de código passa por revisões rigorosas para proteger nossos usuários." },
  { icon: Sparkles, title: "Design refinado", desc: "Acreditamos que ferramentas poderosas também devem ser bonitas e intuitivas." },
  { icon: Rocket, title: "Performance constante", desc: "Otimizações contínuas para entregar a melhor experiência em qualquer cenário." },
];

const stats = [
  { icon: Users, value: "2.4k+", label: "Membros ativos" },
  { icon: Code2, value: "12k+", label: "Linhas de código" },
  { icon: Star, value: "100%", label: "Open feedback" },
  { icon: Heart, value: "24/7", label: "Comunidade viva" },
];

function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> About Us
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
              Crystal Systems
            </h1>
            <p className="mt-6 text-lg text-foreground/90 text-readable max-w-2xl mx-auto">
              Somos um coletivo apaixonado por engenharia, design e pela cultura Roblox. Construímos o Noctilua para elevar o padrão do que um executor pode ser — seguro, elegante e poderoso.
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
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-foreground/70">{label}</div>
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

          <div className="mt-16 border-aura rounded-3xl p-10 text-center animate-fade-up shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.2)]">
            <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
              <Rocket className="h-3 w-3" /> Missão
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">Nossa missão</h2>
            <p className="mt-4 text-foreground/85 text-readable max-w-2xl mx-auto">
              Empoderar criadores e jogadores com ferramentas que respeitam sua inteligência e seu tempo. Acreditamos em transparência, comunidade e na busca constante pela excelência.
            </p>
            <Link
              to="/help"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-transform"
            >
              Precisa de ajuda? <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}