import { createFileRoute, Link } from "@tanstack/react-router";
import { LifeBuoy, MessageCircle, BookOpen, Mail, ArrowRight } from "lucide-react";
import { StarDust } from "@/components/StarDust";
import { StarCursor } from "@/components/StarCursor";
import { AdaptiveVideoBackground } from "@/components/AdaptiveVideoBackground";
import { SiteHeader } from "@/components/SiteHeader";
import cosmosBg from "@/assets/cosmos-bg.jpg";
import cosmosVideo from "@/assets/cosmos.mp4?url";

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

const channels = [
  { icon: MessageCircle, title: "Discord", desc: "Suporte rápido pela nossa comunidade ativa.", href: "https://discord.gg/2NvTBz4", cta: "Entrar no Discord" },
  { icon: BookOpen, title: "Documentação", desc: "Guias passo a passo para começar e dominar o Noctilua.", href: "#", cta: "Em breve" },
  { icon: Mail, title: "Contato direto", desc: "Para parcerias e questões formais.", href: "mailto:contact@crystalsystems.dev", cta: "Enviar e-mail" },
];

function HelpPage() {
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
              <LifeBuoy className="h-3.5 w-3.5" /> Central de Ajuda
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow tracking-wider">
              Help
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Estamos aqui para te ajudar. Escolha o canal mais adequado e nossa equipe responderá o quanto antes.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {channels.map((c, i) => (
              <a
                key={c.title}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="glass rounded-2xl p-6 border border-primary/15 hover:border-primary/40 transition-all hover:-translate-y-1 animate-fade-up block group"
                style={{ animationDelay: `${0.15 * (i + 1)}s` }}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all">
                  {c.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-16 glass rounded-3xl p-10 border border-primary/20 text-center animate-fade-up">
            <h2 className="font-display text-3xl font-semibold text-glow">Não achou o que procura?</h2>
            <p className="mt-3 text-muted-foreground">Visite nossa seção de Dúvidas Frequentes.</p>
            <Link
              to="/duvidas"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-transform"
            >
              Ver dúvidas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}