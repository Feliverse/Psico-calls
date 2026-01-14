import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Dashboard() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      if (!supabase) return
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (mounted) setUser(user)
    }
    load()
    return () => (mounted = false)
  }, [])

  return (
    <div>
      {!supabase && <p>Falta configurar Supabase (.env.local)</p>}
      {supabase && user ? (
        <div>
          <p>Conectado como: {user.email}</p>
          <p>Panel de psicólogo y calendario vendrán aquí.</p>
        </div>
      ) : supabase ? (
        <p>No autenticado.</p>
      ) : null}
    </div>
  )
}
