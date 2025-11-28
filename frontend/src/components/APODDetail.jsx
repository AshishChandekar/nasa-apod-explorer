import React from 'react'

export default function APODDetail({ item, onClose }) {
  if (!item) return null
  return (
    <div className="detail-area">
      <button onClick={onClose}>Close</button>
      <h2>{item.title} <small>({item.date})</small></h2>
      <div>
        {item.media_type === 'image' ? <img src={item.url} alt={item.title} style={{width:'100%'}}/> : <iframe title={item.title} src={item.url} width="100%" height="480"/>}
      </div>
      <p>{item.explanation}</p>
      {item.copyright && <p>© {item.copyright}</p>}
    </div>
  )
}
