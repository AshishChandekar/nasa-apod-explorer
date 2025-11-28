import React from 'react'

export default function DatePickerAPOD({ onSelect }) {
  const handle = async (e) => {
    const date = e.target.value
    if (!date) return
    const res = await fetch(`/api/apod?date=${date}`)
    const data = await res.json()
    onSelect(data)
  }

  return (
    <div>
      <label>Pick a date: <input type="date" onChange={handle} /></label>
    </div>
  )
}
