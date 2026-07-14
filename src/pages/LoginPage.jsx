import { useNavigate } from 'react-router-dom'
import { MODERATORS } from '../data/mock'
import { useApp } from '../context/AppContext'

export default function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()

  function enterAsAdmin() {
    login('admin')
    navigate('/admin')
  }

  function enterAsModerator(modId) {
    login('moderator', modId)
    navigate('/moderator')
  }

  return (
    <div className="login-page">
      <div className="login-bg" aria-hidden="true" />

      <div className="login-panel login-panel-entry">
        <div className="login-brand">
          <span className="login-logo">CR</span>
          <div>
            <p className="login-eyebrow">Content Risk Demo</p>
            <h1>内容审核后台</h1>
          </div>
        </div>

        <p className="login-desc">
          工单看板 + AI 快速定位违规内容交互原型
        </p>

        <div className="login-role-block">
          <div className="role-block-head">
            <span className="role-badge admin">管理员</span>
            <p>查看人效、管理工单池、指派任务</p>
          </div>
          <button
            type="button"
            className="btn-primary login-role-btn"
            onClick={enterAsAdmin}
          >
            我是管理员
          </button>
        </div>

        <div className="login-role-block">
          <div className="role-block-head">
            <span className="role-badge moderator">审核员</span>
            <p>处理工单，用 AI 切片与 ASR 定位违规点</p>
          </div>
          <div className="role-buttons">
            {MODERATORS.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className="btn-primary login-role-btn"
                onClick={() => enterAsModerator(mod.id)}
              >
                我是{mod.name.replace(/\s/g, '')}
              </button>
            ))}
          </div>
        </div>

        <p className="login-footnote">
          演示数据保存在浏览器本地，右侧可随时「重置演示数据」
        </p>
      </div>
    </div>
  )
}
