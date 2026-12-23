import { brigidai, tcc } from "../data/tcc"
import { BLOG_URL } from "../data/blogPosts"
import { prefersReducedMotion } from "../lib/anim"
import { SectionHead } from "./shared"

/*
  TCC + BrigidAI na identidade Dark Alternative.
  Honestidade primeiro: TCC de 2025 sobre arquitetura e MLOps para
  classificação de imagens de RM no diagnóstico de Parkinson.
  Prova de conceito validada funcionalmente, sem validação clínica.
*/

const NOTES = [
  { n: "O PROBLEMA", title: "Diagnóstico assistido, sem caixa-preta", desc: tcc.hypothesis },
  { n: "MÉTODO", title: "CNN, ensemble e baseline", desc: tcc.method },
]

const Node = ({
  x, y, w = 118, h = 52, title, sub,
}: { x: number; y: number; w?: number; h?: number; title: string; sub: string }) => (
  <g className="node">
    <rect x={x} y={y} width={w} height={h} />
    <circle className="led" cx={x + 14} cy={y + 14} r={4} />
    <text x={x + 26} y={y + 28}>{title}</text>
    <text className="sub" x={x + 26} y={y + 44}>{sub}</text>
  </g>
)

export const ResearchSection = ({
  onNavigate,
}: {
  onNavigate: (id: string) => void
}) => (
  <section className="section" id="pesquisa" aria-labelledby="pesquisa-titulo">
    <SectionHead
      no="04"
      id="pesquisa-titulo"
      title={
        <>
          Pesquisa
          <br />
          <span className="wine">&amp;</span> <span className="out">BrigidAI</span>
        </>
      }
    />
    <p className="sec-lead" data-reveal>
      Meu TCC e a plataforma construída nele: arquitetura e MLOps para
      classificar imagens de ressonância magnética no apoio ao diagnóstico
      da Doença de Parkinson. Sem maquiagem: prova de conceito validada
      funcionalmente, ainda sem validação clínica.
    </p>

    <div className="status-stamps" data-reveal aria-label="Status da pesquisa e do projeto">
      <span className="stamp">Status: TCC concluído em 2025</span>
      <span className="stamp bone">BrigidAI: prova de conceito</span>
      <span className="stamp outline">Sem validação clínica</span>
    </div>

    {/* ——— O TCC ——— */}
    <article className="tcc-block">
      <p className="tagline" data-reveal>
        — TCC / {tcc.status}
      </p>
      <h3 className="tcc-title skew-el" data-reveal>
        {tcc.title}
        <em>.</em>
      </h3>
      <p className="tcc-theme" data-reveal>
        {tcc.theme}
      </p>
      <div className="tcc-grid">
        <div data-reveal>
          <p className="tcc-abstract">{tcc.abstract}</p>
          <div className="tags">
            {tcc.areas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
          <div className="tags">
            {tcc.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="vs" data-reveal aria-label="Modelos comparados no TCC: ParkinsonCNN versus baseline">
          <div className="vs-col">
            <h4>ParkinsonCNN</h4>
            <ul>
              <li>Transfer learning com backbone ResNet50</li>
              <li>Imagens de RM padronizadas em 224×224×3</li>
              <li>Probabilidade de Parkinson com metadados de auditoria</li>
            </ul>
          </div>
          <span className="vs-badge" aria-hidden>
            VS
          </span>
          <div className="vs-col wine-col">
            <h4>Ensemble + baseline</h4>
            <ul>
              <li>Ensemble para robustez entre protocolos e centros</li>
              <li>RandomForest como baseline clássico de comparação</li>
              <li>Métricas clínicas, calibração e leave-one-center-out</li>
            </ul>
          </div>
          <p className="vs-note">
            A pergunta não é só “acerta?”. É: acerta com probabilidade
            calibrada, explicável e monitorável fora do laboratório?
          </p>
        </div>
      </div>
    </article>

    {/* ——— Diagrama do fluxo DICOM proposto ——— */}
    <div className="diagram-wrap research-diagram">
      <div data-reveal>
        <div className="diagram" data-fig="FIG.02 — FLUXO DA BRIGIDAI">
          <svg
            viewBox="0 0 560 372"
            role="img"
            aria-label="Diagrama do fluxo da BrigidAI: imagem de ressonância magnética em DICOM entra por ingestão, passa por pré-processamento, inferência com CNN, visualização e revisão, sobre Kubernetes com observabilidade"
          >
            <defs>
              <path id="dicom-p1" d="M132 62 H221" />
              <path id="dicom-p2" d="M339 62 H428" />
              <path id="dicom-p3" d="M487 88 V150 H487 V196" />
              <path id="dicom-p4" d="M428 222 H339" />
              <path id="dicom-p5" d="M221 222 H132" />
              <path id="dicom-p6" d="M487 248 V300" />
              <path id="dicom-p7" d="M280 248 V300" />
            </defs>
            <use href="#dicom-p1" className="wire" />
            <use href="#dicom-p2" className="wire" />
            <use href="#dicom-p3" className="wire" />
            <use href="#dicom-p4" className="wire" />
            <use href="#dicom-p5" className="wire" />
            <use href="#dicom-p6" className="wire" />
            <use href="#dicom-p7" className="wire" />

            <Node x={14} y={36} title="RM · DICOM" sub="imagem do exame" />
            <Node x={221} y={36} title="INGESTÃO" sub="upload seguro" />
            <Node x={428} y={36} title="PRÉ-PROC." sub="normalização" />
            <Node x={428} y={196} title="INFERÊNCIA" sub="ParkinsonCNN" />
            <Node x={221} y={196} title="VISUALIZ." sub="interface web" />
            <Node x={14} y={196} title="REVISÃO" sub="olho humano" />
            <Node
              x={14}
              y={300}
              w={532}
              h={52}
              title="KUBERNETES · PROMETHEUS · GRAFANA"
              sub="orquestração + observabilidade — MLOps e monitoramento contínuo"
            />

            {!prefersReducedMotion() && (
              <>
                <circle className="pulse-dot" r={5}>
                  <animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#dicom-p1" /></animateMotion>
                </circle>
                <circle className="pulse-dot b" r={4.5}>
                  <animateMotion dur="2.4s" begin="0.6s" repeatCount="indefinite"><mpath href="#dicom-p2" /></animateMotion>
                </circle>
                <circle className="pulse-dot" r={4.5}>
                  <animateMotion dur="2s" begin="1.1s" repeatCount="indefinite"><mpath href="#dicom-p3" /></animateMotion>
                </circle>
                <circle className="pulse-dot b" r={4.5}>
                  <animateMotion dur="2.6s" begin="1.6s" repeatCount="indefinite"><mpath href="#dicom-p4" /></animateMotion>
                </circle>
                <circle className="pulse-dot" r={4}>
                  <animateMotion dur="2.6s" begin="2.1s" repeatCount="indefinite"><mpath href="#dicom-p5" /></animateMotion>
                </circle>
                <circle className="pulse-dot b" r={4}>
                  <animateMotion dur="1.8s" begin="0.3s" repeatCount="indefinite"><mpath href="#dicom-p6" /></animateMotion>
                </circle>
              </>
            )}
          </svg>
        </div>
        <p className="diagram-note">
          * Fluxo da plataforma do TCC — prova de conceito, não sistema
          clínico em produção nem validação clínica.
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
        <article className="sys-note" data-reveal>
          <span className="n">PRÓXIMOS PASSOS</span>
          <h3>Da prova de conceito à clínica</h3>
          <ol className="next-steps">
            {tcc.nextSteps.map((step, i) => (
              <li key={step}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>

    {/* ——— BrigidAI ——— */}
    <article className="brigidai">
      <figure className="brigidai-shot skew-el" data-reveal>
        <span className="sticker brigidai-sticker">{brigidai.status}</span>
        <img src={brigidai.image} alt={brigidai.imageAlt} loading="lazy" />
        <figcaption>
          Interface do BrigidAI, com exames de exemplo na tela. Prova de
          conceito do TCC, sem validação clínica.
        </figcaption>
      </figure>
      <div className="brigidai-body" data-reveal>
        <p className="tagline">— plataforma do TCC / {brigidai.tagline}</p>
        <h3>
          Brigid<em>AI</em>.
        </h3>
        <p>{brigidai.desc}</p>
        <ul className="highlights">
          {brigidai.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="tags">
          {brigidai.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="research-cta">
          <a className="btn" href={BLOG_URL} target="_blank" rel="noopener noreferrer">
            Acompanhar no blog ↗
          </a>
          <button type="button" className="btn solid" onClick={() => onNavigate("contato")}>
            Falar sobre a pesquisa
          </button>
        </div>
      </div>
    </article>
  </section>
)
