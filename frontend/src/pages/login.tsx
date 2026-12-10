import { Link } from 'react-router'

export default function Login() {
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <h1 id="login-title">Anmelden</h1>
        <form className="auth-form">
          <div className="auth-field">
            <label htmlFor="loginmail">E-Mail</label>
            <input type="email" name="login-email" id="loginmail" autoComplete="username" />
          </div>
          <div className="auth-field">
            <label htmlFor="loginpassword">Passwort</label>
            <input type="password" name="login-password" id="loginpassword" autoComplete="current-password" />
          </div>
          <input className="auth-submit" type="submit" value="Anmelden" />
        </form>
        <p className="auth-switch">
          Noch kein Konto? <Link className="auth-link" to="/register">Registrieren</Link>
        </p>
      </section>
    </main>
  )
}
