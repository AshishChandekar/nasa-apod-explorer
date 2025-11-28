import React, { useEffect, useState } from 'react'

export default function Gallery({ onSelect }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    async function load() {
      const end = new Date().toISOString().slice(0,10)
      const start = new Date(Date.now() - 7*24*3600*1000).toISOString().slice(0,10)
      const res = await fetch(`/api/apod/range?start=${start}&end=${end}`)
      const data = await res.json()
      setItems(Array.isArray(data) ? data.reverse() : [])
    }
    load()
  }, [])

  return (
    <section>
      <h3>Recent APODs</h3>
      <div className="gallery-grid">
        {items.map(it => (
          <div className="card" key={it.date} onClick={() => onSelect(it)}>
            {it.media_type === 'image' ? <img src={it.url} alt={it.title} /> : <div style={{height:140,display:'flex',alignItems:'center',justifyContent:'center'}}>Video</div>}
            <h4 style={{margin:'8px 0 0 0'}}>{it.title}</h4>
            <small style={{opacity:0.8}}>{it.date}</small>
          </div>
        ))}
      </div>
    </section>
  )
}
