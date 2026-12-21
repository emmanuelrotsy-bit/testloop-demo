import { useState, type FormEvent } from 'react'

export function Contact() {
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (!String(data.get('email') ?? '').includes('@')) {
      setError('Veuillez saisir une adresse e-mail valide.')
      return
    }
    setError(null)
    setSent(true)
  }

  if (sent) return <p className="success">Merci, votre message a bien été envoyé.</p>

  return (
    <section>
      <h1 className="contact-title">Contact</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Nom
          <input name="name" />
        </label>
        <label>
          E-mail
          <input name="email" type="email" />
        </label>
        <label>
          Message
          <textarea name="message" rows={4} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="submit">Envoyer</button>
      </form>
    </section>
  )
}
