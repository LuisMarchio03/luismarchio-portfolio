import { useLayoutEffect, useRef } from "react"
import { gsap, prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

/*
  Serviços na identidade Dark Alternative: linhas editoriais numeradas
  com hover vinho (mesma linguagem do blog), reveal em stagger.
  Preço sempre "sob consulta" — escopo primeiro, número depois.
  Nada de cliente, métrica ou pacote inventado.
*/
type Service = {
  title: string
  desc: string
  audience: string
  deliverables: string[]
}

const SERVICES: Service[] = [
  {
    title: "Consultoria em arquitetura & backend",
    desc: "Desenho e evolução de arquiteturas backend e cloud: onde dividir, onde não dividir, e o que cada decisão custa depois. Trade-off explícito, sem modinha de microsserviço para tudo.",
    audience: "Empresas e times com sistema crescendo — ou doendo — em produção",
    deliverables: [
      "Mapa da arquitetura atual e dos gargalos",
      "Proposta de evolução com trade-offs e custos",
      "Plano de migração em etapas, sem big bang",
    ],
  },
  {
    title: "Revisão de arquitetura",
    desc: "Um olhar de fora, com relatório direto: acoplamento, pontos únicos de falha, observabilidade, segurança da pipeline e onde o custo de cloud está vazando.",
    audience: "Quem já tem sistema no ar e quer saber onde ele quebra antes de quebrar",
    deliverables: [
      "Relatório de riscos priorizados por impacto",
      "Recomendações práticas, ordenadas por esforço × retorno",
      "Sessão de devolutiva para discutir cada ponto",
    ],
  },
  {
    title: "Desenvolvimento de software & APIs",
    desc: "Sistemas e APIs sob medida, do desenho ao deploy: backend em C#/.NET, Node.js, Golang ou TypeScript, com fila, retry, idempotência e observabilidade desde o primeiro commit.",
    audience: "Produtos que precisam de backend confiável, não só de tela bonita",
    deliverables: [
      "API documentada e testável",
      "Deploy com CI/CD e monitoramento",
      "Código organizado para outro dev continuar",
    ],
  },
  {
    title: "Desenvolvimento de sites",
    desc: "Sites e aplicações web responsivas, rápidos e com identidade própria — do backend à interface, sem template genérico com a sua logo colada.",
    audience: "Profissionais, empresas e projetos que querem presença web de verdade",
    deliverables: [
      "Site responsivo, do mobile ao desktop",
      "Performance e acessibilidade levadas a sério",
      "Publicação e orientação para manter depois",
    ],
  },
  {
    title: "UI/UX",
    desc: "Interface com hierarquia, ritmo e movimento que serve ao conteúdo — não enfeite. Este portfólio é o exemplo vivo: editorial, animado e direto ao ponto.",
    audience: "Produtos e sites que funcionam, mas parecem todos iguais",
    deliverables: [
      "Direção visual e sistema de componentes",
      "Protótipo navegável das telas principais",
      "Guia de uso para manter a identidade consistente",
    ],
  },
  {
    title: "Aulas — DevOps & programação",
    desc: "Aulas práticas, mão no teclado: DevOps, CI/CD, containers e fundamentos de programação. Experiência real de sala: monitoria de algoritmos e aulas práticas de DevOps na UNIFIMES.",
    audience: "Instituições de ensino, turmas e times que querem aprender fazendo",
    deliverables: [
      "Plano de aula com prática guiada",
      "Material de apoio e exercícios",
      "Turma saindo com pipeline funcionando, não só com slide",
    ],
  },
  {
    title: "Palestras",
    desc: "Arquitetura de software, backend, cloud e DevOps sem hype: o que funciona em produção, o que só funciona no slide, e como decidir entre os dois.",
    audience: "Eventos, comunidades dev, semanas acadêmicas e empresas",
    deliverables: [
      "Tema ajustado ao público e ao tempo do evento",
      "Exemplos de sistemas reais, não teoria solta",
      "Espaço para perguntas e discussão",
    ],
  },
  {
    title: "Mentoria",
    desc: "Acompanhamento para quem está construindo carreira em backend, arquitetura e cloud: plano de estudo, revisão de projeto e as decisões que ninguém conta no tutorial.",
    audience: "Devs em início de carreira ou migrando para backend/cloud",
    deliverables: [
      "Plano de evolução com metas verificáveis",
      "Revisão de código e de projeto pessoal",
      "Encontros periódicos de acompanhamento",
    ],
  },
]

export const ServicesSection = ({
  onNavigate,
}: {
  onNavigate: (id: string) => void
}) => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-row",
        { y: 52, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".service-rows", start: "top 85%", once: true },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="servicos" aria-labelledby="servicos-titulo" ref={ref}>
      <SectionHead
        no="10"
        id="servicos-titulo"
        title={
          <>
            Servi<span className="out">ços</span>
            <span className="wine">.</span>
          </>
        }
      />
      <p className="sec-lead" data-reveal>
        O que eu faço por você, sem pacote fechado nem preço de prateleira:
        primeiro a gente entende o problema, depois eu proponho escopo e
        valor. Tudo sob consulta — o número nasce da conversa, não de uma
        tabela inventada.
      </p>

      <div className="status-stamps" data-reveal aria-label="Como funciona a contratação">
        <span className="stamp">Preço: sob consulta</span>
        <span className="stamp bone">Escopo primeiro, número depois</span>
        <span className="stamp outline">Mineiros-GO · remoto para o Brasil</span>
      </div>

      <div className="service-rows">
        {SERVICES.map((service, i) => (
          <article className="service-row skew-el" key={service.title}>
            <span className="n" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="service-main">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <p className="audience">
                <span>Para quem:</span> {service.audience}
              </p>
            </div>
            <div className="service-side">
              <p className="deliverables-label">Entregáveis</p>
              <ul className="deliverables">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="service-cta">
                <span className="price">Sob consulta</span>
                <button
                  type="button"
                  className="go"
                  onClick={() => onNavigate("contato")}
                  aria-label={`Pedir orçamento de ${service.title} na seção de contato`}
                >
                  <span className="circ" aria-hidden>↗</span>
                  Pedir orçamento
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="services-band" data-reveal>
        <p className="services-band-title">
          Tem um sistema pra tirar do papel — ou pra parar de cair?
        </p>
        <div className="research-cta">
          <button type="button" className="btn solid" onClick={() => onNavigate("contato")}>
            Vamos conversar ↗
          </button>
          <a className="btn" href="mailto:luisgabrielmarchio75@gmail.com">
            luisgabrielmarchio75@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
