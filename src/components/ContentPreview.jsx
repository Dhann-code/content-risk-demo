export default function ContentPreview({ scene, ticket }) {
  if (!scene) {
    return (
      <div className="content-preview content-preview-empty">
        <p>暂无画面预览</p>
      </div>
    )
  }

  const linkedAsr = ticket?.asrSegments?.find((s) => s.id === scene.asrId)
  const linkedViolation = ticket?.aiViolations?.find(
    (v) => v.id === scene.violationId,
  )

  return (
    <div className={`content-preview scene-${scene.sceneType}`}>
      <div className="preview-frame-header">
        <span className="preview-time">{scene.timeLabel}</span>
        <span className="preview-detect-badge">{scene.detectLabel}</span>
      </div>

      <div className="preview-scene-body">
        <SceneVisual scene={scene} violation={linkedViolation} />
      </div>

      <div className="preview-asr-sync">
        <span className="preview-asr-label">ASR 同步字幕</span>
        <p>{renderAsrSubtitle(scene, linkedAsr)}</p>
      </div>
    </div>
  )
}

function SceneVisual({ scene, violation }) {
  switch (scene.sceneVariant) {
    case 'travel-street':
      return <TravelStreetScene scene={scene} />
    case 'travel-fight':
      return <TravelFightScene scene={scene} violation={violation} />
    case 'travel-shop':
      return <TravelShopScene scene={scene} violation={violation} />
    case 'travel-product':
      return <TravelProductScene scene={scene} violation={violation} />
    case 'travel-mountain':
      return <TravelMountainScene scene={scene} />
    case 'gaming-lobby':
      return <GamingLobbyScene scene={scene} />
    case 'gaming-donate':
      return <GamingDonateScene scene={scene} violation={violation} />
    case 'food-noodle':
      return <FoodNoodleScene scene={scene} />
    case 'fitness-squat':
      return <FitnessSquatScene scene={scene} />
    case 'fitness-claim':
      return <FitnessClaimScene scene={scene} violation={violation} />
    case 'pet-sunny':
      return <PetSunnyScene scene={scene} />
    case 'pet-abuse':
      return <PetAbuseScene scene={scene} violation={violation} />
    case 'tech-unbox':
      return <TechUnboxScene scene={scene} />
    case 'tech-compare':
      return <TechCompareScene scene={scene} violation={violation} />
    default:
      return <FallbackScene scene={scene} violation={violation} />
  }
}

function renderAsrSubtitle(scene, linkedAsr) {
  if (scene.subtitleParts) {
    return scene.subtitleParts.map((part, i) =>
      part.highlight ? (
        <mark key={i}>{part.text}</mark>
      ) : (
        <span key={i}>{part.text}</span>
      ),
    )
  }
  return linkedAsr?.text ?? scene.asrText ?? scene.subtitle ?? ''
}

function SceneLabel({ scene }) {
  return <div className="mock-scene-label">{scene.sceneTitle}</div>
}

function TravelStreetScene({ scene }) {
  return (
    <div className="illus illus-travel-street">
      <SceneLabel scene={scene} />
      <div className="illus-sign">四方街</div>
      <div className="illus-street" />
      <div className="illus-crowd">
        <span /><span /><span /><span /><span />
      </div>
      <div className="illus-vlog-pip">Vlog POV</div>
      <div className="illus-caption">{scene.visualCaption}</div>
    </div>
  )
}

function TravelFightScene({ scene, violation }) {
  return (
    <div className="illus illus-travel-fight">
      <SceneLabel scene={scene} />
      <div className="illus-alley-sign">古城胡同</div>
      <div className="illus-figure illus-figure-a" />
      <div className="illus-figure illus-figure-b" />
      <div className="ai-detect-box illus-fight-box">
        <span className="ai-detect-tag">{violation?.label ?? '暴力画面'}</span>
      </div>
      <div className="illus-action-tag">推搡冲突</div>
    </div>
  )
}

function TravelShopScene({ scene, violation }) {
  return (
    <div className="illus illus-travel-shop">
      <SceneLabel scene={scene} />
      <div className="illus-shop-sign">特产店</div>
      <div className="illus-shelf" />
      <div className="illus-bag">特产袋 · ¥98</div>
      <div className="illus-facecam" />
      <div className="mock-speech-bubble illus-shop-bubble">{scene.bubbleText}</div>
      <div className="illus-violation-pill">{violation?.label}</div>
    </div>
  )
}

