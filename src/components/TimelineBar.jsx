export default function TimelineBar({ durationSec, violations, currentSec, onSeek }) {
  if (!durationSec) return null

  return (
    <div className="timeline-bar">
      <div className="timeline-track" onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const ratio = (e.clientX - rect.left) / rect.width
        onSeek(ratio * durationSec)
      }}>
        {violations.map((v) => (
          <button
            key={v.id}
            type="button"
            className="timeline-mark"
            style={{
              left: `${(v.startSec / durationSec) * 100}%`,
              width: `${Math.max(((v.endSec - v.startSec) / durationSec) * 100, 1.5)}%`,
            }}
            title={`${v.label} · ${formatTime(v.startSec)}`}
            onClick={(e) => {
              e.stopPropagation()
              onSeek(v.startSec)
            }}
          />
        ))}
        <span
          className="timeline-playhead"
          style={{ left: `${(currentSec / durationSec) * 100}%` }}
        />
      </div>
      <div className="timeline-labels">
        <span>{formatTime(currentSec)}</span>
        <span>{formatTime(durationSec)}</span>
      </div>
    </div>
  )
}

function formatTime(sec) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
