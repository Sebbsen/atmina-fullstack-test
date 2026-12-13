import { isAuthenticated } from '../auth'
import { useNavigate } from 'react-router'

export default function Dashboard() {
    const navigate = useNavigate()

  const redirect = async () => {
      const angemeldet = await isAuthenticated()
      console.log("test", angemeldet);

      if (!angemeldet) {
          navigate('/login', { replace: true })
      }
  }
  redirect()

  const logout = async () => {

    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    })

    if (response.ok) {
      navigate('/login', { replace: true })
    }

  }




  return (
    <>
      <h1>Dashboard</h1>
      <button onClick={logout}>abmelden</button>
    </>
  )
}
