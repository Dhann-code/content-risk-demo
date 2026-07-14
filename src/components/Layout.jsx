import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Layout() {
  const { role, logout } = useApp()
  const navigate = useNavigate()

  const links =
    role === 'admin'
      ? [
          { to: '/admin', label: '人效看板', end: true },
          { to: '/admin/pool', label: '工单池' },
        ]
      : [{ to: '/moderator', label: '我的工单', end: true }]

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">CR</span>
          <div>
            <strong>内容审核后台</strong>
            <small>Content Risk Demo</small>
          </div>
        </div>
        <nav>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button type="button" className="btn-ghost" onClick={handleLogout}>
            退出登录
          </button>
        </div>
      </aside>
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
