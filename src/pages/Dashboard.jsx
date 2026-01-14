import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import './Dashboard.css'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function load() {
      if (!supabase) {
        setLoading(false)
        return
      }
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (mounted) {
        setUser(user)
        setLoading(false)
      }
    }
    load()
    return () => (mounted = false)
  }, [])

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Cargando...</div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      {!supabase && (
        <div className="alert alert-error">
          ⚠️ Falta configurar Supabase (.env.local)
        </div>
      )}
      {supabase && user ? (
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1>Panel del Psicólogo</h1>
            <p className="text-muted">Bienvenido, {user.email}</p>
          </div>
          <div className="dashboard-grid">
            <div className="card">
              <div className="card-header">
                <h3>📅 Próximas Citas</h3>
              </div>
              <p className="text-muted">Los detalles de tus citas aparecerán aquí.</p>
            </div>
            <div className="card">
              <div className="card-header">
                <h3>📊 Estadísticas</h3>
              </div>
              <p className="text-muted">Panel de estadísticas vendrá aquí.</p>
            </div>
            <div className="card">
              <div className="card-header">
                <h3>⚙️ Configuración</h3>
              </div>
              <p className="text-muted">Configura tu perfil y preferencias.</p>
            </div>
          </div>
        </div>
      ) : supabase ? (
        <div className="auth-required">
          <div className="alert alert-info">
            ℹ️ No autenticado. Por favor, inicia sesión para acceder al dashboard.
          </div>
        </div>
      ) : null}
    </div>
  )
}
