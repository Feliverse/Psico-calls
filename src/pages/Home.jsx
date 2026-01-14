import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h1>Psico Calls</h1>
      <p>Bienvenido. Reserva citas presenciales, online o incognito con psicólogos.</p>
      <p>
        <Link to="/book">Reservar una cita</Link>
      </p>
    </div>
  )
}
