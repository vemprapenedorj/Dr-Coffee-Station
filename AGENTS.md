# Dr. Coffee Station

> Projeto importado para `clientes/` do MazyOS em 19/12/2026 (origem: `F:\Github\Dr-Coffee-Station`, repositório `vemprapenedorj/Dr-Coffee-Station`). Pasta dedicada — instruções aqui sobrescrevem as da raiz quando relevantes.

## Sobre

Site institucional da **Dr. Coffee Station** (Penedo/RJ), construído com Next.js 16 (App Router) + React 19 + Tailwind CSS v4, preparado para deploy gerenciado na **Hostinger** (Node.js Web App). Também mantém compatibilidade alternativa com `vinext`/Cloudflare.

## Tipo

Cliente ativo (site institucional em evolução)

## Estrutura do projeto

- `app/` — rotas App Router: `/`, `/sobre`, `/cardapio`, `/servicos`, `/eventos`, `/experiencias`, `/workshop`, `/loja`, `/blog`, `/contato`, além de `robots.ts`, `sitemap.ts` e `manifest.ts`.
- `components/` — componentes reutilizáveis (`SiteHeader`, `SiteFooter`, `Brand`, `InteractiveMap`, `StructuredData`, `ArticleCard`, `WorkshopGallery`, `SocialIcon`).
- `content/` — dados e textos estruturados (`site.ts`, `blog.ts`, `shop.ts`, `workshops.ts`).
- `public/` — imagens e ativos públicos (inclui 13 fotos `.jpeg` novas de 19/12/2026 já organizadas/renomeadas, ainda não commitadas).
- `db/` e `drizzle/` — estrutura opcional de banco de dados (D1/Drizzle).
- `docs/` e `tests/` — documentação e testes de renderização HTML.

## Estado atual (análise inicial)

- Branch: `main` (`origin`: `https://github.com/vemprapenedorj/Dr-Coffee-Station.git`).
- Alterações pendentes no Git:
  - Modificados: `app/page.tsx`, `app/sobre/page.tsx`, `content/blog.ts`, `content/site.ts`, `content/workshops.ts`.
  - Removido: `public/favicon.svg` (verificar antes de commitar).
  - Novos (untracked): `AGENTS.md`, `CLAUDE.md`, `briefing.md`, `app/eventos/` e 13 imagens em `public/` (`Cafés (1)-(2).jpeg`, `Estação para eventos.jpeg`, `Galeria (1)-(5).jpeg`, `Workshop (1)-(5).jpeg`).
- `node_modules` e `.sites-runtime` já estão presentes nesta pasta (`.next`, `dist`, `.vinext` e `.wrangler` não foram copiados).
- Variável obrigatória para produção na Hostinger: `NEXT_PUBLIC_SITE_URL` (URL sem barra final).

## Comandos principais

- `npm install` — instalar dependências nesta pasta
- `npm run dev` — servidor de desenvolvimento Next.js
- `npm run build` — build Next.js (Hostinger)
- `npm run start` — iniciar build Next.js
- `npm run typecheck` — checagem de tipos TypeScript

## Contexto que herda da raiz

Esse projeto herda automaticamente o tom de voz, marca e contexto do negócio definidos em `_memoria/` e `identidade/` da raiz do MazyOS. Não duplicar essas informações aqui.
