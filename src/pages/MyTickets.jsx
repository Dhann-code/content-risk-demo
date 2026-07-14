import { Link } from 'react-router-dom'
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  formatSla,
} from '../data/mock'
import { useApp } from '../context/AppContext'

export default function MyTickets() {
  const { tickets, moderatorId } = useApp()

  const mine = tickets.filter((t) => t.assigneeId === moderatorId)

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>我的工单</h1>
          <p>处理指派给自己的长视频审核任务</p>
        </div>
      </header>

      {mine.length === 0 ? (
        <p className="empty-hint">暂无指派工单，请让管理员从工单池分配</p>
      ) : (
        <div className="ticket-cards">
          {mine.map((t) => (
            <article key={t.id} className="ticket-card">
              <div className="ticket-card-head">
                <span className="ticket-id">{t.id}</span>
                <span className={`tag status-${t.status}`}>
                  {STATUS_LABELS[t.status]}
                </span>
              </div>
              <h3>{t.title}</h3>
              <div className="ticket-meta">
                <span className={`tag priority-${t.priority}`}>
                  优先级 {PRIORITY_LABELS[t.priority]}
                </span>
                <span>SLA {formatSla(t.slaDeadline)}</span>
                <span>AI 检出 {t.aiViolations.length} 处</span>
              </div>
              {t.status === 'in_progress' ? (
                <Link to={`/review/${t.id}`} className="btn-primary">
                  开始审核
                </Link>
              ) : (
                <Link to={`/review/${t.id}`} className="btn-secondary ticket-view-btn">
                  查看详情
                </Link>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
