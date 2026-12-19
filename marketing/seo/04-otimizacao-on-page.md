# 04 — Auditoria e Otimização On-Page (Site Dr. Coffee Station)

> **Base:** Auditoria real do código em `app/`, `components/` e `content/` em 19/12/2026.

---

## 1. Mapeamento Página → Palavra-chave → Meta Tags Recomendadas

| Página | Keyword Principal | Title Sugerido (50–60 chars) | Meta Description Sugerida (150–160 chars) | H1 Atual / Sugerido |
|---|---|---|---|---|
| `/` (Home) | `cafeteria café especial resende` | `Dr. Coffee Station \| Cafeteria de Café Especial em Resende` | `Cafeteria de cafés especiais no Alpha Center, em Resende. Cappuccinos, métodos filtrados, bebidas geladas, café da manhã, workshops e eventos.` | `Café especial, bons encontros.` *(OK — manter)* |
| `/cardapio` | `cardápio cafeteria resende` | `Cardápio \| Cafés Especiais, Brunch e Doces em Resende` | `Confira o cardápio completo da Dr. Coffee Station no Alpha Center: espressos, filtrados, matcha, sanduíches artesanais, toasts e café da manhã.` | `Cardápio Dr. Coffee Station` *(OK)* |
| `/eventos` | `estação de café para eventos resende` | `Estação de Café para Eventos e Casamentos \| Resende e RJ` | `Leve a estação móvel de café especial com barista da Dr. Coffee para casamentos, eventos corporativos e feiras em Resende e Sul Fluminense.` | `O café especial da Dr. Coffee no seu evento.` *(OK)* |
| `/workshop` | `workshop café especial resende` | `Workshops de Café Especial com Certificado em Resende` | `Participe dos workshops presenciais de café especial no Alpha Center, em Resende. Prática guiada, degustação, certificado e turmas reduzidas.` | `Aprenda, deguste e vivencie a cultura do café especial.` *(OK)* |
| `/sobre` | `dr coffee station alpha center` | `Nossa História \| Dr. Coffee Station no Alpha Center` | `Conheça a história da Dr. Coffee Station, nascida em família para levar a cultura do café especial, acolhimento e boas pausas a Resende.` | `Um café para acolher bons momentos.` *(OK)* |
| `/blog` | `blog café especial resende` | `Blog Dr. Coffee \| Dicas de Café Especial e Resende` | `Guias práticos sobre métodos de extração, cappuccinos, café da manhã a dois e a cultura do café especial em Resende e região.` | `Blog Dr. Coffee` *(OK)* |

---

## 2. Problemas Técnicos Encontrados na Auditoria Real do Site

| Item | Status Atual | Ação Necessária |
|---|---|---|
| **`app/sitemap.ts` incompleto** | ❌ **Pendente** | A nova página **`/eventos`** (nosso maior oceano azul de SEO!) **não está listada no `sitemap.ts`**, e `lastModified` está travado em `"2026-07-23"`. Incluir `/eventos` com `priority: 0.9`. |
| **`NEXT_PUBLIC_SITE_URL` em produção** | ⚠️ **Verificar** | Em `content/site.ts`, o fallback é `http://localhost:3000`. Garantir que na Hostinger esteja configurado com o domínio oficial HTTPS sem barra final. |
| **`openingHours` no `siteConfig`** | ⚠️ **Vazio (`null`)** | Preencher os horários reais de funcionamento em `content/site.ts` para alimentar o schema `CafeOrCoffeeShop` do Google. |
| **`public/favicon.svg` removido** | ⚠️ **Verificar** | Confirmar se `app/icon.*` ou `favicon.ico` está cobrindo o ícone da aba em todos os navegadores. |
| **Vídeo MP4 de 15 MB em `/eventos`** | ⚠️ **Otimizar** | O arquivo `victor.drcoffee__2026-11-28T110202.000Z.mp4` tem ~15 MB; ao editar a versão final, comprimir para **≤ 5 MB** (H.264 720p) para não pesar na banda/carregamento mobile. |
| **Links internos para `/eventos`** | ⚠️ **Melhorar** | Adicionar link contextual na Home e nos posts do Blog apontando para `/eventos` (ex: "Levamos nossa estação de café para eventos em Resende"). |
| **Alt text das imagens** | ✅ **Feito** | Todas as imagens novas possuem `alt` descritivo em português. |
| **Mobile-friendly e Header** | ✅ **Feito** | Menu mobile e cabeçalho fixo ajustados e leves. |
| **Canonical, Robots, Open Graph** | ✅ **Feito** | `robots.ts`, `manifest.ts` e `metadata` configurados nas rotas principais. |

---

## 3. Schema Markup (JSON-LD) Pronto para Reforçar o Site

### A. `CafeOrCoffeeShop` (para `app/layout.tsx` / Home)
```json
{
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Dr. Coffee Station",
  "description": "Cafeteria de cafés especiais no Alpha Center em Resende (RJ), com workshops presenciais e estação móvel de café para eventos.",
  "url": "https://SEUDOMINIO.com.br",
  "telephone": "+5521964755168",
  "priceRange": "$$",
  "servesCuisine": ["Café Especial", "Cafeteria", "Brunch", "Confeitaria"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Luiz Dias Martins, 73 — Alpha Center, Parque Ipiranga",
    "addressLocality": "Resende",
    "addressRegion": "RJ",
    "postalCode": "27516-245",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -22.4820086,
    "longitude": -44.4671952
  },
  "sameAs": [
    "https://www.instagram.com/dr.coffeestation/"
  ]
}
```

### B. `Service` (para `app/eventos/page.tsx`)
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Estação Móvel de Café Especial para Eventos",
  "provider": {
    "@type": "CafeOrCoffeeShop",
    "name": "Dr. Coffee Station"
  },
  "areaServed": ["Resende", "Penedo", "Itatiaia", "Porto Real", "Barra Mansa", "Volta Redonda"],
  "serviceType": "Coffee Bar e Barista para Casamentos, Eventos Corporativos e Feiras",
  "description": "Estrutura móvel completa com barista profissional, grãos selecionados e bebidas quentes e geladas preparadas na hora."
}
```
