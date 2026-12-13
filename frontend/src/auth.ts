export async function isAuthenticated(): Promise<boolean> {
  const response = await fetch('/api/auth/manage/info', { cache: 'no-store' })

  if (response.status === 401) {
    return false
  }

  if (!response.ok) {
    throw new Error('Der Anmeldestatus konnte nicht geprüft werden.')
  }

  return true
}


export async function getCurrentUser(): Promise<{name: string, email: string} | null> {
  const response = await fetch('/api/auth/userdata', { cache: 'no-store' })
  if (response.status === 401) return null
  if (!response.ok) throw new Error('Profil konnte nicht geladen werden.')

  return response.json()
}