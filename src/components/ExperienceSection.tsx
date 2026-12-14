import { useLayoutEffect, useRef } from "react"
import { gsap, prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

const EXPERIENCES = [
  {
    period: "2024 — hoje",
    role: "Desenvolvedor de Software Pleno",
    company: "Promédico Gestão Hospitalar",
    desc: "Desenvolvimento de novas funcionalidades e manutenção de sistemas de gestão hospitalar — software em que erro tem consequência real e disponibilidade não é opcional.",
  },
  {
    period: "2023 — 2024",
    role: "Analista de Desenvolvimento de Sistemas Pleno",
    company: "Digital Software",
    desc: "Desenvolvimento e manutenção de ERP web e de ferramentas mobile personalizadas para clientes.",
  },
  {
    period: "2023",
    role: "Desenvolvedor Golang Júnior",
    company: "Delivery ALPV",
    desc: "Desenvolvimento de soluções backend de alta performance em Golang.",
  },
  {
    period: "2021 — 2023",
    role: "Desenvolvedor Web Júnior",
    company: "B9 Sistemas",
    desc: "Desenvolvimento de sistemas web e APIs customizadas, com foco em soluções de CRM e plataformas de educação para desenvolvedores.",
  },
]

export const ExperienceSection = () => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to(".rail i", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ".rows", start: "top 75%", end: "bottom 55%", scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="experiencia" aria-labelledby="experiencia-titulo" ref={ref}>
      <SectionHead
        no="06"
        id="experiencia-titulo"
        title={
          <>
            Trajetória <span className="out">profissional</span>
          </>
        }
      />
      <p className="sec-lead" data-reveal>
        De sistemas web e CRM a ERP e gestão hospitalar: contextos diferentes,
        o mesmo cuidado com o que roda em produção.
      </p>
      <div className="rows">
        <div className="rail" aria-hidden>
          <i />
        </div>
        {EXPERIENCES.map((exp) => (
          <article className="row skew-el" key={`${exp.company}-${exp.period}`} data-reveal>
            <span className="per">{exp.period}</span>
            <div>
              <h3>{exp.company}</h3>
              <p className="role">{exp.role}</p>
              <p>{exp.desc}</p>
            </div>
            <span className="arr" aria-hidden>↗</span>
          </article>
        ))}
      </div>
    </section>
  )
}
