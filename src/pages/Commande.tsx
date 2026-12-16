import { useState, type FormEvent } from 'react'

const PRODUITS = ['Luminaire sur mesure', 'Restauration', 'Conseil en éclairage']

export function Commande() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }

  if (sent) return <p className="success">Merci, votre commande a bien été enregistrée.</p>

  return (
    <section>
      <h1>Commande</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Produit
          <select name="product">
            {PRODUITS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Quantité
          <input name="quantity" type="number" min={1} defaultValue={1} />
        </label>
        <label>
          Nom
          <input name="name" required />
        </label>
        <button type="submit" className="submit">Commander</button>
      </form>
    </section>
  )
}
