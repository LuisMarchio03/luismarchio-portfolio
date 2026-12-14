export type Project = {
  title: string;
  /** uma linha: o que é / para quem */
  tagline: string;
  desc: string;
  /** pontos concretos do que o projeto faz (sem métricas inventadas) */
  highlights: string[];
  image: string;
  imageAlt: string;
  tech: string[];
  link: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    title: "Aloy",
    tagline: "Assistente pessoal local e modular",
    desc: "Assistente virtual pessoal, local e modular, projetada para centralizar e automatizar tarefas do dia a dia. Esta versão implementa a interface desktop em Electron, com interação direta com o sistema operacional, integração com APIs e suporte a comandos de voz.",
    highlights: [
      "Interface desktop em Electron, integrada ao sistema operacional",
      "Arquitetura modular com microsserviços",
      "Comandos de voz e integração com APIs",
    ],
    image: "/aloy-cover.svg",
    imageAlt: "Capa da Aloy: janela desktop com comandos de voz, selo de experimento",
    tech: ["Next.js", "TypeScript", "Node.js", "Python", "Golang", "Microsserviços", "DevOps"],
    link: "https://github.com/LuisMarchio03/aloy-desktop-electron-v0",
    linkLabel: "Ver código no GitHub",
  },
  {
    title: "8-bit Chronicles",
    tagline: "Blog técnico com identidade retrô",
    desc: "Blog técnico e pessoal onde a nostalgia do pixel art encontra as inovações da era digital. DevLogs, arquitetura de software, games retrô e reflexões sobre a carreira dev — tudo com uma identidade visual marcante.",
    highlights: [
      "DevLogs de arquitetura e observabilidade",
      "Identidade visual em pixel art",
      "Artigos de tecnologia e games retrô",
    ],
    image: "/blog-cover.svg",
    imageAlt: "Capa do 8-bit Chronicles: tela inicial arcade, sem filtro",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://8-bit-chronicles-blog.vercel.app",
    linkLabel: "Visitar o blog",
  },
  // BrigidAI não entra aqui: ele vive na seção Pesquisa, junto do TCC
  // (dados em src/data/tcc.ts).
];
