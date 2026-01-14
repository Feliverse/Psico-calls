import { useEffect, useRef } from 'react'

export default function VideoCall({ room = null, style }) {
  const iframeRef = useRef(null)
  const roomName = room || `psico-${Math.random().toString(36).slice(2, 9)}`

  useEffect(() => {
    // We embed Jitsi Meet via iframe to keep it dependency-free.
    // For production consider the external API for more control.
    const iframe = iframeRef.current
    if (!iframe) return
    iframe.src = `https://meet.jit.si/${roomName}`
  }, [room])

  return (
    <div style={{ width: '100%', height: 520, ...style }}>
      <iframe
        ref={iframeRef}
        title="Video call"
        style={{ width: '100%', height: '100%', border: 0 }}
        allow="camera; microphone; fullscreen; display-capture"
      />
    </div>
  )
}
