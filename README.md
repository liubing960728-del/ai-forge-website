# AI FORGE｜智造场 · 官方网站（2.0）

扎根东莞的 AI 实战共创社群官网项目——**让真问题，遇见真解法。**

> 打造 AI FORGE 生态圈：让技术的人找到市场，让市场的人找到技术，让学习的人找到方向。

## 官网 2.0 四页产品架构

项目采用纯原生 HTML / CSS / JavaScript 与 JSON 数据驱动构建，零外部构建依赖，直接双击 `index.html` 即可在浏览器本地离线预览。

- [x] **首页 `#/`**：桌面端交互 3D 微粒立方体（移动端与触屏自动切换为静态无误触 SVG）+「三类角色 · 对号入座」交互工作台 +「社群成员核心权益」展示 + 首批 7 位发起共创者速览条
- [x] **AI 资源库 `#/resources`**：31 项三层结构化内容——免费公开 **16** 项（含 WaytoAGI 系列学习导读）、社群专属资料 **9** 项、会员共创蓝图 **6** 项；支持场景/类型/难度/交付状态筛选、实时搜索、列表/双列切换与右侧阅读抽屉（代码一键复制与开源外链）
- [x] **活动与实践 `#/events`**：展示 3 项筹备中线下主题活动与 3 项已上线沉淀动态
- [x] **关于我们 `#/about`**：创始人 `Unforged` 宣言卡片与吉祥物头像 + 东莞本地实战定位 + 首批 7 位发起共创者关系图谱（支持筛选、拖拽、动态缩放与资料卡联动）及名片网格
- [x] **全局弹窗与社媒矩阵**：加入智造场弹窗（官方微信二维码 + 10 秒自我介绍生成器）、企业需求对接双 Tab 弹窗，以及页脚全部 **6 个已激活** 官方社媒渠道（公众号 / 视频号 / 抖音 / 小红书 / 官方微信 / GitHub）

> 完整兼容原版旧哈希路由（`#vision` / `#ecosystem` → `#/about`，`#mechanisms` / `#toolbox` → `#/resources`，`#roles` → 首页角色区，`#join` → 打开加入社群弹窗）。

## 数据与静态资源目录

- `members.json`：生态圈 7 位发起共创者数据（头像存放于 `assets/avatars/`）
- `data/resources.json`：AI 资源库 31 项数据源
- `data/activities.json`：活动与实践 6 条数据源
- `data/resources.js`：供本地双击 `file://` 打开使用的离线兜底数据（由 `resources.json` 与 `activities.json` 同步生成）
- `social-channels.json`：页脚 6 渠道官方社媒矩阵配置（二维码存放于 `assets/social/` 与 `assets/wechat-qr.jpg`）
- `assets/avatars/`：7 位共创者网页优化版正方形头像（`c1.jpg`–`c7.jpg`）
- `assets/social/`：官方公众号、视频号、抖音、小红书二维码图片
- `assets/wechat-qr.jpg`：官方微信二维码
- `assets/unforged-avatar.jpg`：创始人 `Unforged` 吉祥物头像

## 本地预览

直接用浏览器打开项目根目录的 `index.html`，或在项目目录运行：

```bash
python3 -m http.server 8080
```

## 参与协作（提交 Pull Request）

本仓库对所有 GitHub 用户公开，无需额外授权即可 Fork 后提交 Pull Request。详细步骤请查看 [CONTRIBUTING.md](./CONTRIBUTING.md)。
