import { useApp } from '../context/AppContext'
import { isSlaOverdue } from '../data/mock'

export default function AdminDashboard() {
  const { metrics, tickets } = useApp()

  const pending = tickets.filter((t) => t.status === 'pending').length
  const active = tickets.filter((t) => t.status === 'in_progress').length
  const done = tickets.filter(
    (t) => t.status === 'approved' || t.status === 'rejected',
  ).length
  const overdue = tickets.filter((t) => isSlaOverdue(t.slaDeadline)).length
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>人效看板</h1>
          <p>实时掌握审核员负载与团队 SLA 情况</p>
        </div>
      </header>

      <div className="stat-grid">
        <div className="stat-card">
          <span>待分配</span>
          <strong>{pending}</strong>
        </div>
        <div className="stat-card">
          <span>进行中</span>
          <strong>{active}</strong>
        </div>
        <div className="stat-card">
          <span>今日已完成</span>
          <strong>{done}</strong>
        </div>
        <div className="stat-card warn">
          <span>SLA 超时</span>
          <strong>{overdue}</strong>
        </div>
      </div>

      <h2 className="section-title">审核员人效</h2>
      <div className="moderator-grid">
        {metrics.map((mod) => (
          <div key={mod.id} className="moderator-card">
            <h3>{mod.name}</h3>
            <dl>
              <div>
                <dt>进行中</dt>
                <dd>{mod.active}</dd>
              </div>
              <div>
                <dt>今日完成</dt>
                <dd>{mod.done}</dd>
              </div>
              <div>
                <dt>平均耗时</dt>
                <dd>{mod.done ? `${mod.avgMin} 分钟` : '—'}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  )
}
