# RSILVA Construtora — Landing page

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · Lucide

## Rodar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Estrutura
```
src/
  app/          layout (SEO, fontes, JSON-LD), page, globals.css (tema e animações)
  components/   Header, WhatsAppFloat
  sections/     Hero, About, Services, Capacity, Contact, Footer
  animations/   Reveal (entrada no scroll), CountUp (contagem)
  hooks/        useInView, useTypewriter
  lib/config.ts dados da empresa, telefones, links, serviços (editar aqui)
public/images/  logo.png, hero.jpg, services/*.jpg
```

## Conteúdo para ajustar
- `src/lib/config.ts`: URL do Facebook e domínio (`TODO`).
- Fotos: `public/images/hero.jpg` e `public/images/services/{brocas,estacas,tubuloes,sondagens,locacao}.jpg`. Sem elas, aparece um padrão técnico. Use apenas imagens ilustrativas identificadas ou fotos reais da empresa.
- Favicon: gerar versão quadrada do símbolo RS (`src/app/icon.png`).

## Deploy
Vercel: importar o repositório, sem configuração extra.
