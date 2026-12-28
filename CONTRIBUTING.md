# 协作与 Pull Request（PR）提交指南

欢迎一起共建 **AI FORGE｜智造场** 官方网站！本仓库为公开仓库，任何 GitHub 用户无需额外权限即可通过 Fork 提交 Pull Request。

## 提交 PR 的步骤

1. 点击仓库右上角的 **Fork**，将本仓库复刻到你自己的 GitHub 账号下。
2. 将你 Fork 后的仓库克隆到本地，并新建一个功能分支：
   ```bash
   git checkout -b feat/your-change
   ```
3. 修改或新增页面内容（例如 `index.html`），在浏览器中本地打开确认效果与响应式显示正常。
4. 提交更改并推送到你的 Fork 仓库：
   ```bash
   git add .
   git commit -m "feat: 简述你的改动"
   git push origin feat/your-change
   ```
5. 在 GitHub 上打开本仓库的 **Pull Requests** 页面，点击 **New pull request**，选择你的分支并提交说明。

## 提交前请注意

- 请勿提交任何密钥、API Token、个人隐私信息或未公开的内部商业文档。
- 请保持品牌视觉统一：主品牌名写作 `AI FORGE | 智造场`，核心配色为铸铁黑 `#111211`、炉火橙 `#FF541B`、纸白 `#F3F2ED`、纯白 `#FFFFFF`。
- 公开页面不展示未经确认的活动时间、地点或内部费用细节。
