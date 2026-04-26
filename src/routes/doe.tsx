import { createFileRoute } from "@tanstack/react-router";
import { Heart, Coffee, Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";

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

const tiers = [
  {
    icon: Coffee,
    title: "Café Estelar",
    amount: "R$ 5",
    description: "Um pequeno gesto que mantém os servidores acordados durante a madrugada.",
  },
  {
    icon: Sparkles,
    title: "Poeira de Estrelas",
    amount: "R$ 25",
    description: "Apoia melhorias contínuas, novos recursos e otimizações de segurança.",
    featured: true,
  },
  {
    icon: Heart,
    title: "Lua Cheia",
    amount: "R$ 100+",
    description: "Acelera o roadmap. Seu nome poderá aparecer nos créditos do projeto.",
  },
];

function DoePage() {
  const [copied, setCopied] = useState(false);
  const pixKey = "noctilua@crystalsystems.dev";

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
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <Heart className="h-3.5 w-3.5" /> Apoie o projeto
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
              Doe
            </h1>
            <p className="mt-6 text-lg text-foreground/90 max-w-2xl mx-auto text-readable">
              O Noctilua é construído por uma equipe pequena e movido pela paixão da comunidade.
              Sua doação ajuda a manter o desenvolvimento ativo, seguro e gratuito.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map(({ icon: Icon, title, amount, description, featured }, i) => (
              <div
                key={title}
                className={`relative border-aura rounded-3xl p-8 animate-fade-up transition-transform hover:-translate-y-1 ${
                  featured ? "shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.35)] scale-[1.02]" : "shadow-[0_8px_30px_oklch(0.1_0.05_280_/_0.4)]"
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground shadow-[0_0_20px_oklch(0.72_0.22_295_/_0.6)]">
                    Mais escolhido
                  </span>
                )}
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 shadow-[0_0_24px_oklch(0.72_0.22_295_/_0.4)] mb-5">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-2xl text-foreground text-aura-soft">{title}</h3>
                <p className="mt-1 font-display text-3xl text-gradient">{amount}</p>
                <p className="mt-4 text-sm text-foreground/85 text-readable">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-aura rounded-3xl p-8 md:p-10 animate-fade-up text-center shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.18)]">
            <h2 className="font-display text-2xl md:text-3xl text-foreground text-aura-soft">
              Doe via Pix
            </h2>
            <p className="mt-3 text-foreground/85 text-readable">
              Copie a chave Pix abaixo e contribua com qualquer valor.
            </p>
            <button
              onClick={copyPix}
              className="mt-6 inline-flex items-center gap-3 rounded-full glass border border-primary/30 px-6 py-3 text-sm font-mono text-foreground hover:border-primary/60 hover:shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] transition-all"
            >
              <span>{pixKey}</span>
              {copied ? (
                <Check className="h-4 w-4 text-primary" />
              ) : (
                <Copy className="h-4 w-4 text-muted-foreground" />
              )}
            </button>
            {copied && (
              <p className="mt-3 text-xs text-primary text-aura-soft">Chave copiada!</p>
            )}
          </div>

          <div className="mt-12 text-center animate-fade-up">
            <p className="text-foreground/85 text-readable">
              Obrigado por fazer parte dessa jornada cósmica. ✨
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}