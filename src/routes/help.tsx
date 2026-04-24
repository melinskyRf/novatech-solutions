import { createFileRoute, Link } from "@tanstack/react-router";
import { LifeBuoy, MessageCircle, BookOpen, Mail, ArrowRight, PlayCircle, Film } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";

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
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-5xl">
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <LifeBuoy className="h-3.5 w-3.5" /> Central de Ajuda
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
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
                className="border-aura rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-[0_10px_40px_oklch(0.72_0.22_295_/_0.25)] animate-fade-up block group"
                style={{ animationDelay: `${0.15 * (i + 1)}s` }}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-aura-soft">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all">
                  {c.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>

          {/* Demo video section — placeholder until real video is provided */}
          <section className="mt-20 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <div className="text-center mb-8">
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
                <Film className="h-3.5 w-3.5" /> Demonstração
              </span>
              <h2 className="mt-5 font-display text-3xl md:text-4xl font-semibold text-glow text-aura-soft">
                Veja o Noctilua em ação
              </h2>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
                Um tour rápido pelas principais funcionalidades. Em breve, o vídeo completo aqui.
              </p>
            </div>

            <div className="border-aura rounded-3xl p-2 shadow-[0_20px_80px_oklch(0.72_0.22_295_/_0.25)]">
              <div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-background/60">
                {/* Animated cosmic placeholder */}
                <div className="absolute inset-0 [background:radial-gradient(ellipse_at_30%_30%,oklch(0.72_0.22_295_/_0.35),transparent_60%),radial-gradient(ellipse_at_70%_70%,oklch(0.65_0.25_320_/_0.3),transparent_60%)]" />
                <div className="absolute inset-0 [background:linear-gradient(120deg,transparent_30%,oklch(1_0_0_/_0.04)_50%,transparent_70%)] animate-pulse" />
                <div className="absolute inset-0 [background-image:linear-gradient(oklch(1_0_0_/_0.06)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0_/_0.06)_1px,transparent_1px)] [background-size:48px_48px] opacity-40" />

                {/* Center play affordance */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-primary/30 blur-2xl animate-pulse" />
                    <div className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_50px_oklch(0.72_0.22_295_/_0.6)]">
                      <PlayCircle className="h-10 w-10 text-primary-foreground" strokeWidth={1.5} />
                    </div>
                  </div>
                  <p className="mt-6 font-display text-lg text-aura-soft">Vídeo em breve</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    Placeholder · aguardando upload
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-16 border-aura rounded-3xl p-10 text-center animate-fade-up shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.2)]">
            <h2 className="font-display text-3xl font-semibold text-glow text-aura-soft">Não achou o que procura?</h2>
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