import { useEffect, useRef, useState } from "react"
import { roadmaps } from "../data/roadmaps"
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

export const RoadmapsSection = () => {
  const [activeId, setActiveId] = useState(roadmaps[0].id)
  const panelRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)
  const active = roadmaps.find((r) => r.id === activeId) ?? roadmaps[0]

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".road-anim",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: firstRender.current
            ? { trigger: panel, start: "top 82%" }
            : undefined,
        },
      )
      const fill = panel.querySelector<HTMLElement>(".road-progress .fill")
      if (fill) {
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: firstRender.current
              ? { trigger: panel, start: "top 82%" }
              : undefined,
          },
        )
      }
    }, panel)
    firstRender.current = false
    // o painel muda de altura a cada aba: recalcula os triggers da página
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 80)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
  }, [activeId])

  return (
    <section className="section" id="roadmaps" aria-labelledby="roadmaps-titulo">
      <SectionHead
        no="08"
        id="roadmaps-titulo"
        title={
          <>
            Roadmaps <span className="out">de estudo</span>
          </>
        }
      />
      <p className="sec-lead" data-reveal>
        Para onde estou indo: segurança dentro da pipeline, docência e as
        trilhas que sustentam os dois. Plano aberto, sem maquiagem.
      </p>

      <div className="road-tabs" role="tablist" aria-label="Roadmaps de estudo" data-reveal>
        {roadmaps.map((roadmap) => (
          <button
            key={roadmap.id}
            type="button"
            role="tab"
            id={`road-tab-${roadmap.id}`}
            aria-selected={roadmap.id === activeId}
            aria-controls="road-panel"
            className={roadmap.id === activeId ? "active" : undefined}
            onClick={() => setActiveId(roadmap.id)}
          >
            {roadmap.title}
          </button>
        ))}
      </div>

      <div
        className="road-panel"
        id="road-panel"
        role="tabpanel"
        aria-labelledby={`road-tab-${active.id}`}
        ref={panelRef}
      >
        <p className="road-sub road-anim">{active.subtitle}</p>

        {typeof active.progress === "number" && (
          <div className="road-progress road-anim">
            <div className="lbl">
              <span>Progresso do plano</span>
              <span>{active.progress}%</span>
            </div>
            <div
              className="track"
              role="img"
              aria-label={`Progresso do roadmap ${active.title}: ${active.progress}%`}
            >
              <div className="fill" style={{ width: `${active.progress}%` }} />
            </div>
          </div>
        )}

        <div className="road-items">
          {active.items.map((item, i) => (
            <article className="road-item road-anim" key={item.label}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{item.label}</h3>
                {item.detail && <p>{item.detail}</p>}
                {item.goals && item.goals.length > 0 && (
                  <ul>
                    {item.goals.map((goal) => (
                      <li key={goal}>{goal}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