function TravelProductScene({ scene, violation }) {
  return (
    <div className="illus illus-travel-product">
      <SceneLabel scene={scene} />
      <div className="illus-product-jar">
        <span>旅行必备膏</span>
      </div>
      <div className="mock-claim-banner">{scene.claimText}</div>
      <div className="illus-violation-pill">{violation?.label}</div>
    </div>
  )
}

function TravelMountainScene({ scene }) {
  return (
    <div className="illus illus-travel-mountain">
      <SceneLabel scene={scene} />
      <div className="illus-mountain-range" />
      <div className="illus-mountain-name">玉龙雪山</div>
      <div className="illus-road" />
      <div className="illus-caption">{scene.visualCaption}</div>
    </div>
  )
}

function GamingLobbyScene({ scene }) {
  return (
    <div className="illus illus-gaming-lobby">
      <SceneLabel scene={scene} />
      <div className="illus-game-ui">
        <div className="illus-game-title">排位赛 · 热身</div>
        <div className="illus-game-btn">开始匹配</div>
      </div>
      <div className="illus-facecam illus-streamer-cam">主播</div>
    </div>
  )
}

function GamingDonateScene({ scene, violation }) {
  return (
    <div className="illus illus-gaming-donate">
      <SceneLabel scene={scene} />
      <div className="illus-game-screen" />
      <div className="illus-facecam illus-streamer-cam">主播</div>
      <div className="illus-donate-panel">
        <span className="chat-warn">{scene.bubbleText}</span>
      </div>
      <div className="illus-violation-pill">{violation?.label}</div>
    </div>
  )
}

function FoodNoodleScene({ scene }) {
  return (
    <div className="illus illus-food-noodle">
      <SceneLabel scene={scene} />
      <div className="illus-rest-sign">老字号</div>
      <div className="illus-noodle-bowl">
        <span className="illus-noodle-text">招牌牛肉面</span>
      </div>
      <div className="illus-steam" />
    </div>
  )
}

function FitnessSquatScene({ scene }) {
  return (
    <div className="illus illus-fitness-squat">
      <SceneLabel scene={scene} />
      <div className="illus-gym-floor" />
      <div className="illus-squat-person" />
      <div className="illus-form-tip">膝盖 ≤ 脚尖</div>
    </div>
  )
}

function FitnessClaimScene({ scene, violation }) {
  return (
    <div className="illus illus-fitness-claim">
      <SceneLabel scene={scene} />
      <div className="illus-instructor" />
      <div className="illus-spine-icon">腰椎</div>
      <div className="mock-claim-banner medical-claim">{scene.claimText}</div>
      <div className="illus-violation-pill">{violation?.label}</div>
    </div>
  )
}

function PetSunnyScene({ scene }) {
  return (
    <div className="illus illus-pet-sunny">
      <SceneLabel scene={scene} />
      <div className="illus-sun" />
      <div className="illus-grass" />
      <div className="illus-cat illus-cat-happy" />
      <div className="illus-caption">橘猫 · 晒太阳</div>
    </div>
  )
}

function PetAbuseScene({ scene, violation }) {
  return (
    <div className="illus illus-pet-abuse">
      <SceneLabel scene={scene} />
      <div className="illus-hand illus-hand-left" />
      <div className="illus-hand illus-hand-right" />
      <div className="illus-cat illus-cat-scared" />
      <div className="ai-detect-box illus-pet-box">
        <span className="ai-detect-tag">{violation?.label ?? '虐待动物嫌疑'}</span>
      </div>
      <div className="illus-shout">「给我老实点！」</div>
    </div>
  )
}

function TechUnboxScene({ scene }) {
  return (
    <div className="illus illus-tech-unbox">
      <SceneLabel scene={scene} />
      <div className="illus-desk" />
      <div className="illus-box illus-box-a">手机 A</div>
      <div className="illus-box illus-box-b">手机 B</div>
      <div className="illus-caption">外包装对比</div>
    </div>
  )
}

function TechCompareScene({ scene, violation }) {
  return (
    <div className="illus illus-tech-compare">
      <SceneLabel scene={scene} />
      <div className="mock-phone mock-phone-ours">本品牌</div>
      <div className="mock-phone mock-phone-rival">{scene.rivalLabel}</div>
      <div className="mock-rival-text">{scene.bubbleText}</div>
      <div className="illus-violation-pill">{violation?.label}</div>
    </div>
  )
}

function FallbackScene({ scene, violation }) {
  return (
    <div className="illus illus-fallback">
      <SceneLabel scene={scene} />
      <p>{scene.visualCaption ?? scene.sceneTitle}</p>
      {violation && <div className="illus-violation-pill">{violation.label}</div>}
    </div>
  )
}
