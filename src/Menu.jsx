import { NavLink } from 'react-router-dom'

export default function Menu({ sportkozpontNev, jelmondat, kivalasztottTelephely, setKivalasztottTelephely }) {
  return (
    <header>
      <div className="marka">
        <strong>{sportkozpontNev}</strong>
        <span>{jelmondat}</span>
      </div>
      <nav>
        <NavLink to="/">Kezdőoldal</NavLink>
        <NavLink to="/edzesek">Edzések</NavLink>
        <NavLink to="/nyitvatartas">Nyitvatartás</NavLink>
      </nav>
      <select
        value={kivalasztottTelephely}
        onChange={(e) => setKivalasztottTelephely(e.target.value)}
      >
        <option value="Belváros">Belváros</option>
        <option value="Egyetemváros">Egyetemváros</option>
      </select>
    </header>
  )
}
