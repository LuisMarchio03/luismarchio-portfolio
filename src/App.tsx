import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import Lenis from "lenis"
import { gsap, ScrollTrigger, prefersReducedMotion } from "./lib/anim"
import { Navigation } from "./components/Navigation"
import { NAV_ITEMS } from "./lib/nav"
import { HeroSection } from "./components/HeroSection"
import { AboutSection } from "./components/AboutSection"
import { SystemsSection } from "./components/SystemsSection"
import { ProjectsSection } from "./components/ProjectsSection"
import { SkillsSection } from "./components/SkillsSection"
import { ExperienceSection } from "./components/ExperienceSection"
import { EducationSection } from "./components/EducationSection"
import { RoadmapsSection } from "./components/RoadmapsSection"
import { BlogSection } from "./components/BlogSection"
import { ContactSection } from "./components/ContactSection"
import { Footer } from "./components/Footer"
import { ResearchSection } from "./components/ResearchSection"
import { ServicesSection } from "./components/ServicesSection"

const App = () => {
  const [active, setActive] = useState("sobre")
  const [loading, setLoading] = useState(() => !prefersReducedMotion())
  const lenisRef = useRef<Lenis | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  const navigate = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    setActive(id)
    if (lenisRef.current && !prefersReducedMotion()) {
      lenisRef.current.scrollTo(el, { offset: id === "inicio" ? 0 : -72, duration: 1.25 })
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" })
    }
  }, [])

  /* scroll-spy */
  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  /* Lenis + GSAP: intro, reveals, skew, parallax, progresso */
  useLayoutEffect(() => {
    const reduce = prefersReducedMotion()
    if (reduce) {
      setLoading(false)
      return
    }

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    lenis.on("scroll", ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    lenis.stop()

    const ctx = gsap.context(() => {
      /* estados iniciais (só via JS: sem JS, tudo visível) */
      gsap.set(".hero h1 .line > span", { yPercent: 115 })
      gsap.set(".hero-fade", { y: 34, opacity: 0 })
      gsap.set("#portraitWrap", { y: 70, opacity: 0, rotate: 3 })
      gsap.set(".marquee", { y: 60, opacity: 0 })

      const pct = { v: 0 }
      const pctEl = document.getElementById("loadpct")
      const barEl = document.getElementById("loadbar")
      const intro = gsap.timeline({
        onComplete: () => {
          setLoading(false)
          lenis.start()
          ScrollTrigger.refresh()
        },
      })
      intro
        .to(pct, {
          v: 100,
          duration: 0.85,
          ease: "power2.inOut",
          onUpdate: () => {
            if (pctEl) pctEl.textContent = String(Math.round(pct.v)).padStart(2, "0")
            if (barEl) barEl.style.width = `${pct.v}%`
          },
        })
        .to(".loader", { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, "+=0.08")
        .to(
          ".hero h1 .line > span",
          { yPercent: 0, duration: 1.05, ease: "power4.out", stagger: 0.13 },
          "-=0.42",
        )
        .to(".hero-fade", { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", stagger: 0.1 }, "-=0.65")
        .to("#portraitWrap", { y: 0, opacity: 1, rotate: 0, duration: 1, ease: "power3.out" }, "-=0.8")
        .to(".marquee", { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "-=0.55")
        .add(() => {
          document.querySelectorAll<HTMLElement>(".count").forEach((c) => {
            const to = Number(c.dataset.to ?? 0)
            const obj = { v: to === 2019 ? 1990 : 0 }
            gsap.to(obj, {
              v: to,
              duration: 1.4,
              ease: "power3.out",
              onUpdate: () => {
                c.textContent = String(Math.round(obj.v))
              },
            })
          })
        }, "-=0.6")

      /* parallax do hero */
      gsap.to("#portraitWrap", {
        y: -56,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      })
      gsap.to(".hero .ghost", {
        xPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      })
      gsap.to(".marquee", {
        rotate: -0.4,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      })

      /* barra de progresso de leitura */
      gsap.to(".progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
      })

      /* reveals em sequência */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        )
      })

      /* skew pela velocidade do scroll */
      const proxy = { skew: 0 }
      const skewSetter = gsap.quickSetter(".skew-el", "skewY", "deg")
      const clamp = gsap.utils.clamp(-4.5, 4.5)
      ScrollTrigger.create({
        onUpdate: (self) => {
          const skew = clamp(self.getVelocity() / -320)
          if (Math.abs(skew) > Math.abs(proxy.skew)) {
            proxy.skew = skew
            gsap.to(proxy, {
              skew: 0,
              duration: 0.8,
              ease: "power3",
              overwrite: true,
              onUpdate: () => skewSetter(proxy.skew),
            })
          }
        },
      })
    }, rootRef)

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener("load", onLoad)
    return () => {
      window.removeEventListener("load", onLoad)
      ctx.revert()
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return (
    <div ref={rootRef}>
      <a className="skip-link" href="#sobre">
        Pular para o conteúdo
      </a>
      <div className="grain" aria-hidden />
      <div className="progress-bar" aria-hidden />
      {loading && (
        <div className="loader" aria-hidden>
          <div className="lg">
            LG<em>MB</em>
          </div>
          <div className="bar">
            <i id="loadbar" />
          </div>
          <div className="pct">
            <span id="loadpct">00</span>% — CARREGANDO O CAOS
          </div>
        </div>
      )}

      <Navigation active={active} onNavigate={navigate} />
      <HeroSection onNavigate={navigate} />

      <main>
        <AboutSection />
        <SystemsSection />
        <ProjectsSection />
        <ResearchSection onNavigate={navigate} />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <RoadmapsSection />
        <BlogSection />
        <ServicesSection onNavigate={navigate} />
        <ContactSection />
      </main>

      <Footer onNavigate={navigate} />
    </div>
  )
}

export default App
