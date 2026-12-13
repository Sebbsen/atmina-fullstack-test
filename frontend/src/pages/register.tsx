import {useState} from 'react'
import { Link, useNavigate } from 'react-router'
import PasswordField from '../components/password-field'

export default function Register() {
    const navigate = useNavigate()
    const [errorMessages, setErrorMessages] = useState<string[]>([])

    async function register(formData: FormData) {
        setErrorMessages([])
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: formData.get('register-name'),
                email: formData.get('register-email'),
                password: formData.get('register-password'),
            })
        })

        console.log(response)

        if (!response.ok) {
            const problem = await response.json() as {
                title?: string
                errors?: Record<string, string[]>
            }

            const messages = Object.values(problem.errors ?? {}).flat()

            setErrorMessages(messages)
            console.log(problem.errors) // Fehlercodes mit ihren Meldungen
            console.log(messages)       // Alle Meldungen als Liste
        }

        if (response.ok) {
            navigate('/register/success', { replace: true })
        }
    }


  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <h1 id="register-title">Konto erstellen</h1>
        <form className="auth-form" action={register}>
          <div className="auth-field">
            <label htmlFor="registername">Name</label>
            <input type="text" name="register-name" id="registername" autoComplete="name" required />
          </div>
          <div className="auth-field">
            <label htmlFor="registermail">E-Mail</label>
            <input type="email" name="register-email" id="registermail" autoComplete="email" required />
          </div>
          <PasswordField id="registerpassword" name="register-password" autoComplete="new-password" />
          {errorMessages.length > 0 && (
            <ul>
                {errorMessages.map((message) => (
                <li key={message}>{message}</li>
                ))}
            </ul>
            )}
          <input className="auth-submit" type="submit" value="Registrieren" />
        </form>
        <p className="auth-switch">
          Schon ein Konto? <Link className="auth-link" to="/login">Zum Login</Link>
        </p>
      </section>
    </main>
  )
}
