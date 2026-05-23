import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en" | "es";
export type Currency = "BRL" | "USD" | "EUR";

type Ctx = {
  lang: Lang;
  currency: Currency;
  setLang: (l: Lang) => void;
  setCurrency: (c: Currency) => void;
  t: (key: string) => string;
  /** convert BRL base price to selected currency, formatted */
  price: (brl: number) => string;
};

const I18nContext = createContext<Ctx | null>(null);

// Approximate static FX rates from BRL
const RATES: Record<Currency, number> = { BRL: 1, USD: 1 / 5.4, EUR: 1 / 6 };
const SYMBOLS: Record<Currency, string> = { BRL: "R$", USD: "$", EUR: "€" };
const LOCALE: Record<Lang, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };

const DICT: Record<Lang, Record<string, string>> = {
  pt: {
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.help": "Ajuda",
    "nav.faq": "Dúvidas",
    "nav.prices": "Preços",
    "nav.donate": "Doe",
    "lang.label": "Idioma",
    "currency.label": "Moeda",
    "common.discord": "Discord",
    "common.buyOnDiscord": "Comprar no Discord",
    "common.goToDiscord": "Ir para o Discord",
    "common.comingSoon": "Em breve",
    "common.available": "Disponível",
    "common.month": "/mês",
    "common.once": "única",
    "home.tagline": "O executor mais elegante para Roblox. Segurança, performance e personalização em um só lugar.",
    "home.unavailable": "INDISPONÍVEL",
    "home.viewPrices": "Ver preços",
    "home.earlyAccess": "Seja o primeiro a testar",
    "home.earlyDesc": "Entre na nossa comunidade e receba acesso antecipado, novidades e atualizações exclusivas do Noctilua.",
    "home.notifyMe": "Quero ser avisado",
    "home.fullDetails": "Ver detalhes completos",
    "prices.title": "Planos & Preços",
    "prices.subtitle": "Três plataformas, três níveis de poder. Toda compra é finalizada com segurança diretamente pelo nosso Discord oficial.",
    "prices.basic": "Básico",
    "prices.pro": "Pro",
    "prices.lifetime": "Vitalício",
    "prices.mostPopular": "Mais popular",
    "prices.howItWorks": "Como funciona a compra",
    "prices.howDesc": "Ao clicar em Comprar no Discord, você é redirecionado para nosso servidor oficial. Lá nossa equipe finaliza o pagamento e libera sua key com segurança.",
    "prices.willNotify": "Os planos chegarão em breve",
    "prices.willNotifyDesc": "Estamos finalizando os últimos detalhes. Entre no Discord para ser o primeiro a saber.",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.help": "Help",
    "nav.faq": "FAQ",
    "nav.prices": "Pricing",
    "nav.donate": "Donate",
    "lang.label": "Language",
    "currency.label": "Currency",
    "common.discord": "Discord",
    "common.buyOnDiscord": "Buy on Discord",
    "common.goToDiscord": "Go to Discord",
    "common.comingSoon": "Coming soon",
    "common.available": "Available",
    "common.month": "/mo",
    "common.once": "one-time",
    "home.tagline": "The most elegant Roblox executor. Security, performance and customization in one place.",
    "home.unavailable": "UNAVAILABLE",
    "home.viewPrices": "View pricing",
    "home.earlyAccess": "Be the first to try it",
    "home.earlyDesc": "Join our community and get early access, news and exclusive updates from Noctilua.",
    "home.notifyMe": "Notify me",
    "home.fullDetails": "See full details",
    "prices.title": "Plans & Pricing",
    "prices.subtitle": "Three platforms, three levels of power. Every purchase is finalized securely through our official Discord.",
    "prices.basic": "Basic",
    "prices.pro": "Pro",
    "prices.lifetime": "Lifetime",
    "prices.mostPopular": "Most popular",
    "prices.howItWorks": "How it works",
    "prices.howDesc": "When you click Buy on Discord you are redirected to our official server. Our team finalizes the payment and delivers your key securely.",
    "prices.willNotify": "Plans launching soon",
    "prices.willNotifyDesc": "We are wrapping up final details. Join Discord to be the first to know.",
  },
  es: {
    "nav.home": "Inicio",
    "nav.about": "Acerca",
    "nav.help": "Ayuda",
    "nav.faq": "FAQ",
    "nav.prices": "Precios",
    "nav.donate": "Donar",
    "lang.label": "Idioma",
    "currency.label": "Moneda",
    "common.discord": "Discord",
    "common.buyOnDiscord": "Comprar en Discord",
    "common.goToDiscord": "Ir a Discord",
    "common.comingSoon": "Próximamente",
    "common.available": "Disponible",
    "common.month": "/mes",
    "common.once": "único",
    "home.tagline": "El ejecutor más elegante para Roblox. Seguridad, rendimiento y personalización en un solo lugar.",
    "home.unavailable": "NO DISPONIBLE",
    "home.viewPrices": "Ver precios",
    "home.earlyAccess": "Sé el primero en probarlo",
    "home.earlyDesc": "Únete a la comunidad y recibe acceso anticipado, novedades y actualizaciones exclusivas de Noctilua.",
    "home.notifyMe": "Avísame",
    "home.fullDetails": "Ver todos los detalles",
    "prices.title": "Planes y Precios",
    "prices.subtitle": "Tres plataformas, tres niveles de poder. Toda compra se finaliza con seguridad en nuestro Discord oficial.",
    "prices.basic": "Básico",
    "prices.pro": "Pro",
    "prices.lifetime": "De por vida",
    "prices.mostPopular": "Más popular",
    "prices.howItWorks": "Cómo funciona la compra",
    "prices.howDesc": "Al pulsar Comprar en Discord serás redirigido a nuestro servidor oficial. Nuestro equipo finaliza el pago y entrega tu key con seguridad.",
    "prices.willNotify": "Los planes llegan pronto",
    "prices.willNotifyDesc": "Estamos puliendo los últimos detalles. Únete a Discord para ser el primero en enterarte.",
  },
};

