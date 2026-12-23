import { SectionHead } from "./shared"

const EDUCATION = [
  {
    period: "2022 — 2025",
    degree: "Bacharelado em Sistemas de Informação",
    institution: "UNIFIMES — Centro Universitário de Mineiros",
    desc: "Formação com ênfase em desenvolvimento de software, algoritmos e estruturas de dados.",
    featured: true,
  },
  {
    period: "2023",
    degree: "Monitoria de Algoritmos e Lógica de Programação",
    institution: "UNIFIMES — Centro Universitário de Mineiros",
    desc: "Monitoria remunerada de Lógica (176h, 2023/2): auxílio a alunos no desenvolvimento de habilidades de programação.",
  },
  {
    period: "2024 — 2025",
    degree: "Projeto de Extensão — Redes de Computadores",
    institution: "UNIFIMES — Centro Universitário de Mineiros",
    desc: "Participação em projeto de pesquisa e extensão na área de redes de computadores.",
  },
]

export const EducationSection = () => (
  <section className="section" id="educacao" aria-labelledby="educacao-titulo">
    <SectionHead
      no="07"
      id="educacao-titulo"
      title={
        <>
          Formação <span className="wine">&amp;</span> <span className="out">monitoria</span>
        </>
      }
    />
    <p className="sec-lead" data-reveal>
      Formação em Sistemas de Informação pela UNIFIMES, com monitoria
      de Lógica durante a graduação.
    </p>
    <div className="edu-grid">
      {EDUCATION.map((edu) => (
        <article
          key={edu.degree}
          className={`edu-card${edu.featured ? " featured" : ""}`}
          data-reveal
        >
          <span className="per">{edu.period}</span>
          <h3>{edu.degree}</h3>
          <p className="inst">{edu.institution}</p>
          <p>{edu.desc}</p>
        </article>
      ))}
    </div>
  </section>
)
