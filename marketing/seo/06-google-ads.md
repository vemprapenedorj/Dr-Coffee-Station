# 06 — Estrutura de Campanhas Google Ads (Dr. Coffee Station)

> **Objetivo:** Capturar demanda de alta intenção imediata (orçamentos de Estação de Café para Eventos + visitas locais no Alpha Center + inscrições em Workshops) sem desperdiçar verba em buscas genéricas.
> *Nota: Sem inventar CPC exato — o custo por clique real será validado nos primeiros 14 dias no Google Ads. Os valores de orçamento abaixo são sugestões iniciais de teste para mercado local.*

---

## 1. Estrutura Recomendada (2 Campanhas Separadas)

### Campanha 1 — Rede de Pesquisa: Estação de Café para Eventos (B2B + Casamentos)
- **Objetivo:** Leads qualificados no WhatsApp (`https://api.whatsapp.com/send?phone=5521964755168`)
- **Página de destino:** `/eventos`
- **Segmentação geográfica:** Raio de **45 km** a partir de Resende/RJ (cobre Resende, Penedo, Itatiaia, Porto Real, Quatis, Barra Mansa e Volta Redonda) — opção *"Presença: pessoas na região"*.
- **Orçamento sugerido de teste:** R$ 20 a R$ 35/dia (foco em ticket alto; 1 único evento fechado já paga meses de anúncio).
- **Estratégia de lance:** Maximizar Cliques (com limite de CPC manual nos primeiros 15 dias) → migrar para Maximizar Conversões (clique no botão WhatsApp) após 15–20 conversões.

**Grupo de Anúncios 1A — Casamentos & Festas**
- Palavras-chave (correspondência de frase e exata):
  - `"estação de café para casamento"`
  - `"estação de café casamento resende"`
  - `"estação de café casamento sul fluminense"`
  - `"coffee bar para casamento"`
  - `"carrinho de café para eventos"`
  - `"barista para casamento"`
  - `"ilha de café para festa"`

**Grupo de Anúncios 1B — Corporativo & Coffee Break**
- Palavras-chave:
  - `"coffee break corporativo resende"`
  - `"estação de café para eventos corporativos"`
  - `"barista para eventos resende"`
  - `"café especial para eventos empresa"`
  - `"estação de café para feiras"`

---

### Campanha 2 — Rede de Pesquisa Local: Cafeteria & Workshops (Resende)
- **Objetivo:** Visitas à loja (Google Maps / rotas) e inscrições em workshops
- **Página de destino:** `/` (Grupo 2A) e `/workshop` (Grupo 2B)
- **Segmentação geográfica:** Raio de **12 km** a partir do Alpha Center, Resende/RJ.
- **Orçamento sugerido de teste:** R$ 15 a R$ 25/dia (rodar apenas nos horários de funcionamento da cafeteria para o Grupo 2A).

**Grupo de Anúncios 2A — Cafeteria & Café da Manhã**
- Palavras-chave:
  - `"cafeteria em resende"`
  - `"café especial resende"`
  - `"café da manhã em resende"`
  - `"cafeteria alpha center"`
  - `"brunch resende"`
  - `"onde tomar café em resende"`

**Grupo de Anúncios 2B — Workshops de Café**
- Palavras-chave:
  - `"workshop café especial resende"`
  - `"curso barista resende"`
  - `"curso de café sul fluminense"`
  - `"degustação de café especial resende"`

---

## 2. Lista de Palavras-Chave Negativas (Aplicar em Todas as Campanhas)

`grátis`, `gratuito`, `receita`, `como fazer`, `máquina de café`, `cafeteira`, `cápsula`, `nespresso`, `dolce gusto`, `vaga`, `emprego`, `currículo`, `salário`, `franquia`, `atacado barato`, `mercado`, `supermercado`, `pdf`, `download`, `youtube`, `olx`, `mercado livre`

---

## 3. Copies Prontas (Anúncio Responsivo de Pesquisa — RSA)

### RSA — Estação de Café para Eventos (`/eventos`)
**Headlines (até 30 caracteres):**
1. Estação de Café para Eventos
2. Café Especial no Seu Evento
3. Casamentos e Corporativos
4. Barista no Sul Fluminense
5. Dr. Coffee Station Eventos
6. Estrutura Móvel Completa
7. Sem Frete da Capital (RJ)
8. Orçamento Rápido no WhatsApp
9. Cafés Quentes e Gelados
10. Grãos Especiais na Hora
11. Atendemos Resende e Região
12. Experiência para Convidados

**Descriptions (até 90 caracteres):**
1. Levamos nossa estação móvel e barista para casamentos e eventos em Resende e região.
2. Cafés especiais, cappuccinos e drinks gelados preparados na hora. Peça seu orçamento!
3. Estrutura local no Sul Fluminense sem taxa de deslocamento da capital. Fale no WhatsApp.
4. Surpreenda seus convidados com aroma, sabor e atendimento acolhedor da Dr. Coffee.

### Extensões Obrigatórias
- **Local:** Vincular ao perfil do Google Meu Negócio (essencial para aparecer no Google Maps).
- **Sitelinks:** `Ver Cardápio` (`/cardapio`) | `Estação para Eventos` (`/eventos`) | `Workshops com Certificado` (`/workshop`) | `Como Chegar` (`/#localizacao`).
- **Frases de destaque:** `Alpha Center — Resende/RJ` | `Grãos Especiais Selecionados` | `Orçamento via WhatsApp` | `Turmas com Certificado`.

---

## 4. Avaliação da Landing Page

- **`/eventos`:** Excelente base visual — vídeo vertical `9:16`, formatos claros, galeria real e botão direto para o WhatsApp. **Ajuste recomendado antes de ligar ads:** comprimir o vídeo MP4 (≤ 5 MB) e configurar evento de conversão no clique do botão WhatsApp (Google Tag / GTM).
- **`/workshop`:** Pronta para receber tráfego — tem próximo workshop em destaque, galeria com fotos reais de certificados e botão WhatsApp.
