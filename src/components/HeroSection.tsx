import { Download, Github, Instagram, Linkedin } from "lucide-react"

const SOCIALS = [
  { label: "GitHub de Luís Gabriel", href: "https://github.com/LuisMarchio03", Icon: Github },
  {
    label: "LinkedIn de Luís Gabriel",
    href: "https://www.linkedin.com/in/lu%C3%ADs-gabriel-marchi%C3%B3-batista-4a8b58287/",
    Icon: Linkedin,
  },
  { label: "Instagram de Luís Gabriel", href: "https://www.instagram.com/luis_marchio/", Icon: Instagram },
]

const MARQUEE =
  "Backend ✕ Arquitetura ✕ Cloud ✕ Golang ✕ TypeScript ✕ Microsserviços ✕ Cybersecurity ✕ "

export const HeroSection = ({
  onNavigate,
}: {
  onNavigate: (id: string) => void
}) => (
  <header className="hero" id="inicio">
    <div className="ghost" aria-hidden>
      DEV
    </div>
    <div className="side-note" aria-hidden>
      Backend · Arquitetura · Cloud — desde 2019
    </div>

    <div className="hero-grid">
      <div>
        <p className="kicker hero-fade">Desenvolvedor full stack pleno</p>
        <h1 aria-label="Luís Gabriel Marchió Batista">
          <span className="line" aria-hidden>
            <span className="l1">
              Lu<span className="acc">i</span>s
            </span>
          </span>
          <span className="line" aria-hidden>
            <span className="l2">Gabriel</span>
          </span>
          <span className="line" aria-hidden>
            <span className="l3">
              Marchi<span className="acc">o</span> Batista
            </span>
          </span>
        </h1>
        <p className="hero-sub hero-fade">
          Construo <b>backend, arquitetura e cloud</b> para sistemas que não
          podem cair: gestão hospitalar, ERP, CRM e plataformas de educação.
          Bacharel em Sistemas de Informação pela UNIFIMES, hoje me
          especializando em arquitetura, cloud e cybersecurity.
        </p>
        <div className="hero-cta hero-fade">
          <button type="button" className="btn solid" onClick={() => onNavigate("projetos")}>
            Ver projetos ↓
          </button>
          <button type="button" className="btn" onClick={() => onNavigate("contato")}>
            Falar comigo
          </button>
          <a
            className="btn"
            href="/curriculo.pdf"
            download="Curriculo-Luis-Gabriel-Marchio-Batista.pdf"
          >
            <Download size={17} aria-hidden /> Currículo
          </a>
        </div>
        <div className="hero-meta hero-fade">
          <div>
            <b>
              <span className="count" data-to="3">3</span>+
            </b>
            <span>anos de experiência</span>
          </div>
          <div>
            <b>
              <span className="count" data-to="4">4</span>
            </b>
            <span>empresas e contextos</span>
          </div>
          <div>
            <b>
              <span className="count" data-to="2019">2019</span>
            </b>
            <span>comecei modificando jogos</span>
          </div>
        </div>
        <div className="hero-socials hero-fade">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <Icon size={20} aria-hidden />
            </a>
          ))}
        </div>
      </div>

      <div className="portrait-wrap" id="portraitWrap">
        <div className="tape t1" aria-hidden />
        <div className="tape t2" aria-hidden />
        <div className="sticker s1" aria-hidden>
          Full stack pleno
        </div>
        <figure className="portrait">
          <img
            src="/luis-hero.webp"
            alt="Retrato de Luís Gabriel Marchió Batista em frente ao computador"
            fetchPriority="high"
          />
          <figcaption>Luís Gabriel — Mineiros/GO</figcaption>
        </figure>
        <div className="sticker s2" aria-hidden>
          Backend &amp; cloud
        </div>
      </div>
    </div>

    <div className="marquee" aria-hidden>
      <div className="track">
        {[0, 1].map((half) => (
          <span key={half}>
            {[0, 1, 2].map((rep) => (
              <span key={rep} style={{ padding: 0 }}>
                {MARQUEE.split("✕").map((part, i, arr) =>
                  i < arr.length - 1 ? (
                    <span key={i} style={{ padding: 0 }}>
                      {part}
                      <i>✕</i>
                    </span>
                  ) : (
                    part
                  ),
                )}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  </header>
)
