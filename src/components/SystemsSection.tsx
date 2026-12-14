import { useEffect, useRef, useState } from "react"
import { prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

/*
  Diagrama do conceito B redesenhado na pele do A (vinho/osso/preto).
  É uma simulação visual de como um sistema se comporta — os logs são
  ilustrativos, não métricas reais de produção do Luís.
*/
const LOG_LINES: { text: React.ReactNode }[] = [
  { text: <>cache <span className="ok">hit</span> · chave sessao:8841</> },
  { text: <><span className="ok">POST</span> /api/agendamentos <span className="ok">201</span> · 64ms</> },
  { text: <>worker: <span className="warn">retry 1/3</span> → ok</> },
  { text: <>healthcheck <span className="ok">todos os serviços de pé</span></> },
  { text: <><span className="ok">GET</span> /api/pacientes <span className="ok">200</span> · 41ms</> },
  { text: <>fila: job confirmado · <span className="ok">sem perda</span></> },
]

const NOTES = [
  {
    n: "PRINCÍPIO 01",
    title: "Falha é caso de uso",
    desc: "Retry, fila e idempotência entram no desenho desde o início — não depois do primeiro incidente em produção.",
  },
  {
    n: "PRINCÍPIO 02",
    title: "Observável ou não existe",
    desc: "Log estruturado, métrica e healthcheck: se eu não consigo ver o sistema, eu não consigo defender o sistema.",
  },
  {
    n: "PRINCÍPIO 03",
    title: "Escala sem virar custo",
    desc: "Microsserviço onde paga o próprio preço; monolito bem desenhado onde não paga. Trade-off explícito, sempre.",
  },
]

const Node = ({
  x, y, w = 104, h = 52, title, sub,
}: { x: number; y: number; w?: number; h?: number; title: string; sub: string }) => (
  <g className="node">
    <rect x={x} y={y} width={w} height={h} />
    <circle className="led" cx={x + 14} cy={y + 14} r={4} />
    <text x={x + 26} y={y + 28}>{title}</text>
    <text className="sub" x={x + 26} y={y + 44}>{sub}</text>
  </g>
)

export const SystemsSection = () => {
  const [visible, setVisible] = useState(prefersReducedMotion() ? LOG_LINES.length : 0)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    let timer = 0
    let started = false
    const el = panelRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return
        started = true
        let i = 0
        const tick = () => {
          i += 1
          setVisible(Math.min(i, LOG_LINES.length))
          if (i < LOG_LINES.length) timer = window.setTimeout(tick, 650)
          else timer = window.setTimeout(() => { i = 0; setVisible(0); tick() }, 4200)
        }
        tick()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  const shown = LOG_LINES.slice(Math.max(0, visible - 4), visible)

  return (
    <section className="section" id="sistemas" aria-labelledby="sistemas-titulo">
      <SectionHead
        no="02"
        id="sistemas-titulo"
        title={
          <>
            Como eu penso <span className="out">sistemas</span>
          </>
        }
      />
      <p className="sec-lead" data-reveal>
        Uma requisição nunca viaja sozinha. Ela passa por gateway, serviços,
        fila e banco — e cada trecho precisa falhar sem derrubar o resto.
        É assim que eu desenho:
      </p>

      <div className="diagram-wrap">
        <div data-reveal>
          <div className="diagram" data-fig="FIG.01 — FLUXO DE UMA REQUISIÇÃO">
            <svg
              viewBox="0 0 560 330"
              role="img"
              aria-label="Diagrama animado: requisição viajando do cliente à API, aos serviços, à fila e ao banco de dados"
            >
              <defs>
                <path id="sys-p1" d="M118 78 H196" />
                <path id="sys-p2" d="M300 78 H368 V52 H424" />
                <path id="sys-p3" d="M300 92 H368 V150 H424" />
                <path id="sys-p4" d="M300 106 H368 V248 H424" />
                <path id="sys-p5" d="M476 84 V132" />
                <path id="sys-p6" d="M476 182 V230" />
              </defs>
              <use href="#sys-p1" className="wire" />
              <use href="#sys-p2" className="wire" />
              <use href="#sys-p3" className="wire" />
              <use href="#sys-p4" className="wire" />
              <use href="#sys-p5" className="wire" />
              <use href="#sys-p6" className="wire" />
              <path className="wire" d="M248 116 V222" />
              <path className="wire" d="M424 248 H300" />

              <Node x={14} y={52} title="CLIENTE" sub="web · app" />
              <Node x={196} y={52} h={64} title="API" sub="gateway" />
              <Node x={424} y={26} title="SERVIÇOS" sub="regras" />
              <Node x={424} y={124} title="FILA" sub="jobs" />
              <Node x={424} y={222} title="BANCO" sub="cache" />
              <Node x={196} y={222} title="OBSERV." sub="métricas" />

              {!prefersReducedMotion() && (
                <>
                  <circle className="pulse-dot" r={5}>
                    <animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#sys-p1" /></animateMotion>
                  </circle>
                  <circle className="pulse-dot b" r={4.5}>
                    <animateMotion dur="3.1s" begin="0.5s" repeatCount="indefinite"><mpath href="#sys-p2" /></animateMotion>
                  </circle>
                  <circle className="pulse-dot" r={4.5}>
                    <animateMotion dur="3.4s" begin="1s" repeatCount="indefinite"><mpath href="#sys-p3" /></animateMotion>
                  </circle>
                  <circle className="pulse-dot b" r={4.5}>
                    <animateMotion dur="3.8s" begin="0.2s" repeatCount="indefinite"><mpath href="#sys-p4" /></animateMotion>
                  </circle>
                  <circle className="pulse-dot" r={4}>
                    <animateMotion dur="2.2s" begin="1.4s" repeatCount="indefinite"><mpath href="#sys-p5" /></animateMotion>
                  </circle>
                  <circle className="pulse-dot b" r={4}>
                    <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite"><mpath href="#sys-p6" /></animateMotion>
                  </circle>
                </>
              )}
            </svg>
            <div className="logpanel" ref={panelRef} aria-hidden>
              {shown.map((line, i) => (
                <div key={`${visible}-${i}`}>
                  <span className="t">03:0{visible - shown.length + i}:1{i} </span>
                  {line.text}
                </div>
              ))}
            </div>
          </div>
          <p className="diagram-note">
            * Diagrama e logs ilustrativos — simulação visual, não métricas de produção.
          </p>
        </div>

        <div className="sys-notes">
          {NOTES.map((note) => (
            <article className="sys-note" key={note.n} data-reveal>
              <span className="n">{note.n}</span>
              <h3>{note.title}</h3>
              <p>{note.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
