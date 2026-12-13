import { isAuthenticated } from '../auth'
import { useNavigate } from 'react-router'
import { getCurrentUser } from '../auth'
import { useEffect, useState } from 'react'

export default function Dashboard() {
    const navigate = useNavigate()

    const [userData, setUserData] = useState<{ name: string, email: string } | null>(null)

    useEffect(()=>{
      getCurrentUser()
        .then((data)=>{
          setUserData(data)
        })
    }, [])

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
      <h2>Hello {userData?.name}</h2>
      <button onClick={logout}>abmelden</button>
    </>
  )
}
