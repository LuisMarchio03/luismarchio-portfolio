import { useState } from "react"
import { Github, Instagram, Linkedin, Send } from "lucide-react"
import { Magnetic } from "./shared"

const EMAIL = "luisgabrielmarchio75@gmail.com"

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const validate = (f: Fields): Errors => {
  const errors: Errors = {}
  if (f.name.trim().length < 2) errors.name = "Informe seu nome."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    errors.email = "Informe um e-mail válido, ex.: voce@empresa.com."
  if (f.message.trim().length < 10)
    errors.message = "Escreva uma mensagem com pelo menos 10 caracteres."
  return errors
}

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/LuisMarchio03", Icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lu%C3%ADs-gabriel-marchi%C3%B3-batista-4a8b58287/",
    Icon: Linkedin,
  },
  { label: "Instagram", href: "https://www.instagram.com/luis_marchio/", Icon: Instagram },
]

export const ContactSection = () => {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", subject: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [sent, setSent] = useState(false)

  const update =
    (key: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...fields, [key]: e.target.value }
      setFields(next)
      setSent(false)
      // feedback imediato ao corrigir (resposta < 0,4s)
      if (touched[key]) setErrors(validate(next))
    }

  const blur = (key: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validate(fields))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    setTouched({ name: true, email: true, subject: true, message: true })
    const firstInvalid = (Object.keys(errs) as (keyof Fields)[])[0]
    if (firstInvalid) {
      document.getElementById(`contato-${firstInvalid}`)?.focus()
      return
    }
    // Sem backend por enquanto: compõe um mailto com assunto e corpo prontos.
    const subject = fields.subject.trim() || `Contato pelo portfólio — ${fields.name.trim()}`
    const body = [
      `Nome: ${fields.name.trim()}`,
      `E-mail: ${fields.email.trim()}`,
      "",
      fields.message.trim(),
    ].join("\n")
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const fieldError = (key: keyof Fields) =>
    touched[key] && errors[key] ? (
      <p id={`contato-${key}-erro`} role="alert" className="err">
        {errors[key]}
      </p>
    ) : null

  return (
    <section className="section" id="contato" aria-labelledby="contato-titulo">
      <div data-reveal>
        <p className="kicker">11 / Contato</p>
        <h2 className="contact-big" id="contato-titulo">
          Vamos
          <br />
          <span className="out">conversar</span>
          <span className="wine">?</span>
        </h2>
      </div>

      <div className="contact-grid">
        <div className="contact-info" data-reveal>
          <p className="lead">
            Tem um sistema que precisa continuar de pé? Conte o contexto —
            produto, stack e onde dói. Respondo pelo e-mail que você deixar
            no formulário.
          </p>

          <Magnetic>
            <a className="magnetic" href={`mailto:${EMAIL}`}>
              <span>Enviar</span>
              <span>e-mail ↗</span>
            </a>
          </Magnetic>

          <ul className="contact-list">
            <li>
              <span className="k">E-mail</span>
              <a className="v" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <span className="k">Telefone / WhatsApp</span>
              <a className="v" href="tel:+5564999918525">+55 (64) 9 9991-8525</a>
            </li>
            <li>
              <span className="k">Localização</span>
              <span className="v">Mineiros, Goiás, Brasil</span>
            </li>
            <li>
              <span className="k">Disponibilidade</span>
              <span className="v">Freelance &amp; contrato</span>
            </li>
          </ul>

          <div className="social-row">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} de Luís Gabriel`}
              >
                <Icon size={17} aria-hidden /> {label}
              </a>
            ))}
          </div>
        </div>

        <div className="form-box" data-reveal>
          <h3>Envie uma mensagem</h3>
          <p className="hint">
            O formulário abre seu aplicativo de e-mail com a mensagem pronta —
            sem cadastro, sem spam.
          </p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contato-name">Nome</label>
              <input
                id="contato-name"
                name="name"
                autoComplete="name"
                value={fields.name}
                onChange={update("name")}
                onBlur={blur("name")}
                aria-invalid={Boolean(touched.name && errors.name)}
                aria-describedby={touched.name && errors.name ? "contato-name-erro" : undefined}
                placeholder="Seu nome completo"
              />
              {fieldError("name")}
            </div>
            <div className="field">
              <label htmlFor="contato-email">E-mail</label>
              <input
                id="contato-email"
                name="email"
                type="email"
                autoComplete="email"
                value={fields.email}
                onChange={update("email")}
                onBlur={blur("email")}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? "contato-email-erro" : undefined}
                placeholder="voce@empresa.com"
              />
              {fieldError("email")}
            </div>
            <div className="field">
              <label htmlFor="contato-subject">Assunto (opcional)</label>
              <input
                id="contato-subject"
                name="subject"
                value={fields.subject}
                onChange={update("subject")}
                onBlur={blur("subject")}
                placeholder="Ex.: proposta de projeto backend"
              />
            </div>
            <div className="field">
              <label htmlFor="contato-message">Mensagem</label>
              <textarea
                id="contato-message"
                name="message"
                value={fields.message}
                onChange={update("message")}
                onBlur={blur("message")}
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={touched.message && errors.message ? "contato-message-erro" : undefined}
                placeholder="Conte o contexto: produto, stack e onde dói…"
              />
              {fieldError("message")}
            </div>
            <button type="submit" className="btn solid submit">
              Enviar mensagem <Send size={17} aria-hidden />
            </button>
            {sent && (
              <p className="sent-box" role="status">
                Seu aplicativo de e-mail foi aberto com a mensagem pronta — é só
                confirmar o envio por lá. Se nada abrir, escreva direto para{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
