import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <header style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/">Inicio</Link>
        <Link to="/book">Reservar</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Iniciar sesión</Link>
        <Link to="/register">Registro</Link>
      </nav>
    </header>
  )
}
