import { useState } from 'react'
import VideoCall from '../components/VideoCall'

export default function Book() {
  const [type, setType] = useState('online')
  const [showVideo, setShowVideo] = useState(false)

  function handleReserve(e) {
    e.preventDefault()
    // Placeholder: here you would call your API / Supabase function to create an appointment
    if (type === 'online') setShowVideo(true)
    alert('Reserva creada (placeholder).')
  }

  return (
    <div>
      <h2>Reservar cita</h2>
      <form onSubmit={handleReserve} style={{ maxWidth: 560 }}>
        <label>
          Tipo:
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="online">Online</option>
            <option value="presencial">Presencial</option>
            <option value="incognito">Incógnito</option>
          </select>
        </label>
        <div style={{ marginTop: 12 }}>
          <button type="submit">Reservar</button>
        </div>
      </form>

      {showVideo && (
        <section style={{ marginTop: 18 }}>
          <h3>Video llamada (sala generada)</h3>
          <VideoCall />
        </section>
      )}
    </div>
  )
}
