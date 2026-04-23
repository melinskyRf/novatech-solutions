import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Shield, Rocket, ArrowRight } from "lucide-react";
import { StarDust } from "@/components/StarDust";
import { StarCursor } from "@/components/StarCursor";
import { AdaptiveVideoBackground } from "@/components/AdaptiveVideoBackground";
import { SiteHeader } from "@/components/SiteHeader";
import cosmosBg from "@/assets/cosmos-bg.jpg";
import cosmosVideo from "@/assets/cosmos.mp4?url";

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

function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AdaptiveVideoBackground src={cosmosVideo} poster={cosmosBg} />
      <StarDust count={70} />
      <StarCursor />
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> About Us
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow tracking-wider">
              Crystal Systems
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Somos um coletivo apaixonado por engenharia, design e pela cultura Roblox. Construímos o Noctilua para elevar o padrão do que um executor pode ser — seguro, elegante e poderoso.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className="glass rounded-2xl p-6 border border-primary/15 hover:border-primary/40 transition-all hover:-translate-y-1 animate-fade-up"
                style={{ animationDelay: `${0.15 * (i + 1)}s` }}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 glass rounded-3xl p-10 border border-primary/20 text-center animate-fade-up">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-glow">Nossa missão</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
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