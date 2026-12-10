import { Link } from 'react-router'

export default function Login() {
    async function login(formData: FormData) {
        const response = await fetch('/api/auth/login?useCookies=true', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: formData.get("loginmail"),
                password: formData.get("loginpassword")
            })
        })
    }


  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <h1 id="login-title">Anmelden</h1>
        <form className="auth-form" method='POST' action={login}>
          <div className="auth-field">
            <label htmlFor="loginmail">E-Mail</label>
            <input type="email" name="login-mail" id="loginmail" autoComplete="username" required />
          </div>
          <div className="auth-field">
            <label htmlFor="loginpassword">Passwort</label>
            <input type="password" name="login-password" id="loginpassword" autoComplete="current-password" required/>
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
