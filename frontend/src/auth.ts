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
