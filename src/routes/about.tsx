import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Shield, Rocket, ArrowRight, Users, Code2, Star, Heart, MessageCircle, Quote, Eye, Compass, Gem } from "lucide-react";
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

const values = [
  { icon: Eye, title: "Transparência", desc: "Mostramos o caminho — sem promessas vazias nem letras miúdas." },
  { icon: Compass, title: "Comunidade primeiro", desc: "Cada decisão passa pela voz dos nossos membros no Discord." },
  { icon: Gem, title: "Qualidade obsessiva", desc: "Detalhes importam: do micro-interação ao código por trás dela." },
];

function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Sobre nós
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

          {/* Nossa história */}
          <section className="mt-20 grid gap-10 md:grid-cols-5 items-center animate-fade-up">
            <div className="md:col-span-2">
              <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
                <Quote className="h-3 w-3" /> Nossa história
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">
                Nascemos da inconformidade.
              </h2>
            </div>
            <div className="md:col-span-3 space-y-4 text-foreground/90 text-readable">
              <p>
                A cena de executores estava saturada de ferramentas pesadas, mal documentadas e pouco confiáveis. Decidimos construir algo diferente — uma plataforma que respeita o tempo, o dispositivo e a inteligência de quem usa.
              </p>
              <p>
                O Noctilua é o resultado de meses de pesquisa, refatorações e conversas reais com a comunidade. Cada decisão de design e cada linha de código nasce de um princípio simples: <strong>fazer melhor, sempre</strong>.
              </p>
            </div>
          </section>

          {/* Valores */}
          <section className="mt-20">
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">Nossos valores</h2>
              <p className="mt-3 text-foreground/90 text-readable max-w-xl mx-auto">Os princípios que guiam cada decisão dentro da Crystal Systems.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className="glass rounded-2xl p-6 hover:-translate-y-1 hover:border-primary/40 transition-all animate-fade-up"
                  style={{ animationDelay: `${0.1 * i}s` }}
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.45)] mb-4">
                    <v.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-aura-soft">{v.title}</h3>
                  <p className="mt-2 text-sm text-foreground/85 text-readable leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 border-aura rounded-3xl p-10 text-center animate-fade-up shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.2)]">
            <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary mb-4">
              <Rocket className="h-3 w-3" /> Missão
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">Nossa missão</h2>
            <p className="mt-4 text-foreground/90 text-readable max-w-2xl mx-auto">
              Empoderar criadores e jogadores com ferramentas que respeitam sua inteligência e seu tempo. Acreditamos em transparência, comunidade e na busca constante pela excelência.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://discord.gg/2NvTBz4"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3 text-sm font-semibold text-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-transform"
              >
                <MessageCircle className="h-4 w-4" />
                Entrar na comunidade
              </a>
              <Link
                to="/help"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm hover:bg-primary/15 hover:border-primary/40 transition"
              >
                Precisa de ajuda? <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}