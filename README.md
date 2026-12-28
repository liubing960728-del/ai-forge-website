# AI FORGE｜智造场 · 官方网站

扎根东莞的 AI 实战共创社群官网项目——**让真问题，遇见真解法。**

> 打造 AI FORGE 生态圈：让技术的人找到市场，让市场的人找到技术，让学习的人找到方向。

## 全站 5 页结构（已完成）

项目采用纯原生 HTML / CSS / JavaScript 构建，零外部构建依赖，直接双击 `index.html` 即可在浏览器本地预览。

- [x] **第 1 页 · 首页**：科技感空间背景 + 官方立方体与「AI FORGE | 智造场」高精度微粒交互开屏
- [x] **第 2 页 · 宗旨与愿景**：右上角悬浮交互立方体 Logo + `01 社群宗旨与愿景`、`02 四大核心信条`、`03 AI FORGE 生态圈`（Obsidian 风格成员头像关系图谱 + 首批 7 位真实发起共创者名录与资料卡）
- [x] **第 3 页 · 三类角色**：企业出题人 / 技术解题人 / 学习学题人交互对号入座工作台
- [x] **第 4 页 · AI FORGE 百宝箱**：智能体广场 + 学习资料库（支持分类检索、仅浏览预览，入群后解锁获取）
- [x] **第 5 页 · 加入社群**：10 秒入群自我介绍生成器 + 官方微信二维码（点击放大）与入群共识

## 动态更新生态圈成员（`members.json`）

第 2 页的「AI FORGE 生态圈」在部署到 GitHub Pages 后会自动读取根目录的 `members.json`：

- 可直接在 GitHub 编辑 `members.json` 增删成员与头像路径（存放于 `assets/avatars/`）。
- 后续也可通过飞书收集表 / 多维表格 + GitHub Actions 自动更新 `members.json`，实现新成员填表审核后自动点亮上星图。

## 本地预览

直接用浏览器打开项目根目录的 `index.html`，或在项目目录运行：

```bash
python3 -m http.server 8080
```

## 参与协作（提交 Pull Request）

本仓库对所有 GitHub 用户公开，无需额外授权即可 Fork 后提交 Pull Request。详细步骤请查看 [CONTRIBUTING.md](./CONTRIBUTING.md)。
