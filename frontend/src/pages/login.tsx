import { useState } from 'react'
import { isAuthenticated } from '../auth'
import { Link, useNavigate } from 'react-router'
import PasswordField from '../components/password-field'

export default function Login() {
  const navigate = useNavigate()
  const [errorMessages, setErrorMessages] = useState<string[]>([])

    const redirect = async () => {
        const angemeldet = await isAuthenticated()
        console.log("test", angemeldet);

        if (angemeldet) {
            navigate('/dashboard', { replace: true })
        }
    }

    redirect()


  async function login(formData: FormData) {
    setErrorMessages([])

    const response = await fetch('/api/auth/login?useCookies=true', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: formData.get('login-mail'),
        password: formData.get('login-password'),
      }),
    }).catch(() => null)

    if (!response) {
      setErrorMessages(['Der Server ist gerade nicht erreichbar. Bitte versuche es erneut.'])
      return
    }

    if (response.ok) {
      navigate('/dashboard', { replace: true })
      return
    }

    if (response.status === 401) {
      setErrorMessages(['E-Mail oder Passwort ist falsch.'])
      return
    }

    const problem = await response.json().catch(() => null) as {
      errors?: Record<string, string[]>
    } | null
    const messages = Object.values(problem?.errors ?? {}).flat()

    setErrorMessages(messages.length > 0 ? messages : ['Die Anmeldung ist fehlgeschlagen.'])
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <h1 id="login-title">Anmelden</h1>
        <form className="auth-form" action={login}>
          <div className="auth-field">
            <label htmlFor="loginmail">E-Mail</label>
            <input type="email" name="login-mail" id="loginmail" autoComplete="username" required />
          </div>
          <PasswordField id="loginpassword" name="login-password" autoComplete="current-password" />
          {errorMessages.length > 0 && (
            <ul role="alert">
              {errorMessages.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          )}
          <input className="auth-submit" type="submit" value="Anmelden" />
        </form>
        <p className="auth-switch">
          Noch kein Konto? <Link className="auth-link" to="/register">Registrieren</Link>
        </p>
      </section>
    </main>
  )
}
