# NovaTech Solutions — Site institucional

Site institucional para empresa de tecnologia, construído com React, Vite, TypeScript e Tailwind CSS.

## Como correr

```bash
npm install
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

## Build para produção

```bash
npm run build
npm run preview
```

A pasta `dist/` contém os ficheiros estáticos prontos para deploy (Vercel, Netlify, GitHub Pages, etc.).

## Personalizar conteúdo

| Ficheiro | Conteúdo |
|----------|----------|
| `src/data/company.ts` | Nome, contactos, equipa, valores |
| `src/data/services.ts` | Cartões de serviços |
| `src/data/pricing.ts` | Planos e preços |
| `src/data/blog.ts` | Artigos do blog |

## Estrutura

- `/` — Landing page (Início, Serviços, Sobre, Preços, Contacto)
- `/blog` — Lista de artigos
- `/blog/:slug` — Artigo individual

O formulário de contacto simula o envio no cliente (sem backend). Para email real, integre Formspree, Resend ou API própria em `src/components/home/Contact.tsx`.
