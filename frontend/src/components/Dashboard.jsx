import React, { useEffect, useState } from 'react'

export default function Dashboard({ onSelect }) {
  const [apod, setApod] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch('/api/apod/today')
      .then(r => r.json())
      .then(d => { setApod(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading today's APOD…</div>
  if (!apod) return <div>Failed to load</div>

  return (
    <div className="card" style={{ display:'flex', gap:12 }}>
      <div style={{ flex:'0 0 320px' }}>
        {apod.media_type === 'image' ? (
          <img src={apod.url} alt={apod.title} />
        ) : (
          <iframe title={apod.title} src={apod.url} width="320" height="180" frameBorder="0" allowFullScreen />
        )}
      </div>
      <div style={{ flex:1 }}>
        <h2>{apod.title}</h2>
        <p style={{ opacity:0.9 }}>{apod.explanation?.slice(0, 300)}{apod.explanation?.length > 300 ? '…' : ''}</p>
        <div style={{ marginTop:12 }}>
          <button onClick={() => onSelect(apod)}>Open details</button>
        </div>
      </div>
    </div>
  )
}
