import { formatDuration } from '../data/mock'
import { findPreviewScene } from '../utils/preview'

export default function ViolationList({ ticket, violations, activeId, onJump }) {
  if (!violations.length) {
    return <p className="empty-hint">AI 未检出违规片段</p>
  }

  return (
    <ul className="violation-list">
      {violations.map((v) => {
        const scene = findPreviewScene(ticket, { violationId: v.id })
        return (
          <li key={v.id} className={activeId === v.id ? 'active' : ''}>
            <div>
              <strong>{v.label}</strong>
              <span className="meta">
                {formatDuration(v.startSec)} – {formatDuration(v.endSec)}
              </span>
              {scene?.bubbleText || scene?.claimText ? (
                <span className="violation-desc">
                  {scene.bubbleText ?? scene.claimText}
                </span>
              ) : null}
            </div>
            <div className="violation-actions">
              <span className="confidence">{Math.round(v.confidence * 100)}%</span>
              <button type="button" onClick={() => onJump(v)}>
                跳转
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
