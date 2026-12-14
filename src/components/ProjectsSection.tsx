import { useLayoutEffect, useRef } from "react"
import { projects } from "../data/projects"
import { gsap, prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

/*
  Projetos em sticky stacking (conceito C) na pele do A:
  cada card gruda no topo e o seguinte cobre o anterior, que encolhe
  e escurece com scrub. Imagem com parallax interno, P&B → cor no hover.
  BrigidAI vive na seção Pesquisa (TCC), não aqui.
*/
export const ProjectsSection = () => {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card")
      cards.forEach((card, i) => {
        const img = card.querySelector("img")
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            },
          )
        }
        const next = cards[i + 1]
        if (next) {
          gsap.to(card, {
            scale: 0.93,
            filter: "brightness(0.55)",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=110", scrub: true },
          })
        }
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section" id="projetos" aria-labelledby="projetos-titulo" ref={ref}>
      <SectionHead
        no="03"
        id="projetos-titulo"
        title={
          <>
            Projetos <span className="out">em destaque</span>
          </>
        }
      />
      <div className="stack">
        {projects.map((project, i) => (
          <article
            key={project.title}
            className={`stack-card skew-el${i % 2 === 1 ? " wine-card" : ""}`}
            style={{ top: `${92 + i * 18}px` }}
          >
            <div className="imgwrap">
              <span className="idx">Nº{i + 1}</span>
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
            </div>
            <div className="body">
              <div>
                <p className="tagline">
                  — projeto 0{i + 1} / {project.tagline}
                </p>
                <h3>
                  {project.title}
                  <em>.</em>
                </h3>
              </div>
              <div>
                <p>{project.desc}</p>
                <ul className="highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a
                  className="go"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="circ" aria-hidden>↗</span>
                  {project.linkLabel}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
