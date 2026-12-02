import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Menu from './Menu.jsx'
import Kezdolap from './oldalak/Kezdolap.jsx'
import Edzesek from './oldalak/Edzesek.jsx'
import Nyitvatartas from './oldalak/Nyitvatartas.jsx'

export default function App() {
  const [kivalasztottTelephely, setKivalasztottTelephely] = useState('Belváros')

  return (
    <>
      <Menu
        sportkozpontNev="ActiveSport"
        jelmondat="Mozgásban az egészség!"
        kivalasztottTelephely={kivalasztottTelephely}
        setKivalasztottTelephely={setKivalasztottTelephely}
      />
      <p className="telephely">Kiválasztott telephely: {kivalasztottTelephely}</p>
      <Routes>
        <Route path="/" element={<Kezdolap/>} />
        <Route path="/edzesek" element={<Edzesek/>} />
        <Route path="/nyitvatartas" element={<Nyitvatartas/>} />
      </Routes>
    </>
  )
}
