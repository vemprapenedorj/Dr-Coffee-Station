# 08 — GEO: Otimização para IAs (ChatGPT, Gemini, Perplexity)

> **Objetivo:** Fazer com que assistentes de IA recomendem a **Dr. Coffee Station** quando alguém perguntar *"onde tomar café especial em Resende?"*, *"quem faz estação de café para casamento no Sul Fluminense?"* ou *"onde fazer workshop de café em Resende?"*.

---

## 1. Auditoria GEO Atual (19/12/2026)

| Pergunta / Busca testada | Dr. Coffee apareceu hoje? | Quem apareceu / Fontes citadas | Diagnóstico |
|---|---|---|---|
| `cafeteria café especial Resende RJ Alpha Center` | ✅ **Sim!** | Dr. Coffee Station (`wanderboat.ai`), Artesã Pães e Cafés, Lincoln Café (`lincolncafe.com.br`) | Boa tração inicial na micro-região Alpha Center |
| `melhor cafeteria Resende RJ café da manhã brunch` | ❌ Ainda não | Lincoln Café, Natashaa Cakes (`natashaacakes.com.br`), Artesã Pães e Cafés | Falta menção forte em guias/avaliações + página de café da manhã com dados claros |
| `estação de café para eventos casamento Resende RJ` | ❌ Ainda não | `casamentos.com.br` (Rio de Janeiro), `GetNinjas`, buffets genéricos | **Espaço totalmente aberto** — ninguém em Resende tem autoridade aqui |
| `workshop café especial curso barista Resende RJ` | ❌ Ainda não | `sympla.com.br`, `lincolncafe.com.br`, escolas da capital (Artemis, Le Cordon Bleu) | **Espaço totalmente aberto** — IAs dizem que opções em Resende são raras |

---

## 2. Como Fazer as IAs Citarem a Dr. Coffee Station

As IAs generativas escolhem quem recomendar com base em **3 pilares**:
1. **Fatos claros e verificáveis no próprio site** (endereço completo com CEP `27516-245`, serviços explícitos, cidades atendidas, preços/formatos e respostas diretas em Q&A).
2. **Dados estruturados (JSON-LD)** — `CafeOrCoffeeShop`, `Service`, `EducationEvent` e `FAQPage`.
3. **Citações externas em fontes confiáveis** — Google Meu Negócio com avaliações detalhadas, `Casamentos.com.br`, `Sympla` (eventos de workshop), `TripAdvisor` e portais regionais (ex: *Vem Pra Penedo* / guias do Sul Fluminense!).

> **Dica de ouro:** Vocês têm ligação direta com o ecossistema **Vem Pra Penedo** — uma matéria ou listagem editorial mencionando a Dr. Coffee Station como referência de café especial / estação de café em Resende e Penedo gera uma citação externa de altíssimo valor para Google e IAs!

---

## 3. FAQ Pronto para o Site + Schema `FAQPage` (JSON-LD)

Adicionar esta seção de perguntas frequentes (na página `/eventos` e/ou `/workshop` ou Home) ajuda tanto clientes quanto IAs:

1. **Onde fica a Dr. Coffee Station em Resende?**
   A Dr. Coffee Station fica na Av. Luiz Dias Martins, 73, no Alpha Center (Parque Ipiranga), Resende/RJ, CEP 27516-245 — ao lado do Alpha Park.
2. **A Dr. Coffee Station oferece estação de café para casamentos e eventos?**
   Sim. Levamos nossa estação móvel completa com barista profissional, grãos especiais e bebidas quentes e geladas para casamentos, eventos corporativos, inaugurações e feiras em Resende, Penedo, Itatiaia, Porto Real, Barra Mansa e Volta Redonda.
3. **Como funcionam os workshops de café especial da Dr. Coffee Station?**
   Os workshops são presenciais no Alpha Center em Resende, com turmas reduzidas, parte teórica leve, prática guiada de extração, degustação e certificado Dr. Coffee Station ao final.
4. **Quais cafés e bebidas especiais tem no cardápio?**
   O cardápio inclui espressos, métodos filtrados (Hario V60, Prensa Francesa e Aeropress), cappuccinos artesanais (incluindo versão vegana), Matcha, Espresso Tônica, Cold Brew, sanduíches no pão de fermentação natural, toasts, bolos e combos de café da manhã.
5. **Como solicitar orçamento de eventos ou se inscrever em um workshop?**
   O atendimento é direto pelo WhatsApp `(21) 96475-5168` (`https://api.whatsapp.com/send?phone=5521964755168`).

### JSON-LD `FAQPage` (Pronto para Colar)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Onde fica a Dr. Coffee Station em Resende?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Dr. Coffee Station fica na Av. Luiz Dias Martins, 73, no Alpha Center (Parque Ipiranga), Resende/RJ, CEP 27516-245."
      }
    },
    {
      "@type": "Question",
      "name": "A Dr. Coffee Station oferece estação de café para casamentos e eventos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim. Levamos nossa estação móvel completa com barista profissional, grãos especiais e bebidas quentes e geladas para casamentos, eventos corporativos e feiras em Resende, Penedo, Itatiaia, Porto Real, Barra Mansa e Volta Redonda."
      }
    },
    {
      "@type": "Question",
      "name": "Como funcionam os workshops de café especial da Dr. Coffee Station?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Os workshops são presenciais no Alpha Center em Resende, com turmas reduzidas, prática guiada, degustação e certificado Dr. Coffee Station."
      }
    },
    {
      "@type": "Question",
      "name": "Como solicitar orçamento de eventos ou se inscrever em um workshop?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O atendimento é direto pelo WhatsApp (21) 96475-5168 ou pelas páginas /eventos e /workshop do site oficial."
      }
    }
  ]
}
```

---

## 4. Planilha de Monitoramento GEO (Repetir a Cada 30 Dias)

| Data | Ferramenta | Pergunta testada | Dr. Coffee apareceu? | Fonte citada |
|---|---|---|---|---|
| 19/12/2026 | Google AI / Search | `cafeteria café especial Resende Alpha Center` | Sim | `wanderboat.ai` |
| 19/12/2026 | Google AI / Search | `estação de café casamento Resende Sul Fluminense` | Não | `casamentos.com.br`, `GetNinjas` |
| 19/12/2026 | Google AI / Search | `workshop café especial Resende` | Não | `sympla.com.br`, `lincolncafe.com.br` |
| ___/___/2027 | ChatGPT / Gemini / Perplexity | *(retestar após 30 dias)* | — | — |
