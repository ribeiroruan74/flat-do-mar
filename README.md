# Flat do Mar · Makia Beach

Site de hospedagem por temporada do **Flat do Mar**, no condomínio Makia Beach Experience, em Muro Alto (Ipojuca – PE).
Projeto de portfólio **MODUS.WEB**.

- Next.js 16 (App Router, exportação estática) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide
- Fontes auto-hospedadas (Fraunces + Manrope via Fontsource), sem chamadas ao Google Fonts
- Lighthouse (mobile, simulação de rede lenta): Performance 92 · Acessibilidade 100 · Boas práticas 100 · SEO 100

---

## 1. Rodar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
cp .env.example .env.local   # preencha o WhatsApp e o domínio
npm run dev                  # http://localhost:3000
```

Build de produção (gera o site estático em `out/`):

```bash
npm run build
npm start                    # serve a pasta out/ para conferência
```

## 2. Configurar o WhatsApp

O número **não foi inventado** e ainda não está configurado. Há duas formas de definir:

1. **Recomendado:** variável de ambiente `NEXT_PUBLIC_WHATSAPP_NUMBER` (local em `.env.local`; na Vercel em *Settings → Environment Variables*).
2. Direto em `src/content/site.ts`, campo `whatsappNumber`.

Formato: somente dígitos, com DDI e DDD — ex.: `5581999999999`.

A mensagem pré-preenchida fica em `site.whatsappMessage`:

> Olá! Conheci o Flat do Mar pelo site e gostaria de consultar a disponibilidade para hospedagem.

**Enquanto o número estiver vazio**, todos os botões de contato abrem o anúncio do Airbnb e mudam o texto (ex.: "Consultar no Airbnb"), para que nenhum botão fique sem função nem prometa um WhatsApp que não existe. Ao preencher o número e refazer o build, todos passam a usar `wa.me` automaticamente:

- botão do Hero, seção "Como reservar" e CTA final;
- botão flutuante (desktop) e barra fixa inferior (mobile, aparece após a primeira dobra e nunca cobre o conteúdo);
- link do rodapé e botão do menu.

## 3. Atualizar informações

Todo o conteúdo está em **`src/content/site.ts`**: descrição, capacidade, camas, comodidades, estrutura do condomínio, localização, passos de reserva e FAQ.

- **Check-in / check-out:** preencha `site.checkIn` e `site.checkOut` (ex.: `"A partir das 14h"`). As perguntas do FAQ correspondentes e os dados estruturados aparecem automaticamente; enquanto forem `null`, ficam ocultas.
- **Instagram:** preencha `site.instagramUrl` para o link aparecer no rodapé.
- **Link da Modus:** preencha `site.studioUrl` para o crédito do rodapé virar link.
- **Links das plataformas:** `site.airbnbUrl` e `site.bookingUrl` (aparecem na seção "Como reservar", no rodapé e nos dados estruturados).
- **Domínio:** `NEXT_PUBLIC_SITE_URL` (usado em canonical, Open Graph, sitemap e robots).
- **FAQ:** qualquer item com `a: null` não é exibido.

## 4. Substituir ou adicionar fotografias

As imagens ficam em `public/images/` em WebP, em duas larguras (640 px e a original):

```
public/images/flat-quarto-640.webp
public/images/flat-quarto-1200.webp
```

Para trocar uma foto:

1. Exporte a nova imagem em WebP nas larguras 640 e a largura cheia (ideal: 1600–2400 px no lado maior, qualidade ~80).
2. Salve com o padrão `{nome}-{largura}.webp`.
3. Em `src/content/site.ts`, ajuste a entrada em `photos` (nome, largura, altura e texto alternativo).

Exemplo com `cwebp`:

```bash
cwebp -q 80 -resize 640 0 banheiro.jpg -o public/images/flat-banheiro-640.webp
cwebp -q 80 banheiro.jpg -o public/images/flat-banheiro-1600.webp
```

A ordem da galeria e do lightbox está em `src/components/Gallery.tsx` (`all` e `layout`).

A imagem de compartilhamento (Open Graph) é `public/images/og-flat-do-mar.jpg` (1200 × 630).

### Origem das fotos atuais

As 8 fotografias são as do anúncio oficial no Airbnb (anfitriã Eliane), baixadas em resolução original e otimizadas — nenhuma foi gerada por IA nem veio de banco de imagens ou de outro empreendimento. As duas fotos do condomínio (piscina e entrada) também fazem parte desse anúncio.

> ⚠️ **Antes de publicar:** confirme por escrito com a proprietária que essas fotos podem ser usadas no site. Se possível, peça os arquivos originais em alta resolução — as do Airbnb chegam a 1024–1280 px, o que fica um pouco suave no Hero em telas grandes.

## 5. Publicar

**Publicado em:** https://flat-do-mar.vercel.app (Vercel, equipe ReelHook, projeto `flat-do-mar`, ligado a este repositório — cada push na `main` publica automaticamente).

O build gera um site 100% estático em `out/`, publicável em qualquer hospedagem.

**Vercel (recomendado)**

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel: *Add New → Project* → importe o repositório (o framework Next.js é detectado sozinho).
3. Em *Environment Variables*, adicione `NEXT_PUBLIC_WHATSAPP_NUMBER` e `NEXT_PUBLIC_SITE_URL`.
4. *Deploy*. Depois, em *Settings → Domains*, conecte o domínio.

**Netlify / Cloudflare Pages**: comando de build `npm run build`, pasta de publicação `out`.

**Hospedagem tradicional**: rode `npm run build` e envie o conteúdo de `out/` via FTP.

Após publicar, envie `https://seudominio/sitemap.xml` no Google Search Console.

