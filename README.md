# 内容审核后台 · Content Risk Demo

产品经理专家岗面试演示原型：**工单看板 + AI 违规内容定位**。

## 功能

- **管理员**：人效看板、工单池、指派审核员
- **审核员**：我的工单、长视频审核详情
- **核心演示**：AI 违规切片跳转 + ASR 违规句高亮同步 seek

## 本地运行

```bash
cd content-risk-demo
npm install
npm run dev
```

浏览器打开 **http://localhost:5173**

## 演示路径（推荐）

1. 首页 → **以管理员身份进入**
2. 查看 **人效看板** → 进入 **工单池**
3. 对待分配工单点 **指派** → 选择审核员
4. 退出 → 以该 **审核员** 身份进入
5. **我的工单** → **开始审核**
6. 点击右侧 **AI 违规切片「跳转」** 或下方 **ASR 高亮句**
7. 点 **通过** 或 **拒绝** → 回到管理员看板，完成数变化

## 部署到公网（Vercel）

1. 将本项目推送到 GitHub
2. 登录 [vercel.com](https://vercel.com) → New Project → Import 仓库
3. Root Directory 设为 `content-risk-demo`（若在 monorepo 内）
4. Framework Preset 选 **Vite**，Deploy
5. 获得 `https://xxx.vercel.app` 演示链接

## 技术说明

- Vite + React + React Router
- Mock 数据 + localStorage 持久化
- 演示视频为公开 sample（Big Buck Bunny）
- AI 违规点为预置 mock，非真实模型推理

## 文档

- [背景与问题](docs/01-背景与问题.md)
- [PRD 摘要](docs/04-PRD.md)
- [演示脚本](docs/06-演示脚本.md)
