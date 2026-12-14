import { useLayoutEffect, useRef } from "react"
import { Download } from "lucide-react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

const MANIFESTO =
  "Sistema bom é o que continua de pé às 3h da manhã, com gente de verdade dependendo dele. É isso que eu construo."
const HIGHLIGHT = /3h|pé|construo/

const FACTS: [string, string][] = [
  ["Nome", "Luís Gabriel Marchió Batista"],
  ["Cargo", "Desenvolvedor full stack pleno"],
  ["Formação", "Sistemas de Informação — UNIFIMES"],
  ["Base", "Mineiros, Goiás, Brasil"],
  ["E-mail", "luisgabrielmarchio75@gmail.com"],
  ["Disponibilidade", "Freelance & contrato"],
]

export const AboutSection = () => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to(".manifesto .w", {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".manifesto",
          start: "top 78%",
          end: "bottom 45%",
          scrub: true,
        },
      })
      gsap.fromTo(
        ".fact-sheet",
        { rotate: 5, y: 60, opacity: 0 },
        {
          rotate: 1.2,
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".fact-sheet", start: "top 88%" },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="sobre" aria-labelledby="sobre-titulo" ref={ref}>
      <SectionHead
        no="01"
        id="sobre-titulo"
        title={
          <>
            Sem <span className="out">enfeite.</span>
          </>
        }
      />
      <div className="about-grid">
        <div className="about-copy">
          <p className="manifesto" aria-label={MANIFESTO}>
            {MANIFESTO.split(/\s+/).map((word, i) => (
              <span key={i} aria-hidden>
                <span className={`w${HIGHLIGHT.test(word) ? " hl" : ""}`}>{word}</span>{" "}
              </span>
            ))}
          </p>
          <p data-reveal>
            Minha trajetória começou em <b>2019, modificando código de jogos</b>{" "}
            — e a curiosidade virou profissão. Hoje atuo como desenvolvedor
            full stack pleno construindo e mantendo sistemas de{" "}
            <b>gestão hospitalar</b>, depois de passar por ERP, CRM, plataformas
            de educação e backend em Golang.
          </p>
          <p data-reveal>
            Meu foco é o que fica <b>por trás da tela</b>: arquitetura que
            escala sem virar custo, APIs previsíveis e operação que não acorda
            ninguém de madrugada. Em paralelo, me especializo em{" "}
            <b>arquitetura de software, cloud e cybersecurity</b> — e ensino
            DevOps na UNIFIMES.
          </p>
        </div>

        <aside className="fact-sheet" aria-label="Ficha resumida">
          <h3>Ficha técnica</h3>
          <dl>
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a
            className="btn solid cv"
            href="/curriculo.pdf"
            download="Curriculo-Luis-Gabriel-Marchio-Batista.pdf"
          >
            <Download size={17} aria-hidden /> Baixar currículo
          </a>
        </aside>
      </div>
    </section>
  )
}

// ScrollTrigger importado para registro via lib/anim
void ScrollTrigger
