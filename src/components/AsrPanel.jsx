import { formatDuration } from '../data/mock'

export default function AsrPanel({ segments, activeId, onJump }) {
  return (
    <div className="asr-panel">
      <h3>ASR 文本 · 违规句高亮</h3>
      <div className="asr-segments">
        {segments.map((seg) => (
          <button
            key={seg.id}
            type="button"
            className={`asr-segment ${seg.violation ? 'violation' : ''} ${activeId === seg.id ? 'active' : ''}`}
            onClick={() => onJump(seg)}
          >
            <span className="asr-time">{formatDuration(seg.startSec)}</span>
            <span>{seg.text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
