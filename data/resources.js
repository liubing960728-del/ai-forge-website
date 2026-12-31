// 自动同步自 data/resources.json 与 data/activities.json，用于直接双击 index.html（file://）离线兜底；HTTP 模式下页面优先 fetch JSON 文件。
window.AI_FORGE_FALLBACK_DATA = {
  "resources": [
    {
      "id": "kb-01-onboarding-map",
      "title": "00 新手启程与 AI 工具地图",
      "summary": "面向零基础与跨行业伙伴的起步路线图：梳理主流 AI 工具四层适用边界、三类角色定位与第一份 15 分钟轻量化上手练习。",
      "category": "新手入门",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "零基础友好",
        "工具分层",
        "入门必看"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "AI 初学者 / 业务岗位 / 企业管理者",
        "source": "智造场共创沉淀 · 公开入门指南",
        "usage": "本篇全文免费公开阅读，按下方 15 分钟练习立刻跑通第一条可复用工作流。",
        "highlights": [
          "先选真问题，不盲目追新工具：把工作拆成「信息整理 / 文案生成 / 图像视频 / 自动化编排」四层对号入座。",
          "三类角色各自第一步：企业主先写一张脱敏痛点卡，开发者先跑通最小原型，AI 实践者先复现一个单步提效案例。",
          "提供 15 分钟最小上手练习法，帮助零基础伙伴当天完成第一次有效实操。"
        ],
        "sections": [
          {
            "heading": "一、主流 AI 工具四层适用边界",
            "bullets": [
              "通用对话与长文分析：适合资料提炼、会议纪要、方案结构化与多轮追问（如 ChatGPT、Claude、Gemini、DeepSeek）。",
              "代码与自动化助手：适合网页搭建、脚本批处理、数据清洗与工具集成（如 Codex、Claude Code、Antigravity）。",
              "视觉与视频生成：适合商品图换景、风格化海报、分镜短视频与工作流拼装（如 Nano Banana、MiniMax H3、ComfyUI）。",
              "知识库与协同检索：适合团队文档沉淀、规范速查与问答助手（如 Obsidian 与团队本地知识库）。"
            ]
          },
          {
            "heading": "二、15 分钟第一份上手练习",
            "bullets": [
              "挑一件你本周重复做过 2 次以上、且不含敏感隐私的小事（如整理会议要点、润色英文邮件、归纳表格异常项）。",
              "用「目标 + 脱敏样本 + 输出格式 + 人工检查点」写 4 句话发给 AI，拿到第一版结果。",
              "故意挑出 2 处不满意的地方继续追问修正，记下哪句话让结果明显变好——这就是你的第一条可复用工作流。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "实战指南",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "四层工具边界 + 15 分钟上手练习（全文免费可读）",
      "featured": true
    },
    {
      "id": "kb-13-role-15min-drills",
      "title": "4 类角色 15 分钟脱敏试练题（可直接复制练习）",
      "summary": "专为新手、经营者、技术开发者与东莞外贸业务设计的 4 道全虚构脱敏试练题：含会议纪要提炼、经营重复环节拆解、技术单变量对照与外贸缺字段询盘处理。",
      "category": "新手入门",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "15 分钟实操",
        "全虚构样例",
        "直接复制"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "零基础新手 / 企业经营者 / 技术实践者 / 东莞外贸跟单",
        "source": "智造场公开共建练习集（全虚构脱敏样例）",
        "usage": "全部为虚构脱敏样本，可直接复制任意一道题到你常用的 AI 对话工具中，15 分钟内拿到可验收的实操结果。",
        "highlights": [
          "4 道题均采用全虚构业务素材，无任何真实企业或个人隐私，打开即可放心练手。",
          "每道题明确给出「输入样本 + 输出要求 + 防瞎编验收约束」，练完即掌握结构化提问方法。",
          "特别包含贴合东莞本土高频场景的「外贸缺字段询盘补问」实战题。"
        ],
        "sections": [
          {
            "heading": "练习 1（新手入门）· 会议纪要与行动项提炼",
            "code": "【角色试练 · 新手会议纪要】\n请基于以下虚构会议口述记录，输出：1）3 条核心结论；2）行动项清单（任务/拟定负责角色/截止节点）；3）待确认空白项。严禁补造记录里没提到的日期或人名。\n\n[虚构样本]：今天周会聊了两件事：第一，新款收纳盒样品下周三前要确认包装材质，采购同事先找两家纸箱厂打样对比；第二，展厅主图光线偏暗，运营同事周五前挑出 5 张最常用的旧图，准备下周一起测试 AI 换景方案，预算和具体拍摄时间下次再定。"
          },
          {
            "heading": "练习 2（经营者视角）· 拆解高频重复环节",
            "code": "【角色试练 · 经营者重复环节拆解】\n我是一家虚构的小型灯具配件厂负责人，每周最耗时的 3 件事是：人工核对客户发来的杂乱规格表、给老客户写跟进邮件、整理仓库滞销清单。\n请按「是否适合作为 1 周最小 AI 试点」给这 3 件事排序，给出排序理由、需要的脱敏样本清单，以及哪一步必须保留人工复核。"
          },
          {
            "heading": "练习 3（技术实践者）· 单变量对照实验设计",
            "code": "【角色试练 · 技术单变量对照】\n我想测试把一段英文产品参数抽取为标准 JSON 的提示词稳定性。请帮我设计一组最小单变量对照实验：保持模型与输入样本不变，只改变「是否提供 1 条示例输出（Zero-shot vs One-shot）」，并列出 3 项可量化验收指标（如字段完整率、格式合法率、幻觉字段数）。"
          },
          {
            "heading": "练习 4（东莞外贸高频）· 缺字段海外询盘识别与补问",
            "code": "【角色试练 · 东莞外贸缺字段询盘】\n请阅读以下虚构海外客户询盘，先列出「报价前缺失的 4 个关键字段（如材质、尺寸公差、MOQ、交货条款）」，再起草一封礼貌专业、简洁不啰嗦的英文补问回复，并附中文要点对照。严禁擅自承诺交期和单价。\n\n[虚构询盘]：Hi, we saw your aluminum phone stand and want to order some for our Germany store next month. Can you quote your best price ASAP? Thanks, Mark."
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "脱敏试练题",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "4 类角色全虚构试练题 + 可直接复制练习提示词",
      "featured": true
    },
    {
      "id": "kb-14-aiforge-industry-guide",
      "title": "AI FORGE | 智造场 · 企业应用 10 行业导览",
      "summary": "按制造、外贸、电商、财税、零售、内容营销等 10 大企业高频行业梳理的 AI 应用场景导览，帮企业主与业务骨干快速定位可切入的提效环节。",
      "category": "制造业应用",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "10 行业导览",
        "企业场景",
        "选型参考"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "企业负责人 / 业务主管 / 跨行业 AI 实践者",
        "source": "智造场行业应用场景整理 · 公开导览版",
        "usage": "本导览面向全网免费公开，供快速排查行业切入场景；外部工具请按需自测并仅使用虚构/脱敏样本，配套虚构询盘与场景实操练习留给智造场微信群内共创。",
        "highlights": [
          "一口气覆盖制造、外贸、电商、财税、连锁餐饮、教培、人力行政、法务合规、内容营销与研发协同 10 个核心行业。",
          "帮企业跳出“AI 到底能干嘛”的模糊焦虑，直接按岗位动作查找对应的典型应用切入点。",
          "合规使用提示：涉及第三方外部应用请自行评估并按需自测，测试时一律仅使用虚构或脱敏样本，严禁上传真实账单与客户隐私。"
        ],
        "sections": [
          {
            "heading": "一、10 大行业高频 AI 应用切入方向",
            "bullets": [
              "1. 制造与工厂生产：询价规格拆解、BOM 参数核对、工艺卡与质检 SOP 结构化整理。",
              "2. 跨境与传统外贸：多语种询盘缺字段识别、开发信润色、社媒产品卖点本地化改写。",
              "3. 电商与品牌零售：商品图场景替换与保真质检、卖点提炼、评价痛点聚类与客服 FAQ。",
              "4. 财税与经营分析：月度费用异常初筛、多表字段对齐检查、经营周报结构化摘要（关键数字必留人工复核）。",
              "5. 内容与短视频营销：选题拆解、口播脚本框架、图文分镜与多平台适配改写。",
              "6. 实体门店与连锁餐饮：点评情绪复盘、门店巡检清单整理、新品推广文案与社群话术。",
              "7. 教培与知识服务：课程大纲拆解、分层练习题生成、学员作业点评辅助。",
              "8. 人力与行政办公：岗位 JD 梳理、面试结构化提纲、会议纪要与制度问答检索。",
              "9. 法务与合同初审：常见条款缺失提醒、风险点批注对照（不可替代专业律师终审）。",
              "10. 研发与自动化协同：需求文档原型化、脚本批处理、接口排错与工作流编排。"
            ]
          },
          {
            "heading": "二、安全自测与会员延伸说明",
            "bullets": [
              "外部工具按需自测：第三方平台能力与计费规则会随版本调整，请先用小样本验证效果再考虑日常引入。",
              "仅用虚构样本测试：切勿向外部未签约工具输入未脱敏手机号、客户名单、真实报价单或财务明细。",
              "配套练习留给会员：社群成员可在资料包与微信群内获取配套虚构演练与同城业务实操答疑。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "行业应用导览",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "10 大行业应用场景地图（外部工具按需自测）",
      "featured": true
    },
    {
      "id": "kb-02-vibe-coding-direction",
      "title": "Vibe Coding 开工前：先筛方向，再筛工具",
      "summary": "AI 把「写代码做出来」的成本降到近乎为零，但「选错方向」的代价丝毫没降。拆解 4 种最常见做错模式、四步方向体检路径与可直接复制的 AI 拷问提示词。",
      "category": "AI 编程",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "VibeCoding",
        "产品选题",
        "防踩坑"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "独立开发者 / 产品经理 / 技术实践者",
        "source": "智造场实战资料沉淀 · 公开精华节选",
        "usage": "本篇公开核心方向自检方法与可复制提示词；如需完整 18 章（8.9 万字）从想法到首笔收款全流程原稿，可查看「社群专属资料」层对应条目。",
        "highlights": [
          "核心铁律：三周做一个没人要的东西，和三天做一个没人要的东西，结果一样都是零。",
          "自检 4 种做错模式：工具优先、自己优先、技术酷炫优先、功能堆砌优先。",
          "附带「四步方向体检」提示词，直接让 AI 扮演严苛顾问帮你提前排雷。"
        ],
        "sections": [
          {
            "heading": "一、开工前先对号入座：4 种典型做错模式",
            "bullets": [
              "工具优先：把工具名从想法里抹掉，如果需求直接散架，说明只是练手而非真实痛点。",
              "自己优先：自己觉得痛不代表别人也痛——如果列不出 5 个有同样痛点的具体人名，先去聊再写代码。",
              "技术酷炫优先：用户只为「解决麻烦」买单，不会为 Agent/MCP/RAG 这些技术名词买单。",
              "功能堆砌优先：用「再加一个功能就上线」逃避真实反馈；被人说功能不全，远胜过没人用。"
            ]
          },
          {
            "heading": "二、先筛方向四步路径",
            "bullets": [
              "① 锁定具体的人：不写「职场人」，要写清职业、场景和每天卡壳的具体环节。",
              "② 看他现在怎么解决：用户已有的凑合办法（Excel、手工复制、旧工具）才是你的真正对手。",
              "③ 看他凭什么换：用可量化数字或动作说明价值（例如把 3 小时压缩到 10 分钟），禁止堆砌形容词。",
              "④ 算一笔冷酷的账：核算用户学习与付费成本，以及你的 Token 成本与盈亏平衡点。"
            ]
          },
          {
            "heading": "三、可复制提示词：四步方向体检",
            "code": "你是一个挑剔的产品顾问。我有个想法：[一句话描述你的想法]。\n请用「先筛方向」四步逐个拷问我，一步一步来——每步先让我回答，你判定「合格/不合格」并说明理由，含糊就追问到具体为止：\n① 给哪个具体的人用？（不许写「用户」）\n② 他现在怎么解决？花多少时间和钱？\n③ 换到我的方案，他哪件事从 X 变成 Y？（要数字或动作，不许形容词）\n④ 算账：每用户成本 / 定价 / 要多少用户才活得下去？\n四步都过，再告诉我「可以动手了」。"
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "实战指南",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "4 种做错模式 + 四步方向体检提示词（公开精华）",
      "featured": true
    },
    {
      "id": "kb-03-llm-wiki-architecture",
      "title": "自生长 AI 知识库架构：三层结构与四级证据边界",
      "summary": "基于 Karpathy LLM Wiki 理念的实战落地方法：用 Raw Sources / Wiki / Schema 三层解耦原始资料与提炼结论，让个人与团队知识库持续沉淀不腐烂。",
      "category": "新手入门",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "知识库",
        "Obsidian",
        "方法论"
      ],
      "published_at": "2026-12-29",
      "url": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f",
      "detail": {
        "audience": "知识工作者 / 团队负责人 / AI 进阶玩家",
        "source": "智造场公开方法论沉淀 · 知识工程",
        "usage": "本篇免费公开三层知识结构与核心维护法则，可直接套用到 Obsidian 或本地 Markdown 知识库中。",
        "highlights": [
          "逻辑三层隔离：原始事实源绝不静默改写，结构化 Wiki 由 AI 协助维护，Schema 管住唯一命名与录入规则。",
          "三个固定动作：Ingest（收录并更新索引与日志）、Query（按索引查并区分事实与推断）、Lint（查孤立页、失效链接与过期状态）。",
          "建立四级证据边界：区分「本地文件存在」「测试通过」「外部系统回读」「用户验收」，杜绝 AI 虚报进度。"
        ],
        "sections": [
          {
            "heading": "一、三层知识结构设计",
            "bullets": [
              "Raw Sources（原始来源层）：会议纪要、文章、导出表等事实源，保持原貌，避免二次改写污染依据。",
              "Wiki（结构化知识层）：按项目、概念、分析与来源摘要组织，所有结论附带来源与证据日期。",
              "Schema（共同维护规则）：定义文档模板、frontmatter 字段、发布门禁与敏感信息红线，人和 AI 共同遵守。"
            ]
          },
          {
            "heading": "二、两个最关键的维护文件",
            "bullets": [
              "index.md（总索引）：按稳定主题而非时间堆叠，回答「知识在哪里」，每次收录同步更新。",
              "log.md（增长日志）：只追加不回写，按时间记录「知识库发生了什么」，方便回溯与审计。",
              "安全底线：大文件只建路径索引不盲目复制；凭据、Token、个人隐私与未脱敏业务数据绝不进库。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "Karpathy LLM Wiki 原始构想（GitHub Gist）",
            "url": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f"
          }
        ]
      },
      "type": "resource",
      "type_label": "方法论文档",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三层架构 + 四级证据边界（全文免费可读）",
      "featured": false
    },
    {
      "id": "kb-05-minimax-h3-comfyui",
      "title": "MiniMax H3 提示词与 ComfyUI 视频工作流开源清单",
      "summary": "汇总实测筛选的 MiniMax H3 官方提示词仓库及 9 项开源视频模型与 ComfyUI 节点（覆盖提速、面部细节、分段连续性、场景一致性与视频超分）。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "视频生成",
        "ComfyUI",
        "开源清单"
      ],
      "published_at": "2026-12-29",
      "url": "https://github.com/MiniMax-AI/MiniMax-H3",
      "detail": {
        "audience": "AI 视频创作者 / 电商内容团队 / 视觉设计师",
        "source": "智造场视觉共创沉淀 · 合规开源清单",
        "usage": "全部为合规开源仓库与社区节点方向，可直接访问下方开源链接按需选型；配套实测参数交流可在社群群内讨论。",
        "highlights": [
          "一条清单覆盖 AI 视频生产的 5 个硬核痛点：生成慢、人物变脸、分段跳戏、远景糊脸、分辨率不足。",
          "全部为合规开源仓库与社区节点，按场景直接选型组装，避免重复踩坑。"
        ],
        "sections": [
          {
            "heading": "一、9 项精选视频 LoRA 与 ComfyUI 工作流方向",
            "bullets": [
              "生成加速：MiniMax-H3-Turbo-Lora（提速 LoRA）、ComfyUI-piFlow（pi-H3 加速节点）、Pika-H3-Flex（加速与画质增强）。",
              "人物与面部保真：MiniMax-H3-Realism-People-LoRA（面部细节）、MiniMax-H3-Character-Swap-LoRA（换人物）、ComfyUI-H3-FaceRefine（远景糊脸修复）。",
              "长镜连续与一致性：ComfyUI-H3-Motion-Context（分段连续性）、ComfyUI-H3-Continuity-Studio（场景一致性）。",
              "画质增强：ComfyUI-ReCaVSR（视频超分节点）。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "MiniMax H3 官方提示词仓库（GitHub）",
            "url": "https://github.com/MiniMax-AI/MiniMax-H3"
          },
          {
            "label": "MiniMax-H3-Turbo-Lora（HuggingFace）",
            "url": "https://huggingface.co/larryvrh/MiniMax-H3-Turbo-Lora"
          }
        ]
      },
      "type": "resource",
      "type_label": "开源清单",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "9 项视频模型/节点选型方向 + 开源仓库入口",
      "featured": false
    },
    {
      "id": "kb-09-workflow-packaging-audit",
      "title": "从重复人工到可复用 Skill：AI 工作流封包审计指南",
      "summary": "很多人学完 Agent 后一口气建了几十个空壳机器人却从不复用。这套审计清单帮你判断哪些高频动作值得封装成 Skill / 子 Agent / 自动化，哪些应该果断跳过。",
      "category": "智能体",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "Agent",
        "Skill 封装",
        "工程治理"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "AI 工作流搭建者 / 技术负责人 / 效率极客",
        "source": "智造场公开方法论沉淀 · Agent 工程",
        "usage": "免费公开完整 7 条准入门槛与 4 种形态选型矩阵，可直接用于每月一次的个人与团队工作流复盘审计。",
        "highlights": [
          "反过度封装原则：只创建「高置信、缺失、窄范围、可验证」的封装，拒绝大而全的摆设系统。",
          "给出 7 条硬准入条件 + 4 种封装决策矩阵（Skill / Subagent / Automation / 跳过）。",
          "每 30 天回看一次历史重复任务，持续沉淀真正省时的个人与团队资产。"
        ],
        "sections": [
          {
            "heading": "一、7 条准入门槛（同时满足才值得封装）",
            "bullets": [
              "近 30 天内至少重复发生 2 次，或明显会周期复发且人工耗时高。",
              "输入材料稳定、执行步骤可重复、交付输出格式清楚、有明确的停止条件。",
              "封装后能显著提升速度、质量或一致性，且现有工具/技能尚未覆盖。"
            ]
          },
          {
            "heading": "二、四种常见形态怎么选",
            "bullets": [
              "Skill（操作手册）：步骤明确、人机协同高频复用的标准化作业流程（如素材归档质检、发布前核查）。",
              "Custom Subagent（专家子代理）：边界清晰、需要独立上下文审阅或并行调研的专项任务（如代码审计、数据复核）。",
              "Automation（定时任务）：周期固定、数据源稳定、只负责提醒与汇总的轻量监控（不替代人工拍板）。",
              "Skip（跳过）：一次性探索、证据不足、流程仍在剧烈变化或涉及高风险敏感操作的任务。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "方法论文档",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "7 条准入门槛 + 4 种封装形态选型矩阵",
      "featured": false
    },
    {
      "id": "kb-15-vibe-coding-18ch-full",
      "title": "Vibe Coding 18 章实战原稿（8.9 万字全文）",
      "summary": "从「一个想法」到「第一笔商业变现」的全流程超长实战手册：系统覆盖 01–04 选题验证、05–10 AI 开发与安全审查、11–14 部署运维、15–18 定价与首笔收款。",
      "category": "AI 编程",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "8.9 万字全文",
        "18 章原稿",
        "商业变现"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "独立开发者 / 产品经理 / 计划做 AI 小产品的实干派",
        "source": "智造场 社群精选脱敏实战资料包",
        "usage": "此处展示完整 18 章结构大纲与试读要点；8.9 万字脱敏全文原稿包含在入群即可领取的「精选脱敏实战资料包」中。",
        "highlights": [
          "真实体量：约 8.9 万字、2,200+ 行完整中文 Markdown 原稿，覆盖从选题避坑到首笔收款全链路。",
          "不仅讲怎么让 AI 写代码，更重点拆解竞品差评挖掘、事前验尸、安全审查、定价模型与首单转化。",
          "可先配合免费公开篇《Vibe Coding 开工前：先筛方向，再筛工具》完成方向自检，再对照全文落地。"
        ],
        "sections": [
          {
            "heading": "一、18 章完整内容地图（资料包内含全部正文）",
            "bullets": [
              "第 01–04 章（选题与方向验证）：4 种做错模式、竞品差评挖掘提示词、事前验尸与最小需求表达公式。",
              "第 05–10 章（开发、代码审查与安全边界）：上下文工程、防过度设计护栏、鉴权与接口安全检查清单。",
              "第 11–14 章（上线、监控与运维）：低成本部署选型、异常追踪、成本核算与早期用户反馈闭环。",
              "第 15–18 章（定价与首笔商业收款）：冷启动获客路径、付费门槛设计与首单交付复盘。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "深度实战全稿",
      "difficulty": "进阶实操",
      "delivery_status": "ready",
      "delivery_status_label": "社群资料包已就绪",
      "volume": "8.9 万字 · 18 章完整实战原稿（含 Markdown 全文）",
      "featured": true
    },
    {
      "id": "kb-04-copybook-48-tips",
      "title": "Copybook 48 条 AI 实操全集（3.3 万字可复制原稿）",
      "summary": "按代码工程、设计影音、审查验收、长任务、推广、成本与写作 7 大类整理的 48 条高频中文 Prompt 与项目规则库，全量 3.3 万字开箱即复制。",
      "category": "AI 编程",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "3.3 万字原稿",
        "48 条实操技巧",
        "AGENTS.md"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "AI 编程开发者 / 技术团队 / 高频提效玩家",
        "source": "智造场 社群精选脱敏实战资料包",
        "usage": "下方提供 3 条最通用的工程规则试读；完整 3.3 万字 48 条分类可复制原稿已就绪，入群后即可领取。",
        "highlights": [
          "真实体量：约 3.3 万字、890+ 行分类中文实操原稿，覆盖 01–48 条高频工程与办公场景。",
          "直击 AI 写码四大顽疾：规则文档超长不照做、爱为假设边界乱加代码、修 Bug 死循环、项目越改越缠。"
        ],
        "sections": [
          {
            "heading": "一、精选试读：3 条即贴即用的工程规则",
            "code": "1. 写码四原则：\n- 先想再写：拿不准就问，别默默挑一种理解就往下干\n- 简单优先：代码能少就少，拒绝过度设计\n- 改动要准：只动必须动的地方，别顺手改旁边代码\n- 目标驱动：动手前先把模糊需求变成可验证目标\n\n2. 修 Bug 两次熔断规则：\n- 同一个 Bug 修两次还在就停下，汇报尝试过程与需决策点\n- 发现一处模式问题，先全局搜同类写法一次改完\n\n3. 加边界代码先问规则：\n- 为低概率假设边界加代码前，先用白话说明问题、概率与复杂度增量，等确认再写。"
          },
          {
            "heading": "二、48 条原稿 7 大分类目录（会员资料包完整交付）",
            "bullets": [
              "01–12 代码工程与规则治理：AGENTS.md 瘦身、仓库交互地图生成、面条代码清理接线图。",
              "13–22 设计与影音工作流：视觉一致性约束、多比例裁切检查与脚本拆解。",
              "23–37 审查验收与长任务管理：PR 意见自动沉淀规则、长任务分阶段断点接续。",
              "38–48 推广、成本审计与写作：CI 耗时审计、Token 省流习惯与结构化写作框架。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "提示词全集",
      "difficulty": "进阶实操",
      "delivery_status": "ready",
      "delivery_status_label": "社群资料包已就绪",
      "volume": "3.3 万字 · 48 条分类可复制中文原稿",
      "featured": true
    },
    {
      "id": "kb-07-google-ultra-guide",
      "title": "Google AI Ultra 回本与防封避坑（1.5 万字全文）",
      "summary": "系统拆解多模型订阅权益核算、云赠金申领、账号合规核验、防封红线、锁死超额扣点与双模型省流接力配置。",
      "category": "AI 编程",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "1.5 万字全文",
        "Antigravity",
        "省流避坑"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "重度 AI 开发者 / 多工具订阅用户 / 技术团队",
        "source": "智造场 社群精选脱敏实战资料包",
        "usage": "此处展示五步核心大纲；1.5 万字完整教程原稿包含在入群即可领取的精选资料包中。注：订阅权益与平台风控规则会动态调整，具体请以官方最新政策为准。",
        "highlights": [
          "真实体量：约 1.5 万字深度实测原稿，含 5x/20x 权益对照拆解、自检步骤与省流配置说明。",
          "守住合规与省流底线：坚持官方 CLI / MCP 接入路径，关闭自动超额扣点避免意外扣费。",
          "时效提示：文中涉及平台订阅权益与风控实操判断，实际使用时请以官方最新政策为准。"
        ],
        "sections": [
          {
            "heading": "一、五步配置大纲（1.5 万字全文收录于会员资料包）",
            "bullets": [
              "步骤 1：核对账号合规归属与个人账号资格，合理评估家庭组与订阅性价比。",
              "步骤 2：严守官方接入规范，排查代理分流与本地网络证书异常。",
              "步骤 3：合理分配规划与执行双模型档位，关闭自动超额扣点并关注配额水位。",
              "步骤 4：按需绑定计费账户核领开发者云赠金，做好备用切换方案。",
              "步骤 5：通过官方 CLI / MCP 工具链打通文档、代码与研究协同。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "深度避坑教程",
      "difficulty": "进阶实操",
      "delivery_status": "ready",
      "delivery_status_label": "社群资料包已就绪",
      "volume": "1.5 万字完整图文教程（附官方政策时效提示）",
      "featured": false
    },
    {
      "id": "kb-08-gpt63-codex-config",
      "title": "GPT-6.3 防降智与 Codex 四步配置（7,400 字全文）",
      "summary": "解决编程模型用几天突然变钝、漏条件或过度设计的实战排障清单：快速区分网络环境、算力波动与上下文污染，附可直接复用的工程配置与护栏模板。",
      "category": "AI 编程",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "7,400 字全文",
        "Codex 配置",
        "排障清单"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "程序员 / 全栈独立开发者 / Vibe Coding 玩家",
        "source": "智造场 社群精选脱敏实战资料包",
        "usage": "此处展示四步核心思路；7,400 字完整排障全文及 config.toml、AGENTS.md 配置模板包含在 社群精选资料包中。注：模型波动归因属于实践经验总结，建议结合单变量实测验证。",
        "highlights": [
          "真实体量：约 7,400 字工程排障与配置原稿，附完整对照表与可直接复制的配置文件模板。",
          "建立三档思考预算策略：轻量问答用快档，常规开发锁平衡档，复杂排障按需切高档。",
          "写入工程护栏条款：反过度设计、按独立模块勤开新会话、未跑验证不报完成。"
        ],
        "sections": [
          {
            "heading": "一、四步排查与工程配置大纲",
            "bullets": [
              "第一步（快速自检）：先排查网络环境稳定性与算力高峰期波动，避免盲目乱改提示词。",
              "第二步（环境底线）：坚持独立合规账号与稳定连接环境，远离多人混用号池。",
              "第三步（额度管理）：配置默认推理档位，避免无意义长驻任务消耗配额。",
              "第四步（工程护栏）：精简过长旧规则、明确边界约束并养成小步测试习惯。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "工程排障教程",
      "difficulty": "进阶实操",
      "delivery_status": "ready",
      "delivery_status_label": "社群资料包已就绪",
      "volume": "7,400 字排障全文 + config.toml / AGENTS.md 模板",
      "featured": false
    },
    {
      "id": "kb-06-short-drama-pack",
      "title": "短剧与 AI 漫剧全套附件包（流程图 + 63 份技能包）",
      "summary": "面向短视频与 AI 漫剧创作者的成套作业流资产：含开源短剧 Skill 仓库入口、全链路高清流程图原图、21 题材 63 份 MIT 文本技能包 ZIP 及 21 条试写练习表。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "63 份技能包",
        "高清流程图",
        "21 题材练习"
      ],
      "published_at": "2026-12-29",
      "url": "https://github.com/eternityspring/shuohao-skills",
      "detail": {
        "audience": "短剧/漫剧创作者 / 自媒体团队 / 内容增长负责人",
        "source": "智造场 社群精选脱敏实战资料包",
        "usage": "公开提供开源 Skill 仓库链接；高清流程图原图、21 题材 63 份技能包 ZIP 与 21 条试写练习表已就绪，入群后即可领取。",
        "highlights": [
          "真实附件清单：短剧创作全链路高清流程图 PNG + 21 题材 × 3 文本（共 63 份 MIT 许可文本）压缩技能包 + 21 条试写练习表。",
          "打通「选题大纲 → 角色设定 → 分镜脚本 → 画面提示词 → 一致性校对」标准化链路。"
        ],
        "sections": [
          {
            "heading": "一、附件包完整组成",
            "bullets": [
              "开源 Skill 仓库（shuohao-skills）：公开可查的短剧剧本拆解、节奏控制与分镜提示词开源集合。",
              "高清作业流程图原图（会员资料包）：拆解从故事线到分镜出图的人机协作检查点。",
              "21 题材 63 份漫剧技能包 ZIP（会员资料包）：按题材整理的标准化提示词与角色设定文本，附 21 条试写练习表。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "短剧创作系列 Skill 开源仓库（GitHub）",
            "url": "https://github.com/eternityspring/shuohao-skills"
          }
        ]
      },
      "type": "resource",
      "type_label": "成套附件资源包",
      "difficulty": "进阶实操",
      "delivery_status": "ready",
      "delivery_status_label": "社群资料包已就绪",
      "volume": "流程图原图 + 21 题材 63 份技能包 ZIP + 21 条试写练习表",
      "featured": false
    },
    {
      "id": "kb-16-member-onboarding-guide",
      "title": "智造场新人上手指南与学习地图",
      "summary": "基于脱敏学习地图与核心实战原稿导读整理的新人启程手册：帮你进群当天按自身角色与行业快速找到前 3 篇最该看的资料，少走弯路直接上手。",
      "category": "新手入门",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "新人必看",
        "学习地图",
        "当天交付"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "新加入智造场的社群成员 / 零基础到进阶实践者",
        "source": "智造场 社群成员入群即可领取的核心资料之一",
        "usage": "作为 入群后即可领取三件套之一，随「精选脱敏实战资料包 + 进群交流答疑」加入智造场微信群后即可领取。",
        "highlights": [
          "按「零基础办公 / 电商视觉 / 跨境外贸 / 制造工厂 / AI 编程 / 视频内容」等起点直接导航，拒绝盲目囤资料。",
          "附 4 份长文原稿（共 14.6 万字）的精华导读索引，10 分钟先看清全局再按需深读。",
          "内置「进群第一周建议动作清单」，帮助新人快速提出第一个高质量真问题并在群里拿到针对性答疑。"
        ],
        "sections": [
          {
            "heading": "一、指南核心模块大纲",
            "bullets": [
              "模块 1：进群当天 30 分钟路线图（领资料 → 选一个本周重复小事 → 跑出第一版结果发群交流）。",
              "模块 2：按角色匹配的资料阅读顺序（企业主 / 开发者 / 职场办公 / 内容创作者）。",
              "模块 3：高效提问模板（如何贴出脱敏上下文、预期格式与报错信息，快速获得有效解答）。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "新人上手指南",
      "difficulty": "零基础",
      "delivery_status": "ready",
      "delivery_status_label": "社群资料包已就绪",
      "volume": "8 类起点学习地图 + 置顶资料展开导读",
      "featured": false
    },
    {
      "id": "kb-10-ecommerce-visual-qa",
      "title": "跨境电商 AI 视觉与商品图保真实操白盒卡",
      "summary": "脱敏提炼自真实跨境独立站运营一线：打通「素材分层归档 → AI 出图 → 10 项保真质检 → 人与 AI 双可读商品页」，直面服装与实物电商出图翻车刚需。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "AI 视觉",
        "保真质检",
        "会员共创补充中"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "跨境独立站卖家 / 电商运营 / 品牌视觉负责人",
        "source": "智造场行业白盒卡（已脱敏 · 持续共创补充）",
        "usage": "此处完整展示 10 项商品图保真质检清单与 8 字段商品页结构试读；配套批量 SKU 出图 SOP 与返修模板目前处于「会员共创补充中」，诚邀电商与视觉伙伴在群内结合实际品类共同完善。",
        "highlights": [
          "核心痛点：AI 换背景/换模特容易把版型、面料纹理、花色和 Logo 悄悄改变形，直接上架会带来高退货率。",
          "精选试读直接给出 10 条商品图保真质检硬清单 + 8 字段「人+AI 双可读」商品页结构，立刻可套用。",
          "诚实标注：扩展版批量 SKU 提示词库与返修对照表正在会员共创补充中。"
        ],
        "sections": [
          {
            "heading": "一、精选试读：AI 商品图 10 项保真质检清单",
            "bullets": [
              "1. 服装/产品主色是否与实物原图一致，无明显色偏；2. 印花、纹理与 Logo 是否被扭曲或篡改。",
              "3. 版型剪裁、领口与衣长比例是否保持原样；4. 产品主体是否完整清晰、无遮挡核心卖点。",
              "5. 模特姿势与手部细节是否自然无畸变；6. 面部光线与皮肤质感是否真实、无塑料 AI 感。",
              "7. 面料垂感与褶皱是否符合真实材质逻辑；8. 背景光线与色温是否与品牌视觉调性一致。",
              "9. 画面裁切是否适配独立站首屏与社媒多比例安全区；10. 是否已区分「已通过 / 返修中 / 原图」目录。"
            ]
          },
          {
            "heading": "二、商品页「人 + AI 搜索」双可读 8 项结构",
            "bullets": [
              "面向人：简短具体标题、一句话定位、3 个核心卖点、具体穿着/使用场景、面料触感、搭配建议、购买理由。",
              "面向 AI 推荐抓取：规范写入品类、颜色、版型、面料、季节、场景、风格关键词与养护方式。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "行业白盒案例卡",
      "difficulty": "进阶实操",
      "delivery_status": "supplementing",
      "delivery_status_label": "会员共创补充中",
      "volume": "10 项保真质检清单已公开试读 · 完整模板共创补充中",
      "featured": false
    },
    {
      "id": "kb-11-finance-tax-training",
      "title": "财税 AI 培训复盘与 45 分钟实操提速白盒卡",
      "summary": "来自真实企业财税 AI 培训的证据化复盘：拆解为什么学员现场总超时卡壳，给出「任务—资料—交付—验收」最小任务卡与 45 分钟可交付 1 个合格 Skill 的实操节奏。",
      "category": "AI 办公",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "财税 AI",
        "企业内训",
        "会员共创补充中"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "财务与财税主管 / 企业 AI 内训师 / 业务团队管理者",
        "source": "智造场行业白盒卡（已脱敏 · 持续共创补充）",
        "usage": "此处公开最小可验收任务卡模板与 45 分钟现场提速节奏；配套分阶段讲师动作表与验收打分表目前处于「会员共创补充中」，欢迎财税与内训伙伴在群内继续共创完善。",
        "highlights": [
          "根因拆解：学员不是不会写提示词，而是被要求一次连跳 5 步，前步未过导致全员返工。",
          "精选试读给出最小可验收任务卡模板：把「验收与防补造」提前到第一次运行。",
          "诚实标注：扩展版讲师动作表与复盘记录表正在会员共创补充中。"
        ],
        "sections": [
          {
            "heading": "一、精选试读：最小可验收任务卡模板",
            "code": "请基于【资料范围（注明时间与允许字段）】，完成【一个主动作：提取/核对/比较/归纳】。\n输出【固定格式、数量与篇幅】。\n如果资料不足，只列出缺口，严禁自行补造数据。\n请将所有【金额、期间、计算结果与核心结论】显式标记为「待人工复核」。"
          },
          {
            "heading": "二、45 分钟现场提速核心节奏（大纲）",
            "bullets": [
              "终点展示（3 分钟）→ 统一脱敏案例全员首跑（7 分钟）→ 集体验收打勾（5 分钟）。",
              "小幅替换 1–2 个变量个性化（10 分钟）→ 两人互检（5 分钟）→ 换第二组数据复测（7 分钟）。",
              "通过复测后命名保存为 Skill（5 分钟）→ 提交截图与耗时收口（3 分钟）；严禁使用真实未脱敏账单。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "行业白盒案例卡",
      "difficulty": "企业落地",
      "delivery_status": "supplementing",
      "delivery_status_label": "会员共创补充中",
      "volume": "最小任务卡模板已试读 · 完整实操表共创补充中",
      "featured": false
    },
    {
      "id": "kb-12-enterprise-diagnosis-case",
      "title": "东莞产业 AI 诊断与白盒案例卡共建模板",
      "summary": "把企业模糊的「我想上 AI」拆成可落地、可验收的首单小试点：结合能力诊断思路与智造场官方 5 段式脱敏白盒记录规范，沉淀可复制的产业真解法。",
      "category": "制造业应用",
      "section": "resources",
      "access_level": "member",
      "tags": [
        "企业诊断",
        "首单试点",
        "会员共创补充中"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "制造/外贸企业主 / AI 交付顾问 / 社群共建贡献者",
        "source": "智造场行业白盒规范（持续共创补充）",
        "usage": "此处公开 5 段式白盒结构与企业首单试点 4 问；配套结构化访谈表与东莞产业脱敏案例合集正处于「会员共创补充中」，随本地企业共创案例逐步扩充。",
        "highlights": [
          "公开智造场标准 5 段式白盒案例提交结构，支持任何岗位把踩坑复盘沉淀为可复用资产。",
          "明确硬性脱敏规范：严禁包含真实客户身份、手机号、报价单、真实账单与密钥。",
          "诚实标注：扩展版企业访谈表与行业案例合集正在会员共创补充中。"
        ],
        "sections": [
          {
            "heading": "一、精选试读：智造场单页白盒案例卡 5 段结构",
            "bullets": [
              "1. 解决什么问题：具体哪个岗位、什么高频场景、原来反复卡在哪里？",
              "2. 具体怎么做：脱敏输入材料 → 工具组合与关键步骤 → 预期输出样例。",
              "3. 踩过哪些坑：列出失败表现、人工必查节点，以及什么情况下必须退回人工重做。",
              "4. 原始资源在哪：已检查访问权限的参考模板、提示词或开源脚本入口。",
              "5. 复用与公开边界：明确标注可改编、脱敏后再确认或仅社群内部参考。"
            ]
          },
          {
            "heading": "二、企业首单 AI 试点判断 4 问",
            "bullets": [
              "业务岗位与当前耗时基线是否明确？",
              "试点边界是否足够小（1–2 周内能用真实脱敏数据跑出对比结果）？",
              "验收指标是否可量化（准确率、返工率、单次处理时间）？",
              "是否提前写明停止条件，避免无底洞投入？"
            ]
          }
        ],
        "external_links": []
      },
      "type": "resource",
      "type_label": "行业白盒案例卡",
      "difficulty": "企业落地",
      "delivery_status": "supplementing",
      "delivery_status_label": "会员共创补充中",
      "volume": "5 段白盒结构与试点 4 问已试读 · 访谈表共创补充中",
      "featured": false
    },
    {
      "id": "ag-quote",
      "title": "工厂报价与询价拆解助手（思路蓝图）",
      "summary": "针对制造企业高频询价与报价核算需求设计的智能体思路框架：拆解规格参数、核对成本项并生成结构化报价草稿，减少重复手工核对耗时。",
      "category": "制造业应用",
      "section": "resources",
      "access_level": "member_blueprint",
      "tags": [
        "制造业",
        "报价核算",
        "共创蓝图"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "制造企业主 / 业务跟单 / 报价工程师",
        "source": "智造场会员共创智能体蓝图",
        "usage": "当前为群内共创打磨中的场景思路框架（非现成一键可用成品）；欢迎制造企业主或开发者带着脱敏询价样表在群内一起打磨实测版。",
        "highlights": [
          "聚焦东莞五金、塑胶、家具、电子等制造厂高频询价场景，减少参数漏看与人工反复对照。",
          "思路设计默认要求所有关键金额显式标注「待人工复核」，守住业务准确性底线。"
        ],
        "sections": [
          {
            "heading": "蓝图思路框架",
            "bullets": [
              "输入：脱敏规格书 / 询价邮件 / 材质与尺寸清单。",
              "处理：抽取关键参数、识别缺失项、匹配常见工艺核算提醒。",
              "输出：结构化报价初稿表 + 需与客户二次确认的问题清单。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "agent",
      "type_label": "智能体蓝图",
      "difficulty": "企业落地",
      "delivery_status": "co_creating",
      "delivery_status_label": "群内共创打磨中",
      "volume": "场景蓝图框架（非一键成品 · 欢迎带脱敏样表共创）",
      "featured": false
    },
    {
      "id": "ag-trade",
      "title": "多语种外贸询盘回复助手（思路蓝图）",
      "summary": "结合产品卖点与常见客户疑问设计的多语种询盘跟进思路框架，帮助外贸团队快速识别缺字段并起草专业商务回复草稿。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "member_blueprint",
      "tags": [
        "跨境外贸",
        "多语种",
        "共创蓝图"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "外贸业务员 / 工厂外贸负责人",
        "source": "智造场会员共创智能体蓝图",
        "usage": "当前为群内共创打磨中的思路框架（非现成一键成品）；想先体验效果的伙伴可直接练习「免费公开」层的《4 类角色 15 分钟脱敏试练题》第 4 题。",
        "highlights": [
          "兼顾商务礼仪、交期 MOQ 补问话术与下一步引导动作，避免生硬机翻感。",
          "支持未来结合企业自有脱敏 FAQ 知识块生成一致口径的客户回复草稿。"
        ],
        "sections": [
          {
            "heading": "蓝图思路框架",
            "bullets": [
              "输入：海外客户脱敏询盘原文 + 己方产品核心参数与优势。",
              "输出：缺失字段核对表 + 目标语种专业回复草稿 + 中文要点回译对照。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "agent",
      "type_label": "智能体蓝图",
      "difficulty": "零基础",
      "delivery_status": "co_creating",
      "delivery_status_label": "群内共创打磨中",
      "volume": "场景蓝图框架（可先用免费公开题 4 练手）",
      "featured": false
    },
    {
      "id": "ag-visual",
      "title": "电商商品图提示词与分镜助手（思路蓝图）",
      "summary": "围绕家具、服装与消费品商品图保真与场景替换需求设计的提示词与分镜编排框架，降低反复抽卡成本。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "member_blueprint",
      "tags": [
        "电商零售",
        "商品保真",
        "共创蓝图"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "电商运营 / 视觉设计师",
        "source": "智造场会员共创智能体蓝图",
        "usage": "当前为群内共创打磨中的思路框架（非一键可用成品），建议与《跨境电商 AI 视觉与商品图保真实操白盒卡》配套在群内共创调优。",
        "highlights": [
          "将材质、光照、景深与比例约束结构化输出，减少盲目试错。",
          "强绑定 10 项保真质检回查环节，防止主品材质与版型畸变。"
        ],
        "sections": [
          {
            "heading": "蓝图思路框架",
            "bullets": [
              "输入：产品品类、核心材质、目标消费人群与投放渠道比例。",
              "输出：主图/场景图/细节图三套结构化提示词与负面约束建议。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "agent",
      "type_label": "智能体蓝图",
      "difficulty": "进阶实操",
      "delivery_status": "co_creating",
      "delivery_status_label": "群内共创打磨中",
      "volume": "场景蓝图框架（配合电商 10 项保真质检清单使用）",
      "featured": false
    },
    {
      "id": "ag-sop",
      "title": "企业 AI 痛点诊断与拆解顾问（思路蓝图）",
      "summary": "帮企业把模糊的「想用 AI」拆解成清晰业务环节、脱敏样本清单与可验收小试点步骤的对话诊断蓝图。",
      "category": "制造业应用",
      "section": "resources",
      "access_level": "member_blueprint",
      "tags": [
        "真题拆解",
        "验收标准",
        "共创蓝图"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "企业负责人 / 业务主管 / 内部推进人",
        "source": "智造场会员共创智能体蓝图",
        "usage": "当前为群内共创打磨中的思路框架（非一键成品）；有真实企业需求的负责人也可直接点击顶部「企业需求对接」联系人工梳理。",
        "highlights": [
          "帮助管理层在盲目采购前先识别最容易见效的高频重复环节。",
          "自动引导整理「脱敏样本清单 + 量化验收指标 + 人工复核节点」。"
        ],
        "sections": [
          {
            "heading": "蓝图思路框架",
            "bullets": [
              "输入：岗位职责、每周高频耗时事项与现有工具现状。",
              "输出：Top 3 优先试点建议与可直接用于沟通的脱敏需求单。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "agent",
      "type_label": "智能体蓝图",
      "difficulty": "企业落地",
      "delivery_status": "co_creating",
      "delivery_status_label": "群内共创打磨中",
      "volume": "场景蓝图框架（企业主可直接发起需求对接）",
      "featured": false
    },
    {
      "id": "ag-media",
      "title": "实战案例与短视频脚本助手（思路蓝图）",
      "summary": "将真实的业务拆解与工具实操过程快速整理为适合公众号、视频号、小红书传播的口播脚本与图文框架的思路蓝图。",
      "category": "AI 办公",
      "section": "resources",
      "access_level": "member_blueprint",
      "tags": [
        "短视频",
        "图文整理",
        "共创蓝图"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "主理人 / 运营伙伴 / 职场内容创作者",
        "source": "智造场会员共创智能体蓝图",
        "usage": "当前为群内共创打磨中的思路框架（非现成一键成品），欢迎内容创作者在群内共同迭代不同平台的节奏模板。",
        "highlights": [
          "强调保留真实操作细节与踩坑复盘，避免套话空话与过度营销感。",
          "一份实操记录可同步拆出短视频口播、图文笔记与案例摘要三种结构草稿。"
        ],
        "sections": [
          {
            "heading": "蓝图思路框架",
            "bullets": [
              "输入：原始工作记录 / 复盘要点 / 踩坑细节。",
              "输出：开头钩子 + 核心步骤拆解 + 行动引导的多平台草稿框架。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "agent",
      "type_label": "智能体蓝图",
      "difficulty": "零基础",
      "delivery_status": "co_creating",
      "delivery_status_label": "群内共创打磨中",
      "volume": "场景蓝图框架（欢迎内容运营伙伴群内共创）",
      "featured": false
    },
    {
      "id": "ag-dev",
      "title": "自动化工作流搭建辅助助手（思路蓝图）",
      "summary": "辅助规划 Coze / Dify / n8n 节点编排、接口字段映射与常见报错排查的开发者共创蓝图，加速从想法到可运行原型。",
      "category": "智能体",
      "section": "resources",
      "access_level": "member_blueprint",
      "tags": [
        "工作流",
        "n8n / Dify",
        "共创蓝图"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "audience": "开发者 / 进阶学员 / 自动化实践者",
        "source": "智造场会员共创智能体蓝图",
        "usage": "当前为群内共创打磨中的思路框架（非一键成品），欢迎开发者在群内分享实测节点方案与排错经验。",
        "highlights": [
          "在真正拖节点写代码前先校验数据结构、触发条件与失败回退路径。",
          "适合开发者在周末共创或企业小试点中快速梳理最小可用原型架构。"
        ],
        "sections": [
          {
            "heading": "蓝图思路框架",
            "bullets": [
              "输入：触发来源、目标输出系统与关键判断逻辑。",
              "输出：分节点架构蓝图 + 关键字段映射表 + 边界异常处理建议。"
            ]
          }
        ],
        "external_links": []
      },
      "type": "agent",
      "type_label": "智能体蓝图",
      "difficulty": "进阶实操",
      "delivery_status": "co_creating",
      "delivery_status_label": "群内共创打磨中",
      "volume": "场景蓝图框架（开发者周末共创主题）",
      "featured": false
    },
    {
      "id": "way-ai-foreign-trade-workbench",
      "title": "Floatboat 外贸工作台：把询盘变成跟进卡",
      "summary": "给同一买家的多次来信排出跟进顺序。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "外贸业务员",
        "Floatboat 外贸工作台"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/ai-agents/ai-foreign-trade-workbench",
      "detail": {
        "audience": "外贸业务员",
        "source": "WaytoAGI 通往 AGI 之路 · Daisy（Alex AI 外贸笔记）",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "给同一买家的多次来信排出跟进顺序。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "客户甲先询问 300 件蓝色样品，随后改为 200 件。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "建立询盘编号与版本字段",
              "按时间抽取数量和交付地",
              "只为最新版本起草确认邮件"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "卡片保留两次变更，草稿询问缺失的交付地，不自动发送。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "模型调用和邮箱接入可能收费，先用虚拟邮件测试，避免误发。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/ai-agents/ai-foreign-trade-workbench"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-alibaba-accio-agent-chinese",
      "title": "Accio 采购练习：让三份报价可以比较",
      "summary": "识别低单价背后的起订量和打样费。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "采购专员",
        "Accio 采购练习"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/ai-agents/alibaba-accio-agent-chinese",
      "detail": {
        "audience": "采购专员",
        "source": "WaytoAGI 通往 AGI 之路 · AI沃茨（卡尔与阿汤）",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "识别低单价背后的起订量和打样费。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "拟采购 500 个帆布袋，甲厂起订 800 个，乙厂未报运费。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "写明材质和数量",
              "要求逐列列出起订量、打样费及运费",
              "将缺项改写成追问"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "甲厂标为数量不符，乙厂待补报价，暂不判定最低价。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "检索额度依账号而定，供应能力和价格需向厂商复核。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/ai-agents/alibaba-accio-agent-chinese"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-ai-product-image-agent-for-ecommerce",
      "title": "商品图智能体：换背景后怎样验货",
      "summary": "检查场景图有没有悄悄改动产品结构。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "电商美工",
        "商品图智能体"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/ai-agents/ai-product-image-agent-for-ecommerce",
      "detail": {
        "audience": "电商美工",
        "source": "WaytoAGI 通往 AGI 之路 · 许键",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "检查场景图有没有悄悄改动产品结构。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "样品是双扣灰色背包，场景为木质长椅。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "从授权白底图列出扣具和拉链位置",
              "用视觉模型生成描述后人工修订",
              "只替换环境并逐项对照"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "交付场景图和检查表，扣具数量或颜色变化即退回。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "识图与重绘分开计费时需控制重试，生成图无法证明实物尺寸。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/ai-agents/ai-product-image-agent-for-ecommerce"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-feishu-multidimensional-automation-tutorial",
      "title": "飞书多维表格自动化：合并到期提醒",
      "summary": "减少同一负责人连续收到的重复通知。",
      "category": "AI 办公",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "项目协调员",
        "飞书多维表格自动化"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/prompts/feishu-multidimensional-automation-tutorial",
      "detail": {
        "audience": "项目协调员",
        "source": "WaytoAGI 通往 AGI 之路 · 李祥瑞",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "减少同一负责人连续收到的重复通知。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "测试员甲有两条今日到期任务和一条已完成任务。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "定时查找到期且未完成的行",
              "按负责人汇总标题",
              "发至测试群并记录提醒日期"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "只收到一条含两个标题的消息，当天重跑不重复发送。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "受自动化次数和成员权限限制，负责人离职后需复查连接。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/prompts/feishu-multidimensional-automation-tutorial"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-feishu-multi-dimension-table-tutorial",
      "title": "飞书多维表格入门：从散乱清单到可筛选任务",
      "summary": "把自由文本整理成团队能共用的任务视图。",
      "category": "AI 办公",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "办公室新人",
        "飞书多维表格入门"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/prompts/feishu-multi-dimension-table-tutorial",
      "detail": {
        "audience": "办公室新人",
        "source": "WaytoAGI 通往 AGI 之路 · 李祥瑞",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "把自由文本整理成团队能共用的任务视图。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "任务 A 写着周五交稿，任务 B 已交稿。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "拆成标题、日期、单选状态三列",
              "将周五换成具体日期",
              "筛选未完成并按日期排序"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "跟进视图只显示 A，原表仍保留两条。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "基础练习无需调用模型，导入前要确认日期格式和空值。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/prompts/feishu-multi-dimension-table-tutorial"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-feishu-multidimensional-table-funds-management-system",
      "title": "飞书资金往来表：拆分两次回款",
      "summary": "用虚构合同检查应收余额与流水的关联。",
      "category": "AI 办公",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "财务助理",
        "飞书资金往来表"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/prompts/feishu-multidimensional-table-funds-management-system",
      "detail": {
        "audience": "财务助理",
        "source": "WaytoAGI 通往 AGI 之路 · 祥瑞（万涂幻象）",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "用虚构合同检查应收余额与流水的关联。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "合同 A 金额 1000 元，两笔回款分别为 200 元和 350 元。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "以合同号关联流水表",
              "按唯一流水号排重后汇总",
              "用合同额减去已收合计"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "余额应为 450 元，重复导入第二笔后仍为 450 元。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "智能识别可能消耗额度，金额须人工核对，练习表不可替代账簿。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/prompts/feishu-multidimensional-table-funds-management-system"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-n8n-feishu-automation",
      "title": "n8n 与飞书：记录一次失败并防止重复报警",
      "summary": "让值班同事看到失败节点和处理状态。",
      "category": "AI 办公",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "工作流维护者",
        "n8n 与飞书"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/ai-agents/n8n-feishu-automation",
      "detail": {
        "audience": "工作流维护者",
        "source": "WaytoAGI 通往 AGI 之路 · 林月半子的AI笔记",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "让值班同事看到失败节点和处理状态。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "测试执行 E01 在读取模拟数据时超时。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "连接错误触发器",
              "仅保留执行编号、节点和时间",
              "按编号查表，新增时才通知测试群"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "重放两次仍只有一条记录，消息不含请求正文。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "运行环境和接口有成本及频率限制，凭据应由连接管理器保管。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/ai-agents/n8n-feishu-automation"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "进阶实操",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-gpt-image-2-review-tutorial",
      "title": "GPT Image 2：给竖版海报做小屏校对",
      "summary": "在手机尺寸下发现图中文字和边距问题。",
      "category": "电商与外贸",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "内容运营",
        "GPT Image 2"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/ai-art/gpt-image-2-review-tutorial",
      "detail": {
        "audience": "内容运营",
        "source": "WaytoAGI 通往 AGI 之路 · 管三",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "在手机尺寸下发现图中文字和边距问题。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "虚构活动为周六手作课，时间为下午三点。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "指定竖版比例和标题留白",
              "用同一文案生成两版",
              "缩至手机宽度逐字核对时间和标题"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "保留一张时间准确、标题清晰且无裁切的候选图。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "重绘会消耗额度，错字较多时可改用空白底图手动排字。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/ai-art/gpt-image-2-review-tutorial"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    },
    {
      "id": "way-codex-from-zero-to-master-2",
      "title": "Codex 入门：做一个可撤销的库存筛选练习",
      "summary": "学习写清验收条件并检查文件改动。",
      "category": "AI 编程",
      "section": "resources",
      "access_level": "public",
      "tags": [
        "编程新手",
        "Codex 入门"
      ],
      "published_at": "2026-12-30",
      "url": "https://www.waytoagi.com/kb/ai-coding/codex-from-zero-to-master-2",
      "detail": {
        "audience": "编程新手",
        "source": "WaytoAGI 通往 AGI 之路 · WaytoAGI 二师兄",
        "usage": "智造场原创练习，尚未实测。",
        "highlights": [
          "学习写清验收条件并检查文件改动。"
        ],
        "sections": [
          {
            "heading": "虚构样例",
            "bullets": [
              "虚拟货架有三件商品，库存分别为 0、2、8。"
            ]
          },
          {
            "heading": "操作步骤",
            "bullets": [
              "在空目录创建静态清单",
              "要求添加仅看缺货开关",
              "核对改动范围并来回切换"
            ]
          },
          {
            "heading": "预期结果",
            "bullets": [
              "开启时一行，关闭后三行，刷新后原始库存不变。"
            ]
          },
          {
            "heading": "成本与局限",
            "bullets": [
              "账号配额与环境配置影响使用，练习目录不要放真实业务数据。"
            ]
          }
        ],
        "external_links": [
          {
            "label": "阅读原文 · WaytoAGI 通往 AGI 之路",
            "url": "https://www.waytoagi.com/kb/ai-coding/codex-from-zero-to-master-2"
          }
        ]
      },
      "type": "resource",
      "type_label": "学习导读",
      "difficulty": "零基础",
      "delivery_status": "public_open",
      "delivery_status_label": "免费公开",
      "volume": "三步练习 · 尚未实测",
      "featured": false
    }
  ],
  "activities": [
    {
      "id": "ev-prep-mfg",
      "title": "东莞制造与工厂 AI 提效沙龙",
      "summary": "围绕五金、塑胶、家具等制造企业的高频询价报价拆解、工艺文档整理与首单小试点诊断，采用脱敏业务表格现场实操演示。",
      "category": "制造业应用",
      "section": "activities",
      "access_level": "public",
      "tags": [
        "制造业应用",
        "线下实战沙龙",
        "筹备中"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "meta": "线下实战沙龙 · 东莞本地（具体时间地点待议题锁定后公布）",
        "date_label": "筹备中",
        "date_sub": "真题确认后排期",
        "action_type": "enterprise",
        "action_label": "提供脱敏样题 / 参与共创 →",
        "scene_default": "制造业与工厂提效"
      },
      "kind": "prep",
      "delivery_status": "co_creating",
      "delivery_status_label": "筹备中 · 征集样题",
      "featured": true
    },
    {
      "id": "ev-prep-ecom",
      "title": "电商与外贸 AI 视觉及询盘实战坊",
      "summary": "结合一线跨境独立站实操经验，拆解商品图 10 项保真质检清单、ComfyUI / MiniMax H3 视频工作流及多语种询盘跟进方案。",
      "category": "电商与外贸",
      "section": "activities",
      "access_level": "public",
      "tags": [
        "电商与外贸",
        "主题实战坊",
        "筹备中"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "meta": "主题实战坊 · 欢迎电商运营与视觉开发者联合筹备",
        "date_label": "筹备中",
        "date_sub": "开放议题共创",
        "action_type": "developer",
        "action_label": "报名联合共创 →",
        "scene_default": "电商视觉与商品页",
        "scene_choices": [
          "电商视觉与商品页",
          "跨境外贸与询盘跟进"
        ]
      },
      "kind": "prep",
      "delivery_status": "co_creating",
      "delivery_status_label": "筹备中 · 欢迎共创",
      "featured": true
    },
    {
      "id": "ev-prep-vibe",
      "title": "周末 Vibe Coding 动手共创日",
      "summary": "面向开发者与零基础实干派，每人带一个日常重复小痛点到场，先做方向自检再动手做出第一个可运行的最小工具。",
      "category": "AI 编程",
      "section": "activities",
      "access_level": "public",
      "tags": [
        "AI 编程",
        "半天工作坊",
        "筹备中"
      ],
      "published_at": "2026-12-29",
      "url": "",
      "detail": {
        "meta": "半天实操工作坊 · 确定首期档期后在智造场微信群优先发布",
        "date_label": "筹备中",
        "date_sub": "群内优先通知",
        "action_type": "join",
        "action_label": "进群关注开营通知 →"
      },
      "kind": "prep",
      "delivery_status": "co_creating",
      "delivery_status_label": "筹备中 · 意向征集",
      "featured": true
    },
    {
      "id": "ev-live-library",
      "title": "AI 资源库三层体系上线（31 项真实沉淀与蓝图）",
      "summary": "按免费公开（16 项，含 WaytoAGI 系列学习导读）、社群专属资料（9 项，含 6 项已就绪原稿/附件包与 3 项共创白盒卡）及社群共创蓝图（6 项）完成结构化整理。",
      "category": "AI 资源库",
      "section": "activities",
      "access_level": "public",
      "tags": [
        "AI 资源库",
        "已上线沉淀",
        "三层分流"
      ],
      "published_at": "2026-12-29",
      "url": "#/resources",
      "detail": {
        "meta": "支持免费在线阅读试练，完整脱敏实战资料包加入社群即可领取",
        "date_label": "已上线",
        "date_sub": "持续更新",
        "action_type": "route",
        "action_href": "#/resources",
        "action_label": "前往 AI 资源库查阅 →"
      },
      "kind": "live",
      "delivery_status": "ready",
      "delivery_status_label": "已上线沉淀",
      "featured": true
    },
    {
      "id": "ev-live-about",
      "title": "关于我们与首批 7 位东莞共创者生态图谱公开",
      "summary": "呈现创始人 Unforged 宣言与 7 位扎根东莞一线的共创伙伴档案，覆盖企业 AI 转型、电商视觉、短视频编导与实战教学方向。",
      "category": "关于我们",
      "section": "activities",
      "access_level": "public",
      "tags": [
        "关于我们",
        "共创生态",
        "已上线沉淀"
      ],
      "published_at": "2026-12-29",
      "url": "#/about",
      "detail": {
        "meta": "成员数据与仓库 members.json 同步，欢迎更多本地实干伙伴加入点亮",
        "date_label": "已上线",
        "date_sub": "持续生长",
        "action_type": "route",
        "action_href": "#/about",
        "action_label": "前往关于我们查看 →"
      },
      "kind": "live",
      "delivery_status": "ready",
      "delivery_status_label": "已上线沉淀",
      "featured": false
    },
    {
      "id": "ev-live-oss",
      "title": "AI FORGE 官网开源协作机制运行中",
      "summary": "官网代码、资源库 JSON 清单与成员生态数据托管于 GitHub 公开仓库，支持社区开发者提交 Issue 或 Pull Request 共同迭代。",
      "category": "开源共建",
      "section": "activities",
      "access_level": "public",
      "tags": [
        "开源共建",
        "GitHub",
        "已上线沉淀"
      ],
      "published_at": "2026-12-29",
      "url": "https://github.com/liubing960728-del/ai-forge-website",
      "detail": {
        "meta": "仓库地址：liubing960728-del/ai-forge-website",
        "date_label": "已上线",
        "date_sub": "开放 PR",
        "action_type": "external",
        "action_href": "https://github.com/liubing960728-del/ai-forge-website",
        "action_label": "访问 GitHub 仓库 ↗"
      },
      "kind": "live",
      "delivery_status": "ready",
      "delivery_status_label": "已上线沉淀",
      "featured": false
    }
  ]
};
