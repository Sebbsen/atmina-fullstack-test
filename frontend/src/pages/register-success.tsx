import { Link } from 'react-router'

export default function RegisterSuccess() {
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-success-title">
        <h1 id="register-success-title">Registrierung erfolgreich</h1>
        <Link className="auth-submit" to="/login">Zur Anmeldung</Link>
      </section>
    </main>
  )
}
