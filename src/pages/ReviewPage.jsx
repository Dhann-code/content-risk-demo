import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  formatSla,
  getModeratorName,
} from '../data/mock'
import { useApp } from '../context/AppContext'
import VideoReviewer from '../components/VideoReviewer'

export default function ReviewPage() {
  const { ticketId } = useParams()
  const { tickets, role, submitReview } = useApp()
  const navigate = useNavigate()

  const ticket = tickets.find((t) => t.id === ticketId)

  if (!ticket) {
    return (
      <div className="page standalone">
        <p>工单不存在</p>
        <Link to="/">返回首页</Link>
      </div>
    )
  }

  function handleSubmit(result) {
    submitReview(ticket.id, result)
    navigate(role === 'admin' ? '/admin/pool' : '/moderator')
  }

  const canReview =
    role === 'moderator' && ticket.status === 'in_progress'

  return (
    <div className="review-page">
      <header className="review-header">
        <div>
          <Link to={role === 'admin' ? '/admin/pool' : '/moderator'} className="back-link">
            ← 返回
          </Link>
          <h1>
            {ticket.id} · {ticket.title}
          </h1>
          <p>
            审核员 {getModeratorName(ticket.assigneeId)} · 优先级{' '}
            {PRIORITY_LABELS[ticket.priority]} · SLA {formatSla(ticket.slaDeadline)} ·{' '}
            {STATUS_LABELS[ticket.status]}
            {role === 'admin' && (
              <span className="view-only-tag"> · 管理员仅可查看</span>
            )}
          </p>
        </div>
        {canReview && (
          <div className="review-actions">
            <button
              type="button"
              className="btn-danger"
              onClick={() => handleSubmit('reject')}
            >
              拒绝
            </button>
            <button
              type="button"
              className="btn-success"
              onClick={() => handleSubmit('approve')}
            >
              通过
            </button>
          </div>
        )}
      </header>

      <VideoReviewer ticket={ticket} />
    </div>
  )
}
