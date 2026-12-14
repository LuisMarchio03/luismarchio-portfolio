export const Footer = ({
  onNavigate,
}: {
  onNavigate: (id: string) => void
}) => (
  <footer className="site">
    <div className="foot-marquee" aria-hidden>
      <div className="track">
        {[0, 1].map((half) => (
          <span key={half}>
            Luís Gabriel <i>✕</i> Backend <i>✕</i> Arquitetura <i>✕</i> Cloud <i>✕</i>{" "}
          </span>
        ))}
      </div>
    </div>
    <div className="fine">
      <span>© {new Date().getFullYear()} Luís Gabriel Marchió Batista</span>
      <span>Mineiros — GO · Brasil</span>
      <span>
        <a href="https://github.com/LuisMarchio03" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        {" · "}
        <a
          href="https://www.linkedin.com/in/lu%C3%ADs-gabriel-marchi%C3%B3-batista-4a8b58287/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        {" · "}
        <a href="https://www.instagram.com/luis_marchio/" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
      </span>
      <button type="button" onClick={() => onNavigate("inicio")}>
        Voltar ao topo ↑
      </button>
    </div>
  </footer>
)
