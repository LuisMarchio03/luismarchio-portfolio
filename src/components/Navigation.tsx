import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV_ITEMS } from "../lib/nav"


type Props = {
  active: string
  onNavigate: (id: string) => void
}

export const Navigation = ({ active, onNavigate }: Props) => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open ])

  const go = (id: string) => {
    setOpen(false)
    // espera a cortina do menu começar a fechar antes de rolar
    window.setTimeout(() => onNavigate(id), open ? 120 : 0)
  }

  return (
    <>
      <header className={`topbar${scrolled ? " scrolled" : ""}`}>
        <button
          type="button"
          className="mark"
          onClick={() => go("inicio")}
          aria-label="Voltar ao início"
        >
          LG<em>MB</em>
        </button>
        <nav aria-label="Seções do portfólio">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={active === item.id ? "active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
              onClick={() => go(item.id)}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <span className="place">Mineiros — GO</span>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </header>

      <div className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Menu">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
              onClick={() => go(item.id)}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <p className="foot">Luís Gabriel Marchió Batista — Mineiros/GO</p>
      </div>
    </>
  )
}
