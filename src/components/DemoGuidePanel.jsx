import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const DEMO_STEPS = [
  {
    phase: '管理员',
    items: [
      '点击「我是管理员」进入人效看板',
      '侧栏打开「工单池」，对待分配工单点「指派」→ 选审核员 A',
    ],
  },
  {
    phase: '审核员 · 核心演示',
    items: [
      '退出后点击「我是审核员A」→ 打开工单 T-1024 → 开始审核',
      '点右侧 AI 切片「跳转」，或点击下方 ASR 红底违规句',
      '观察视频与时间轴同步定位，最后提交「通过」或「拒绝」',
    ],
  },
  {
    phase: '闭环',
    items: [
      '再次以管理员进入，查看「今日已完成」数字变化',
    ],
  },
]

export default function DemoGuidePanel() {
  const { resetDemo } = useApp()
  const navigate = useNavigate()

  function handleReset() {
    resetDemo()
    navigate('/')
  }

  return (
    <aside className="demo-guide-panel" aria-label="推荐演示路径">
      <div className="guide-header">
        <h2>推荐演示路径</h2>
        <p>约 5 分钟走完全流程，建议按顺序操作</p>
      </div>

      <ol className="demo-steps">
        {DEMO_STEPS.map((group, gi) => (
          <li key={group.phase} className="demo-step-group">
            <div className="demo-step-phase">
              <span className="demo-step-index">{gi + 1}</span>
              <strong>{group.phase}</strong>
            </div>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="guide-highlight">
        <strong>亮点功能</strong>
        <p>AI 违规切片 ↔ 视频时间轴 ↔ ASR 文本，三处点击均可同步跳转</p>
      </div>

      <div className="guide-meta">
        <span>高保真原型 · Mock 数据</span>
        <span>非生产环境</span>
      </div>

      <button type="button" className="guide-reset-btn" onClick={handleReset}>
        重置演示数据
      </button>
    </aside>
  )
}
