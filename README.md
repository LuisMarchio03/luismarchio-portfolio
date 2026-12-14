# Portfólio — Luís Gabriel Marchió Batista

Portfólio pessoal de **Luís Gabriel Marchió Batista**, desenvolvedor full stack com
foco em backend, arquitetura de software e cloud. Experiência com sistemas de
gestão hospitalar, ERP, CRM e plataformas de educação.

## Seções

- **Sobre** — manifesto, trajetória resumida e ficha técnica
- **Como eu penso sistemas** — diagrama animado do fluxo de uma requisição
  (simulação visual) e princípios de arquitetura
- **Projetos** — Aloy (assistente pessoal local e modular) e 8-bit Chronicles
  (blog técnico), em sticky stacking cards
- **Skills** — stack por categoria e frentes de atuação (sem percentual inventado)
- **Trajetória** — Promédico Gestão Hospitalar, Digital Software, Delivery ALPV e B9 Sistemas
- **Formação & ensino** — Bacharelado em Sistemas de Informação (UNIFIMES) e atuação acadêmica
- **Roadmaps** — planos de estudo em andamento (DevSecOps, pós + docência, trilhas)
- **Blog** — posts do [8-bit Chronicles](https://8-bit-chronicles-blog.vercel.app)
- **Contato** — formulário que compõe um e-mail (`mailto:`), botão magnético e redes sociais

## Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 6](https://vite.dev) com `@vitejs/plugin-react`
- [Tailwind CSS 4](https://tailwindcss.com) (preflight + tokens em `src/global.css`)
- [GSAP](https://gsap.com) + ScrollTrigger para animação e
  [Lenis](https://lenis.darkroom.engineering) para scroll suave
  (tudo respeita `prefers-reduced-motion`)
- [Lucide](https://lucide.dev) para ícones
- Fontes locais (Anton, Archivo, Space Mono) em `src/assets/fonts/` —
  sem depender de Google Fonts em runtime

## Design — Dark Alternative Editorial

Identidade grunge/gótica/punk: preto, carvão, osso e vinho; tipografia Anton
gigante sólida + outline, foto P&B colada com fita e adesivos, grão de filme,
bordas duras e marquee inclinado. Animações: preloader com contador, reveal de
nome por máscara, manifesto palavra a palavra com scrub, skew conforme a
velocidade do scroll, diagrama de arquitetura com pulsos, projetos em sticky
stacking com parallax interno, botão magnético e menu mobile em cortina vinho.

## Rodando localmente

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # build de produção (tsc + vite)
npm run lint     # ESLint
npm run preview  # pré-visualização do build
```

## Estrutura

```
src/
  components/   seções da página + shared.tsx (SectionHead, Magnetic)
  data/         projetos, posts do blog e roadmaps
  lib/          anim.ts (GSAP/ScrollTrigger) e nav.ts
  global.css    sistema visual Dark Alternative
public/         imagens, currículo em PDF e favicon
```

## Contato

- E-mail: luisgabrielmarchio75@gmail.com
- GitHub: [@LuisMarchio03](https://github.com/LuisMarchio03)
- LinkedIn: [Luís Gabriel Marchió Batista](https://www.linkedin.com/in/lu%C3%ADs-gabriel-marchi%C3%B3-batista-4a8b58287/)