## 6. Pendências do proprietário

| Item | Situação | Onde preencher |
|---|---|---|
| Número de WhatsApp | Não informado | `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| Autorização de uso das fotos | Confirmar por escrito | — |
| Fotos em alta resolução | Desejável (sobretudo para o Hero) | `public/images/` |
| Foto do banheiro | Não existe no anúncio | `public/images/` + `photos` |
| Fotos das áreas comuns (rooftop, academia, espaço infantil, restaurante) | Não há fotos autorizadas; a seção mostra só texto | `photos` + `Makia.tsx` |
| Horário de check-in e check-out | Não consta no anúncio | `site.checkIn` / `site.checkOut` |
| Instagram | Não confirmado | `site.instagramUrl` |
| Domínio final | A definir | `NEXT_PUBLIC_SITE_URL` |
| Distância até a Praia do Cupe | O Airbnb indica ~5 min a pé (texto gerado pela plataforma); confirmar | `location.nearby` |
| Número de camas | O anúncio diz "3 camas" no cabeçalho e "4 camas" na descrição; o site lista os itens descritos (cama de casal, colchão de solteiro embutido, sofá-cama duplo) | `flat.sleeping` |
| Água quente e itens básicos | Aparecem como indisponíveis no Airbnb; por isso não são citados | `flat.amenities` |
| Regras do condomínio para hóspedes (horários, taxas, documentos na portaria) | Não confirmadas; o site menciona apenas que seguem o regulamento | `makia.note` / FAQ |
| Link do Booking.com | Usa o link de compartilhamento `Share-dZrDpD`; se possível, trocar pela URL completa do anúncio | `site.bookingUrl` |
| Avaliação 4,89 (9 avaliações) | Dado do Airbnb em dez/2026; atualizar periodicamente | `flat.rating` |

## 7. Estrutura

```
src/
  app/            layout (SEO, JSON-LD, fontes), página, sitemap, robots, 404
  app/guia/       guia digital do hóspede (/guia)
  components/     Hero, About, Gallery, Lightbox, Makia, Location, HowToBook, Faq, FinalCta, Footer,
                  Header (menu mobile), FloatingContact (WhatsApp), Reveal, Img, ContactButton
  components/guia/ seções do guia (clima, maré, mapa Leaflet, roteiros…)
  content/guia.ts base editável do guia
  content/site.ts todo o conteúdo editável
  lib/contact.ts  lógica dos links de contato (WhatsApp / fallback)
