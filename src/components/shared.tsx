import { useEffect, useRef, type ReactNode } from "react"
import { gsap, prefersReducedMotion, finePointer } from "../lib/anim"

/** Cabeçalho editorial de seção: número mono + Anton gigante + régua. */
export const SectionHead = ({
  no,
  title,
  id,
}: {
  no: string
  title: ReactNode
  id: string
}) => (
  <div className="sec-head" data-reveal>
    <span className="no">{no} /</span>
    <h2 id={id}>{title}</h2>
    <div className="rule" aria-hidden />
  </div>
)

/**
 * Botão magnético (conceito C): segue o cursor com mola GSAP e volta
 * com elastic ao sair. Só em pointer fino e sem reduced-motion.
 */
export const Magnetic = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !finePointer()) return
    const inner = el.firstElementChild as HTMLElement | null
    if (!inner) return
    const xTo = gsap.quickTo(inner, "x", { duration: 0.4, ease: "power3" })
    const yTo = gsap.quickTo(inner, "y", { duration: 0.4, ease: "power3" })
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * 0.38)
      yTo((e.clientY - (r.top + r.height / 2)) * 0.38)
    }
    const onLeave = () =>
      gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" })
    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseleave", onLeave)
    return () => {
      el.removeEventListener("mousemove", onMove)
      el.removeEventListener("mouseleave", onLeave)
      gsap.killTweensOf(inner)
    }
  }, [])

  return (
    <div ref={ref} className="magnetic-wrap">
      {children}
    </div>
  )
}
