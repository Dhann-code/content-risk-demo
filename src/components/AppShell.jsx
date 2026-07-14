import DemoGuidePanel from './DemoGuidePanel'

export default function AppShell({ children }) {
  return (
    <div className="app-shell">
      <div className="app-shell-main">{children}</div>
      <DemoGuidePanel />
    </div>
  )
}