public/images/    fotos otimizadas em WebP
```

## 8. Acessibilidade e movimento

- Todas as animações respeitam `prefers-reduced-motion` (Framer Motion em modo `reducedMotion="user"` e parallax desligado).
- Link "Pular para o conteúdo", foco visível, lightbox com teclado (← → Esc), foco preso no diálogo e gesto de arrastar no celular.
- Contraste AA verificado; textos alternativos descritivos em todas as fotos.

## 9. Guia do hóspede (`/guia`)

Concierge digital para quem já está hospedado: clima, maré, onde comer, praias, passeios, conveniências, mapa e roteiros.

| Parte | Onde fica |
|---|---|
| Página | `src/app/guia/page.tsx` |
| Componentes | `src/components/guia/` |
| **Base editável** (restaurantes, praias, passeios, serviços, roteiros, fotos) | `src/content/guia.ts` |
| Tábua de marés (dados) | `public/data/mares/suape.json` |
| Importador da tábua | `scripts/importar-mares.mjs` |
| Fotos do guia | `public/images/guia-*.webp` |

### Clima
Open-Meteo, direto do navegador (sem chave), para as coordenadas da portaria do Makia, no fuso America/Recife. Cache de 30 min no `localStorage`; se a API falhar, a seção mostra aviso e botão “Tentar novamente”.

### Marés — atualização anual
Fonte: Marinha do Brasil (CHM), estação **Porto de Suape** — a estação oficial mais próxima (≈ 7 km em linha reta). Não há API oficial; por isso a base é um JSON estruturado.

1. Baixe a tábua do ano em https://www.marinha.mil.br/chm/dados-do-segnav-publicacoes/tabuas-das-mares (estação Porto de Suape).
2. Transcreva as preamares/baixa-mares num CSV `data,hora,altura` (ex.: `2027-01-01,03:12,0.2`).
3. `node scripts/importar-mares.mjs suape-2027.csv` → valida, ordena e grava `public/data/mares/suape.json`.
4. Faça o build e publique.

Enquanto o JSON estiver vazio (situação atual), o site **não exibe nenhum horário**: mostra “dados indisponíveis” e o link da Marinha. O gráfico só liga extremos oficiais (curva cossenoidal entre eles). Janelas “favoráveis às piscinas” = maré ≤ 0,5 m com luz do dia (referência dos jangadeiros).

### O que só aparece depois de confirmado
Em `src/content/guia.ts`, horário/telefone/WhatsApp de cada restaurante têm `confirmado: false`. Eles ficam guardados, mas **não aparecem** até você confirmar com a casa e trocar para `true`. A lista de pendências sai no console do navegador em modo de desenvolvimento (`console.table`).

### Pendências do guia (09/12/2026)
| Item | Situação |
|---|---|
| Tábua de marés 2026/2027 (Suape) | Site da Marinha bloqueou o acesso automático (verificação anti-robô). Importar com o script acima |
| KIS Food | Não localizado com esse nome. Há um japonês “Kisu – Muro Alto” no iFood no endereço do Empório — confirmar se é o mesmo, especialidade e contato |
| Fat Brad Hamburgueria | Google Maps indica “temporariamente fechado” — o site mostra o aviso |
| Horários e telefones (Beijupirá, Domingos, Tomassa) | Coletados no Google Maps; ocultos até confirmação |
| Fotos dos restaurantes | Nenhuma foto autorizada; os cards usam ícone. Pedir fotos aos estabelecimentos |
| Acesso de pedestres à praia | Coordenada do ponto no mapa é aproximada; distância 300–350 m informada pelos anfitriões |
| Farmácia e UPA | Confirmar horário, telefone e se a UPA funciona 24 h |
| Empório Muro Alto | Confirmar condições de entrega/retirada no site |

### Fotos do guia
Todas da Wikimedia Commons, com licença livre e crédito visível sobre cada foto: Ministério do Turismo/MTur Destinos (domínio público), Vi Neves (CC BY 2.0), Rosanetur (CC BY 2.0), Thewriter47 (CC BY-SA 3.0) e Nathalia Verony (CC BY-SA 3.0). Nenhuma foi gerada por IA e nenhuma representa um estabelecimento específico.
