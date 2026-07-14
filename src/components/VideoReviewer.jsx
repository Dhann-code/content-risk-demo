import { useState } from 'react'
import TimelineBar from './TimelineBar'
import ViolationList from './ViolationList'
import AsrPanel from './AsrPanel'
import ContentPreview from './ContentPreview'
import {
  enrichScene,
  findPreviewScene,
  getInitialReviewState,
} from '../utils/preview'

export default function VideoReviewer({ ticket }) {
  const initial = getInitialReviewState(ticket)
  const [currentSec, setCurrentSec] = useState(initial.currentSec)
  const [activeScene, setActiveScene] = useState(initial.activeScene)
  const [activeViolationId, setActiveViolationId] = useState(initial.activeViolationId)
  const [activeAsrId, setActiveAsrId] = useState(initial.activeAsrId)

  function seekTo(sec) {
    const scene = findPreviewScene(ticket, { sec })
    setCurrentSec(sec)
    setActiveScene(enrichScene(ticket, scene))
    if (scene?.violationId) setActiveViolationId(scene.violationId)
    if (scene?.asrId) setActiveAsrId(scene.asrId)
  }

  function handleViolationJump(v) {
    const scene = findPreviewScene(ticket, { violationId: v.id })
    setActiveViolationId(v.id)
    setActiveAsrId(scene?.asrId ?? null)
    setActiveScene(enrichScene(ticket, scene))
    setCurrentSec(v.startSec)
  }

  function handleAsrJump(seg) {
    const scene = findPreviewScene(ticket, { asrId: seg.id })
    setActiveAsrId(seg.id)
    setActiveViolationId(scene?.violationId ?? null)
    setActiveScene(enrichScene(ticket, scene))
    setCurrentSec(seg.startSec)
  }

  return (
    <div className="reviewer-grid">
      <div className="reviewer-main">
        <ContentPreview scene={activeScene} ticket={ticket} />
        <TimelineBar
          durationSec={ticket.durationSec}
          violations={ticket.aiViolations}
          currentSec={currentSec}
          onSeek={seekTo}
        />
        <AsrPanel
          segments={ticket.asrSegments}
          activeId={activeAsrId}
          onJump={handleAsrJump}
        />
      </div>
      <aside className="reviewer-side">
        <h3>AI 违规切片</h3>
        <p className="side-hint">点击条目或时间轴标记，画面与 ASR 将同步跳转</p>
        <ViolationList
          ticket={ticket}
          violations={ticket.aiViolations}
          activeId={activeViolationId}
          onJump={handleViolationJump}
        />
      </aside>
    </div>
  )
}
