# AI FORGE | 智造场官网 — 项目进度与 AI 交接手册

> **用途说明**：本文档记录了「AI FORGE | 智造场」官网 2.0 已完成的全部工作、不可违背的品牌/内容规范，以及后续待办流程。如果当前 AI 额度用尽，直接用其他 AI 编程工具（Cursor、Claude Code、Codex、Antigravity 等）打开本文件夹，并让它先阅读本文件即可无缝接续。

---

## 一、项目位置与仓库信息

- **本地官网目录**：`/Users/macbook/Desktop/东莞AI社群/ai-forge-website/`
- **原始素材目录**：`/Users/macbook/Desktop/东莞AI社群/`（**只读参考，严禁修改或删除里面的任何原始文件**）
- **GitHub 公开仓库**：`liubing960728-del/ai-forge-website`（支持团队 PR 协作）
- **技术栈**：纯原生单页应用（`index.html` + JSON 数据文件），零构建工具依赖，双击 `index.html` 或用任意本地静态服务器即可预览与修改。

### 当前目录文件说明
- `index.html`：官网 2.0 主文件（包含四大路由页面、全局弹窗、桌面端 3D 粒子立方体与移动端静态 SVG 切换、生态图谱及 JSON 数据同步逻辑）
- `members.json`：关于我们页「首批发起共创者」图谱数据源（7 位共创者，当前统一归类为 `mentor` 实战导师）
- `data/resources.json`：AI 资源库 31 项独立数据源（免费公开 16 / 社群专属资料 9 / 会员共创蓝图 6）
- `data/activities.json`：活动与实践 6 条独立数据源（3 条筹备中 + 3 条已上线沉淀）
- `data/resources.js`：供本地双击 `file://` 打开使用的离线兜底数据（`window.AI_FORGE_FALLBACK_DATA`）
- `social-channels.json`：页脚 6 渠道官方社媒矩阵配置（公众号、视频号、抖音、小红书、官方微信、GitHub 全部 `active`）
- `assets/avatars/`：7 位共创者网页优化版正方形头像（`c1.jpg`–`c7.jpg`；`c6.jpg` 已更新为 Liam 最新形象照裁剪版）
- `assets/social/`：官方公众号（`wechat-official-qr.jpg`）、视频号（`wechat-channels-qr.jpg`）、抖音（`douyin-qr.jpg`）、小红书（`xiaohongshu-qr.jpg`）二维码
- `assets/wechat-qr.jpg`：官方微信二维码
- `assets/unforged-avatar.jpg`：创始人 `Unforged` 三只吉祥物头像
- `AI共创成员信息/`：7 位发起共创者原始档案、头像及形象照原图（目前公开同步于仓库便于团队协作）
- `README.md` / `CONTRIBUTING.md` / `.gitignore` / `.github/pull_request_template.md` / `HANDOFF_PROGRESS.md`

---

## 二、不可违背的硬性规范（接手 AI 必须严格遵守）

1. **品牌名称规范**：全站文字统一使用 **`AI FORGE | 智造场`**（或 `AI FORGE｜智造场`），**绝对不能出现 `DG` 前缀**（官方三面互锁几何立方体 SVG 图形保持原样不动）。
2. **视觉设计 Token**：
   - 铸铁黑：`#0C0D0C` / `#111211` / `#151716`
   - 锻造橙：`#FF541B`
   - 宣纸白：`#F3F2ED`
   - 纯白：`#FFFFFF`
   - 字体：纯本地系统无衬线字体栈（已移除 Google Fonts 外链，避免大陆网络加载卡顿）
3. **不碰原始素材**：绝不修改、重命名或删除 `/Users/macbook/Desktop/东莞AI社群/` 根目录下的任何原文件（如 `官方社媒渠道矩阵/`、`智造场_品牌设计/` 等）。
4. **内容真实性红线**：
   - **不编造**真实成员姓名、头像照片、用户评价、虚假链接或“已完成”的假案例。
   - **不展示**任何具体价格/收费标准（如具体金额、年费、续费、核账、付费微信群等字样）及未正式敲定的活动日期/地点。
5. **AI 资源库规则**：
   - 保持三层结构（免费公开 / 社群专属资料 / 会员共创蓝图）：公开精华可直接阅读，社群专属资料仅展示大纲/试读要点并引导扫码加入智造场社群后领取。
6. **仓库安全规范**：
   - 严禁在代码或提交记录中写入 GitHub 密码、Personal Access Token (PAT)、个人手机号或内部未脱敏文档。

---

## 三、已完成工作（Done）

- [x] **合并 PR `#1`–`#5` 并升级至官网 2.0 四页产品架构**
  - **首页 `#/`**：桌面端交互 3D 微粒立方体（宽屏非触屏启用，移动端/触屏/减弱动态效果自动切换静态无误触 SVG）+「三类角色 · 对号入座」工作台 +「社群成员核心权益」展示（已移除所有具体价格表述）+ 7 位共创者速览。
  - **AI 资源库 `#/resources`**：31 项结构化沉淀（含新增的 9 篇免费 WaytoAGI 学习导读），支持场景/类型/难度/状态筛选、实时搜索、列表/双列切换及阅读抽屉（代码复制与开源外链）。
  - **活动与实践 `#/events`**：3 项筹备中线下主题活动（无虚构日期地点）+ 3 项已上线动态。
  - **关于我们 `#/about`**：创始人 `Unforged` 宣言卡片与吉祥物头像、东莞实战定位、首批 7 位发起共创者生态图谱（全部归类为 `mentor` 导师；已补回 `ResizeObserver` 响应式防拉伸与中心节点官方立方体 SVG；`Liam` 已替换为最新形象照）。
  - **旧路由兼容**：`#vision` / `#ecosystem` → `#/about`、`#mechanisms` / `#toolbox` → `#/resources`、`#roles` → 首页角色区、`#join` → 加入社群弹窗。
- [x] **上线全平台 6 渠道官方社媒矩阵二维码**
  - 微信公众号（`AI智造场助理`）、微信视频号（`AIFORGE智造场`）、抖音（`57924434372`）、小红书（`63024759986`）、官方微信（`assets/wechat-qr.jpg`）与 GitHub 全部激活并支持竖版二维码清晰预览。
- [x] **基础细节与合规加固**
  - 移除 Google Fonts 外链与页脚「备案号预留位」文字。
  - 统一将全站「个人微信」文案改为「官方微信」。
  - 清理全站所有 `199` / `¥` / `付费微信群` / `人工核账` / `终身有效` / `无续费` / `DG` 前缀等表述。

---

## 四、后续待办（To-Do）

- [ ] **GitHub Pages 开启（按需）**：如需在线公开访问链接，可在仓库 **Settings → Pages → Build and deployment** 中选择 `Deploy from a branch` → `main` / `/ (root)`。
- [ ] **持续补充内容与新成员**：
  - 新增共创者时更新 `members.json` 并把头像放入 `assets/avatars/`（同步 `index.html` 内联兜底数据以保持 `file://` 离线一致）。
  - 新增资源或活动时更新 `data/resources.json` / `data/activities.json` 并同步再生 `data/resources.js`。
- [ ] **真机微信浏览器测试（按需）**：在 iOS / Android 微信内实测长按识别 5 张社媒二维码与剪贴板复制表现。
- [ ] **自动化同步流程（进阶）**：后续可接入飞书表单 / 多维表格 + GitHub Actions 自动更新 `members.json`、`data/resources.json` 与 `data/activities.json`。
