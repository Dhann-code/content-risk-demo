import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MODERATORS,
  PRIORITY_LABELS,
  STATUS_LABELS,
  formatSla,
  getModeratorName,
  isTicketViewable,
} from '../data/mock'
import { useApp } from '../context/AppContext'

export default function TicketPool() {
  const { tickets, assignTicket } = useApp()
  const [filter, setFilter] = useState('all')
  const [assigningId, setAssigningId] = useState(null)

  const filtered = tickets.filter((t) =>
    filter === 'all' ? true : t.status === filter,
  )

  function handleAssign(ticketId, modId) {
    assignTicket(ticketId, modId)
    setAssigningId(null)
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>工单池</h1>
          <p>查看全部工单并指派给审核员</p>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">全部状态</option>
          <option value="pending">待分配</option>
          <option value="in_progress">进行中</option>
          <option value="approved">已通过</option>
          <option value="rejected">已拒绝</option>
        </select>
      </header>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>工单号</th>
              <th>标题</th>
              <th>优先级</th>
              <th>状态</th>
              <th>审核员</th>
              <th>SLA</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.title}</td>
                <td>
                  <span className={`tag priority-${t.priority}`}>
                    {PRIORITY_LABELS[t.priority]}
                  </span>
                </td>
                <td>
                  <span className={`tag status-${t.status}`}>
                    {STATUS_LABELS[t.status]}
                  </span>
                </td>
                <td>{getModeratorName(t.assigneeId)}</td>
                <td>{formatSla(t.slaDeadline)}</td>
                <td className="actions">
                  {t.status === 'pending' && (
                    <>
                      {assigningId === t.id ? (
                        <select
                          autoFocus
                          defaultValue=""
                          onChange={(e) => {
                            if (e.target.value) handleAssign(t.id, e.target.value)
                          }}
                          onBlur={() => setAssigningId(null)}
                        >
                          <option value="">选择审核员</option>
                          {MODERATORS.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <button
                          type="button"
                          className="btn-sm"
                          onClick={() => setAssigningId(t.id)}
                        >
                          指派
                        </button>
                      )}
                    </>
                  )}
                  {isTicketViewable(t) && (
                    <Link to={`/review/${t.id}`} className="link-sm">
                      查看
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
