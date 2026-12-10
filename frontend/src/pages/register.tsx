import { Link } from 'react-router'

export default function Register() {
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <h1 id="register-title">Konto erstellen</h1>
        <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
          <div className="auth-field">
            <label htmlFor="registermail">E-Mail</label>
            <input type="email" name="register-email" id="registermail" autoComplete="email" required />
          </div>
          <div className="auth-field">
            <label htmlFor="registerpassword">Passwort</label>
            <input type="password" name="register-password" id="registerpassword" autoComplete="new-password" required />
          </div>
          <input className="auth-submit" type="submit" value="Registrieren" />
        </form>
        <p className="auth-switch">
          Schon ein Konto? <Link className="auth-link" to="/login">Zum Login</Link>
        </p>
      </section>
    </main>
  )
}
