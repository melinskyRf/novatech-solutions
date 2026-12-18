# NovaTech Solutions

Site de serviços de tecnologia em Portugal com apresentação comercial e blog.

## Como explorar

Navegue pelos serviços da página inicial, abra `/blog` e selecione um artigo em `/blog/:slug`. Confira o retorno à página inicial pelas âncoras.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/routes/__root.tsx)
- [`src/pages/HomePage.tsx`](src/pages/HomePage.tsx)
- [Dependências e comandos](package.json)

As rotas ativas estão em src/App.tsx. A pasta src/routes contém material anterior de outro protótipo. As páginas de blog usam o layout compartilhado em src/components/layout.

## Validação e publicação

Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