function formatPrice(brl: number, currency: Currency, lang: Lang) {
  const value = brl * RATES[currency];
  const fractionDigits = value >= 100 ? 0 : 2;
  try {
    return new Intl.NumberFormat(LOCALE[lang], {
      style: "currency",
      currency,
      maximumFractionDigits: fractionDigits,
      minimumFractionDigits: fractionDigits,
    }).format(value);
  } catch {
    return `${SYMBOLS[currency]} ${value.toFixed(fractionDigits)}`;
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");
  const [currency, setCurrencyState] = useState<Currency>("BRL");

  useEffect(() => {
    try {
      const l = localStorage.getItem("noct.lang") as Lang | null;
      const c = localStorage.getItem("noct.currency") as Currency | null;
      if (l && ["pt", "en", "es"].includes(l)) setLangState(l);
      if (c && ["BRL", "USD", "EUR"].includes(c)) setCurrencyState(c);
    } catch {
      /* noop */
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("noct.lang", l); } catch { /* noop */ }
  };
  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try { localStorage.setItem("noct.currency", c); } catch { /* noop */ }
  };

  const t = (key: string) => DICT[lang][key] ?? DICT.pt[key] ?? key;
  const price = (brl: number) => formatPrice(brl, currency, lang);

  return (
    <I18nContext.Provider value={{ lang, currency, setLang, setCurrency, t, price }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    // Safe fallback so SSR/initial render never crashes
    return {
      lang: "pt" as Lang,
      currency: "BRL" as Currency,
      setLang: () => {},
      setCurrency: () => {},
      t: (k: string) => DICT.pt[k] ?? k,
      price: (brl: number) => formatPrice(brl, "BRL", "pt"),
    } satisfies Ctx;
  }
  return ctx;
}