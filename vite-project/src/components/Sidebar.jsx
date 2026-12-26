
import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">◈ TraceLens</h2>

      <p className="menu-label">WORKSPACE</p>

      <nav>
        <NavLink to="/" end className="nav-item">
          ▦ Dashboard
        </NavLink>

        <NavLink to="/url-analyzer" className="nav-item">
          ⌕ URL Analyzer
        </NavLink>

        <NavLink to="/message-analyzer" className="nav-item">
          ✉ Message Analyzer
        </NavLink>

        <NavLink to="/history" className="nav-item">
          ◷ Scan History
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <p>TraceLens v1.0</p>
        <p>Cyber Threat Intelligence</p>
      </div>
    </aside>
  )
}

export default Sidebar
