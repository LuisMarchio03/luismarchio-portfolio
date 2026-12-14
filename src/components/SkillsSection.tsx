import { useLayoutEffect, useRef } from "react"
import { gsap, prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

/* Sem radar nem percentual inventado: categorias reais + frentes qualitativas. */
const CATEGORIES = [
  { title: "Backend", skills: ["Node.js", "Golang", "C#", "TypeScript", "APIs e microsserviços"] },
  {
    title: "Desenvolvimento com IA",
    skills: [
      "Claude Code",
      "Codex",
      "Antigravity",
      "Agentes de IA e orquestração",
      "MCP — Model Context Protocol",
      "RAG — retrieval-augmented generation",
      "Skills e tools para agentes",
      "Prompt engineering para engenharia",
      "Revisão e validação de código gerado por IA",
    ],
  },
  { title: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Cloud & DevOps", skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"] },
  { title: "Ferramentas", skills: ["Git", "GitHub", "Electron", "Python"] },
]

const FOCUS = [
  { label: "Backend e APIs", level: "Foco principal", width: 0.92 },
  { label: "Arquitetura de software e cloud", level: "Especialização em curso", width: 0.76 },
  { label: "Engenharia assistida por IA", level: "Prática diária, com revisão humana", width: 0.84 },
  { label: "Frontend web", level: "Uso frequente", width: 0.7 },
  { label: "DevSecOps e cybersecurity", level: "Em aprofundamento", width: 0.42 },
]

const IN_MOTION = [
  {
    title: "Especialização em curso",
    desc: "Arquitetura de software, cloud e cybersecurity — aprofundando a frente que já é o meu foco.",
  },
  {
    title: "Pesquisa: TCC + BrigidAI",
    desc: "Microsserviços, escalabilidade e custo operacional aplicados a imagens médicas DICOM. Detalhes na seção Pesquisa.",
  },
  {
    title: "IA no fluxo de engenharia",
    desc: "Agentes, MCP, RAG e skills como parte do processo real de desenvolvimento — geração assistida, revisão humana e validação antes de qualquer entrega.",
  },
  {
    title: "Ensino na UNIFIMES",
    desc: "Monitoria de algoritmos e aulas práticas de DevOps — aprender ensinando, sem sair da sala de aula.",
  },
]

export const SkillsSection = () => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".focus-bar .fill").forEach((fill, i) => {
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.15,
            delay: i * 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: fill, start: "top 90%" },
          },
        )
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="habilidades" aria-labelledby="habilidades-titulo" ref={ref}>
      <SectionHead
        no="05"
        id="habilidades-titulo"
        title={
          <>
            Arsenal <span className="out">técnico</span>
          </>
        }
      />
      <p className="sec-lead" data-reveal>
        A stack que uso no dia a dia, organizada por frente — sem percentual
        inventado. A barra mostra ênfase de atuação, não uma nota medida.
      </p>

      <div className="skill-rows">
        {CATEGORIES.map((cat, i) => (
          <div className="skill-row skew-el" key={cat.title} data-reveal>
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{cat.title}</h3>
            <div className="tags">
              {cat.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="focus-grid">
        <div data-reveal>
          <h3
            style={{
              fontFamily: "Anton, sans-serif",
              fontWeight: 400,
              textTransform: "uppercase",
              fontSize: "clamp(24px,3vw,36px)",
              marginBottom: 30,
            }}
          >
            Frentes de atuação
          </h3>
          {FOCUS.map((f) => (
            <div className="focus-bar" key={f.label}>
              <div className="lbl">
                <b>{f.label}</b>
                <span>{f.level}</span>
              </div>
              <div className="track" role="img" aria-label={`${f.label}: ${f.level}`}>
                <div className="fill" style={{ width: `${f.width * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="service-list" data-reveal>
          {IN_MOTION.map((s, i) => (
            <article key={s.title}>
              <span className="n">→ 0{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
