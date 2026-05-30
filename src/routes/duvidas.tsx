import { createFileRoute, Link } from "@tanstack/react-router";
import { HelpCircle, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { useI18n } from "@/lib/i18n";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/duvidas")({
  head: () => ({
    meta: [
      { title: "Dúvidas Frequentes — Noctilua | Crystal Systems" },
      { name: "description", content: "Respostas para as dúvidas mais comuns sobre o Noctilua, segurança, instalação e suporte." },
      { property: "og:title", content: "Dúvidas — Noctilua" },
      { property: "og:description", content: "FAQ oficial do Noctilua." },
    ],
  }),
  component: DuvidasPage,
});

function DuvidasPage() {
  const { t } = useI18n();
  const faqs = [1, 2, 3, 4, 5, 6].map((n) => ({ q: t(`faq.q${n}`), a: t(`faq.a${n}`) }));
  return (
    <div className="relative min-h-screen overflow-hidden route-transition">
      <div className="relative z-10">
        <SiteHeader />
        <main className="container mx-auto px-6 py-16 max-w-4xl">
          <div className="text-center animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-primary">
              <HelpCircle className="h-3.5 w-3.5" /> {t("faq.badge")}
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold text-glow text-aura-strong tracking-wider">
              {t("faq.title")}
            </h1>
            <p className="mt-6 text-lg text-foreground/90 text-readable max-w-2xl mx-auto">
              {t("faq.subtitle")}
            </p>
          </div>

          <div className="mt-12 border-aura rounded-3xl p-6 md:p-10 animate-fade-up shadow-[0_10px_60px_oklch(0.72_0.22_295_/_0.18)]">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-primary/15">
                  <AccordionTrigger className="text-left font-display text-base md:text-lg hover:text-primary text-aura-soft">
                    <span className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-accent/20 text-xs font-semibold text-primary border border-primary/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground/85 text-readable leading-relaxed pl-10">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-12 text-center animate-fade-up">
            <p className="text-foreground/85 text-readable">{t("faq.still")}</p>
            <Link
              to="/help"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.72_0.22_295_/_0.5)] hover:scale-105 transition-transform"
            >
              {t("faq.goHelp")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}