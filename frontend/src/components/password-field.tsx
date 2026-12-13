import { useState } from 'react'

type PasswordFieldProps = {
  id: string
  name: string
  autoComplete: 'current-password' | 'new-password'
}

export default function PasswordField({ id, name, autoComplete }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="auth-field">
      <label htmlFor={id}>Passwort</label>
      <div className="auth-password">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          required
        />
        <button
          type="button"
          className="auth-password-toggle"
          aria-controls={id}
          aria-label={visible ? 'Passwort ausblenden' : 'Passwort anzeigen'}
          onClick={() => setVisible((previous) => !previous)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            {visible ? (
              <>
                <path d="M3 3l18 18" />
                <path d="M10 5.2c.7-.13 1.4-.2 2-.2 4.5 0 7.8 3.2 10 7a19 19 0 0 1-3 3.8M6.5 6.5C4.7 8 3.2 9.9 2 12c2.2 3.8 5.5 7 10 7 1.6 0 3-.4 4.4-1.1" />
              </>
            ) : (
              <>
                <path d="M2 12c2.2-3.8 5.5-7 10-7s7.8 3.2 10 7c-2.2 3.8-5.5 7-10 7S4.2 15.8 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  )
}
