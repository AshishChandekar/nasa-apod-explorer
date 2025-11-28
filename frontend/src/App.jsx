import React, { useEffect, useState } from 'react'
import Dashboard from './components/Dashboard'
import Gallery from './components/Gallery'
import DatePickerAPOD from './components/DatePickerAPOD'

export default function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="app">
      <header className="app-header">
        <h1>NASA APOD Explorer</h1>
      </header>
      <main>
        <Dashboard onSelect={setSelected} />
        <section className="controls">
          <DatePickerAPOD onSelect={setSelected} />
        </section>
        <Gallery onSelect={setSelected} />
        {selected && <div className="detail-area"><pre>{JSON.stringify(selected, null, 2)}</pre></div>}
      </main>
      <footer>Built for evaluation — uses NASA APOD API</footer>
    </div>
  )
}
