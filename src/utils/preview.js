import { formatDuration } from '../data/mock'

export function getPreviewScenes(ticket) {
  return ticket.previewScenes ?? []
}

export function findPreviewScene(ticket, { sec, violationId, asrId } = {}) {
  const scenes = getPreviewScenes(ticket)
  if (!scenes.length) return null

  if (violationId) {
    return scenes.find((s) => s.violationId === violationId) ?? scenes[0]
  }
  if (asrId) {
    return scenes.find((s) => s.asrId === asrId) ?? scenes[0]
  }
  if (sec != null) {
    const inRange = scenes.find((s) => sec >= s.startSec && sec <= s.endSec)
    if (inRange) return inRange
    return scenes.reduce((best, s) =>
      Math.abs(s.startSec - sec) < Math.abs(best.startSec - sec) ? s : best,
    )
  }
  return scenes[0]
}

export function enrichScene(ticket, scene) {
  if (!scene) return null

  const asr = ticket.asrSegments?.find((s) => s.id === scene.asrId)
  const violation = ticket.aiViolations?.find((v) => v.id === scene.violationId)

  return {
    ...scene,
    detectLabel:
      scene.detectLabel ??
      (violation
        ? `AI 检出 · ${violation.label} ${Math.round(violation.confidence * 100)}%`
        : '未检出风险'),
    timeLabel: scene.timeLabel ?? formatDuration(scene.startSec),
    asrText: asr?.text ?? scene.subtitle ?? '',
  }
}

export function getInitialReviewState(ticket) {
  const sec = 0
  const scene = findPreviewScene(ticket, { sec })
  const asrAtStart = ticket.asrSegments?.find(
    (s) => sec >= s.startSec && sec <= s.endSec,
  )

  return {
    currentSec: sec,
    activeScene: enrichScene(ticket, scene),
    activeViolationId: null,
    activeAsrId: asrAtStart?.id ?? null,
  }
}
