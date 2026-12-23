window.__ModuleLoader__.load({
  id: 'dsh-industry-research-workbench',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const {
      useCallback, useEffect, useMemo, useState,
    } = React

    const NS = 'industryResearchWorkbench'

    /** Copy for the rail and panel; mirrors locale/zh.json and locale/en.json. */
    const ZH = {
        "meta":  {
                     "title":  "行业投研工作台",
                     "description":  "把投研顾问的工作流程搬进对话区。输入框上方是研究阶段条，跟踪从研究任务书到深度报告的八个阶段：点击阶段把该阶段指令写进输入框，Shift+点击标记完成。输入框下方的面板提供数据源、交付物与质量标准。所有入口只写入输入框、不自动发送，内容在你点击发送前不会离开浏览器；进度标记仅保留在本次会话。在「插件」中关闭本插件即可移除这两块区域。",
                     "detail":  "docs/DETAIL.zh.md"
                 },
        "rail.title":  "研究阶段",
        "rail.label":  "行业投研研究阶段",
        "rail.progress":  "已完成阶段",
        "rail.progressText":  "已完成 {done}/{total}",
        "rail.stepHint":  "{stage}：{hint} —— 点击填入指令，Shift+点击标记完成",
        "rail.newTopic":  "新建课题",
        "rail.newTopicHint":  "以一个全新的研究简报开始新课题",
        "rail.blocked":  "输入框正在生成或提交中，请等这次回复结束再点击。",
        "panel.trigger":  "投研工作台",
        "panel.triggerSub":  "数据源 · 交付物 · 标准",
        "panel.label":  "投研工作台",
        "panel.openHint":  "展开投研工作台",
        "panel.blocked":  "输入框正在生成或提交中，指令未能写入。请等这次回复结束后重试。",
        "panel.collapse":  "收起",
        "panel.foot":  "入口只写入输入框，不自动发送。",
        "tab.sources":  "数据源",
        "tab.deliverables":  "交付物",
        "tab.checks":  "质检标准",
        "stage.s1":  "研究任务书",
        "stageShort.s1":  "任务书",
        "stageHint.s1":  "锁定投资问题、行业边界与股票池口径",
        "stage.s2":  "数据底稿",
        "stageShort.s2":  "底稿",
        "stageHint.s2":  "行情、财务、估值快照，含来源与截止日",
        "stage.s3":  "行业解构",
        "stageShort.s3":  "解构",
        "stageHint.s3":  "规模、集中度、产业链利润池与五力",
        "stage.s4":  "驱动因子与验证",
        "stageShort.s4":  "驱动",
        "stageHint.s4":  "主导因子、弹性、供需平衡与交叉验证",
        "stage.s5":  "公司与估值",
        "stageShort.s5":  "公司",
        "stageHint.s5":  "可投标的池、评分卡排序、估值区间与风险收益比",
        "stage.s6":  "财务质量",
        "stageShort.s6":  "财务",
        "stageHint.s6":  "盈利质量、现金流、营运资金、资本开支与红旗",
        "stage.s7":  "观点与反方",
        "stageShort.s7":  "观点",
        "stageHint.s7":  "核心结论、关键分歧、反方证据与证伪条件",
        "stage.s8":  "报告交付",
        "stageShort.s8":  "报告",
        "stageHint.s8":  "深度报告，附数据底稿与来源清单，并对照质检标准",
        "source.filings":  "公告财报",
        "sourceHint.filings":  "年报季报、交易所问询函、披露的经营数据",
        "source.reports":  "卖方研究",
        "sourceHint.reports":  "近六个月券商与三方机构深度报告",
        "source.policy":  "政策规划",
        "sourceHint.policy":  "国家与地方规划、标准、补贴，按对量价成本影响排列",
        "source.data":  "官方统计",
        "sourceHint.data":  "统计局、海关、行业协会、产能与产量序列",
        "source.news":  "近期事件",
        "sourceHint.news":  "近 90 天扩产、涨价、并购、订单与监管事件",
        "source.overseas":  "全球对标",
        "sourceHint.overseas":  "美欧日台可比公司及估值差映射",
        "deliverable.memo":  "一页简报",
        "deliverableHint.memo":  "三条结论、五个关键数据、三项风险、三个跟踪指标",
        "deliverable.sheet":  "Excel 数据底稿",
        "deliverableHint.sheet":  "估值快照、可比公司、时间序列、假设与敏感性",
        "deliverable.report":  "深度报告",
        "deliverableHint.report":  "6000-9000 字，对齐模板章节并附来源",
        "checks.title":  "质检标准",
        "checks.toggleHint":  "点击选中",
        "checks.apply":  "按所选标准复核：{items}",
        "checks.applyEmpty":  "先选中要复核的标准",
        "checks.applyHint":  "把所选标准的复核请求写入输入框",
        "check.traceable":  "来源可溯",
        "checkHint.traceable":  "每个关键数字标注机构、文件、发布日与取数日",
        "check.asOf":  "时点口径",
        "checkHint.asOf":  "说明数据截止日、价格日、股票池快照日与财务报告期",
        "check.consensus":  "共识差异",
        "checkHint.consensus":  "写明与市场共识差异的那一两个变量",
        "check.falsify":  "证伪条件",
        "checkHint.falsify":  "每个结论写明证伪数据、观测指标与时间窗口",
        "check.quantify":  "量化表达",
        "checkHint.quantify":  "用弹性与敏感性替代形容词，并注明假设"
    }

    const EN = {
        "meta":  {
                     "title":  "Industry research workbench",
                     "description":  "Puts the house industry-research process inside the conversation. A stage rail above the composer tracks the eight stages from brief to report; click a stage to write that stage\u0027s instruction into the composer, Shift-click to mark it done. The panel below the composer holds data sources, deliverables and quality standards. Entries only write into the composer and never send, so nothing leaves the browser until you send it yourself. Progress marks last for the current session. Turn the bundle off in Plugins to remove both regions.",
                     "detail":  "docs/DETAIL.en.md"
                 },
        "rail.title":  "Research stages",
        "rail.label":  "Industry research stages",
        "rail.progress":  "Completed stages",
        "rail.progressText":  "{done}/{total} done",
        "rail.stepHint":  "{stage}: {hint} · click to fill the composer, Shift-click to mark done",
        "rail.newTopic":  "New topic",
        "rail.newTopicHint":  "Start a new research topic with a fresh brief",
        "rail.blocked":  "The composer is busy. Wait for the current reply, then click again.",
        "panel.trigger":  "Research workbench",
        "panel.triggerSub":  "sources · deliverables · standards",
        "panel.label":  "Research workbench entries",
        "panel.openHint":  "Open the research workbench",
        "panel.blocked":  "The composer is busy and the text was not inserted. Wait for the current reply, then try again.",
        "panel.collapse":  "Collapse",
        "panel.foot":  "Entries fill the composer; they never send.",
        "tab.sources":  "Sources",
        "tab.deliverables":  "Deliverables",
        "tab.checks":  "Standards",
        "stage.s1":  "Brief \u0026 scope",
        "stageShort.s1":  "Brief",
        "stageHint.s1":  "Fix the investment question, industry boundary and stock-pool basis",
        "stage.s2":  "Data sheet",
        "stageShort.s2":  "Data",
        "stageHint.s2":  "Quote, financial and valuation snapshot with source and as-of dates",
        "stage.s3":  "Industry structure",
        "stageShort.s3":  "Structure",
        "stageHint.s3":  "Size, concentration, value-chain profit pool and five forces",
        "stage.s4":  "Drivers",
        "stageShort.s4":  "Drivers",
        "stageHint.s4":  "Dominant factors, elasticity, supply-demand balance and cross-checks",
        "stage.s5":  "Companies \u0026 valuation",
        "stageShort.s5":  "Companies",
        "stageHint.s5":  "Investable universe, scorecard ranking, valuation range and risk-reward",
        "stage.s6":  "Financial quality",
        "stageShort.s6":  "Financials",
        "stageHint.s6":  "Margin, cash conversion, working capital, capex and red flags",
        "stage.s7":  "View \u0026 red team",
        "stageShort.s7":  "View",
        "stageHint.s7":  "Core view, key debate, counter-evidence and falsification conditions",
        "stage.s8":  "Report",
        "stageShort.s8":  "Report",
        "stageHint.s8":  "Deep-dive report with data sheet and source list, checked against the standards",
        "source.filings":  "Filings",
        "sourceHint.filings":  "Annual and interim reports, exchange inquiry letters, disclosed operating data",
        "source.reports":  "Sell-side research",
        "sourceHint.reports":  "Broker and third-party deep dives of the last six months",
        "source.policy":  "Policy",
        "sourceHint.policy":  "National and local plans, standards and subsidies by effect on price and cost",
        "source.data":  "Official statistics",
        "sourceHint.data":  "Statistics bureau, customs, industry associations, capacity and output series",
        "source.news":  "Recent events",
        "sourceHint.news":  "Capacity, pricing, M\u0026A, orders and regulatory events of the last 90 days",
        "source.overseas":  "Global peers",
        "sourceHint.overseas":  "US, Europe, Japan and Taiwan comparables and the valuation gap",
        "deliverable.memo":  "One-page brief",
        "deliverableHint.memo":  "Three conclusions, five numbers, three risks, three tracking indicators",
        "deliverable.sheet":  "Excel data sheet",
        "deliverableHint.sheet":  "Valuation snapshot, comparables, time series, assumptions and sensitivity",
        "deliverable.report":  "Deep-dive report",
        "deliverableHint.report":  "6000-9000 character report aligned to the template with sources",
        "checks.title":  "Standards",
        "checks.toggleHint":  "click to select",
        "checks.apply":  "Review against: {items}",
        "checks.applyEmpty":  "Select standards to review against",
        "checks.applyHint":  "Fill the composer with a review request for the selected standards",
        "check.traceable":  "Traceable sources",
        "checkHint.traceable":  "Every key number carries institution, document, publish date and as-of date",
        "check.asOf":  "As-of dates",
        "checkHint.asOf":  "State the data cutoff, price date, pool snapshot date and reporting period",
        "check.consensus":  "Consensus gap",
        "checkHint.consensus":  "Name the one or two variables where your view differs from consensus",
        "check.falsify":  "Falsification conditions",
        "checkHint.falsify":  "Each conclusion states the data that would disprove it, the indicator and the window",
        "check.quantify":  "Quantified",
        "checkHint.quantify":  "Replace adjectives with elasticity and sensitivity under stated assumptions"
    }


    /**
     * Fill the composer with text without destroying an existing draft.
     *
     * `inputActions.insertText` only edits a captured caret span, and
     * `inputActions.setDraft` replaces the whole draft, so this uses the
     * Session Conversation service's draft initialization, which keeps an
     * existing draft and appends below it. It answers `applied`, `preserved`,
     * `blocked` or nothing at all when no Session is bound, so the caller must
     * surface a refusal instead of leaving the click silent.
     */
    function fillDraft(ctx, props, text) {
      try {
        const binding = ctx.sessions.binding(props.sessionId)
        if (binding === undefined) return 'blocked'
        return ctx.conversation.requestDraftInitialization(
          binding,
          { prompt: text, whenDraftExists: 'append' },
        ) ?? 'applied'
      } catch (error) {
        console.warn('[industry-research-workbench] could not fill the composer', error)
        return 'blocked'
      }
    }

    /** The eight stages of the house research process, in delivery order. */
    const STAGE_IDS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']

    /**
     * One instruction per stage, filled into the composer on click. Each one
     * names the stage and leaves the analysis detail to the `industry-research`
     * skill, so the two sources cannot drift apart or contradict each other.
     */
    const STAGE_PROMPTS = {
      s1: '请执行行业投研流程的 Stage 1 研究任务书：锁定投资问题、行业边界与股票池口径，产出任务书。',
      s2: '请执行 Stage 2 数据底稿：用 market_data.py 建行情、财务、估值快照，逐字段标注来源与截止日，并列出缺失项。',
      s3: '请执行 Stage 3 行业解构：市场规模、集中度、产业链利润池与竞争格局，给出五力判断。',
      s4: '请执行 Stage 4 驱动因子与验证：识别主导因子，量化弹性并做供需平衡与交叉验证。',
      s5: '请执行 Stage 5 公司与估值：建立可投标的池，用评分卡排序，输出估值区间与风险收益比。',
      s6: '请执行 Stage 6 财务质量验证：检查盈利质量、营运质量、资本开支与财务红旗。',
      s7: '请执行 Stage 7 观点与反方：归纳核心结论与关键分歧，写出反方证据、证伪条件与跟踪指标。',
      s8: '请执行 Stage 8 报告交付：按深度报告模板成稿，附数据底稿与来源清单，并过一遍质量检查清单。',
    }

    /** Starts a new research topic; deliberately not attached to any stage. */
    const NEW_TOPIC_PROMPT = `请开始一个新课题。请先和我确认研究简报：
- 研究主题：
- 投资问题（3 个以内）：
- 股票池口径（市场/板块/是否含港股与海外）：
- 时间窗与数据截止日：
- 交付物（结论摘要/深度报告/数据底稿）：

确认后从 Stage 1 研究任务书开始，每个阶段回传【当前判断】【已核实数据】【待验证假设】。`

    /** Data-source entry points, each mapped to a ready-to-send prompt. */
    const SOURCE_IDS = ['filings', 'reports', 'policy', 'data', 'news', 'overseas']

    const SOURCE_PROMPTS = {
      filings: '请按数据底稿要求，检索目标行业主要公司的公告与财报（近两期 + 问询函），登记来源与截止日。',
      reports: '请检索近 6 个月该行业的卖方与三方深度研究，按「观点→论据→数据→分歧」提炼 5-8 篇。',
      policy: '请梳理该行业近 24 个月的政策、规划与标准，按对量价成本的影响方向列表。',
      data: '请检索该行业的官方统计与进出口数据，建立关键指标时间序列，标注口径变更与滞后。',
      news: '请梳理该行业近 90 天的重要事件，判断其持续性及对供需的影响。',
      overseas: '请完成全球对标：海外同业的增速、毛利率与估值倍数，并解释与 A 股的估值差。',
    }

    /** Deliverable checklist nodes. */
    const DELIVERABLE_IDS = ['memo', 'sheet', 'report']

    /**
     * Standing analytical principles. Each chip fills the composer with the
     * instruction that enforces it; Shift/Alt-click toggles it as a reminder.
     */
    const CHECK_IDS = ['traceable', 'asOf', 'consensus', 'falsify', 'quantify']

    const CHECK_PROMPTS = {
      traceable: '请为报告补充引用规范：每条关键数据需标注来源机构、文件/报告标题、发布日期与取数日期；无法核实的数字必须显式标注为估算并说明方法。',
      asOf: '请统一报告的时点口径：给出数据截止日与股票池快照日，价格取最近收盘，财务取最近报告期，并说明未披露时期的处理方式。',
      consensus: '请做一次反面检验：列出市场共识与你的差异，给出至少 3 条反方证据、证伪条件与对应观测指标。',
      falsify: '请为每个核心结论写出可证伪条件与时间窗口，说明什么数据出现时结论将失效。',
      quantify: '请把定性判断量化：给出关键变量对收入/利润的弹性测算与敏感性分析（量、价、成本、汇率、政策），并注明假设。',
    }

    const ACTIONS = {
      deliverable(kind) {
        return kind === 'memo'
          ? '请先输出一页研究简报（Executive Summary）：核心结论 3 条、关键数据 5 个、风险 3 项、跟踪指标 3 个。'
          : kind === 'sheet'
            ? '请建立 Excel 数据底稿：估值与财务快照表、可比公司表、关键指标时间序列表、假设与敏感性表，公式保留可追溯录入。'
            : '请按报告模板生成完整深度报告（6000-9000 字），结构对齐模板章节，附数据底稿与来源清单。'
      },
    }

    // ------------------------------------------------------------------
    // Styles. Only theme tokens and host layout variables are referenced, so
    // the rail follows the active theme, light or dark, and the host content
    // width instead of guessing its own.
    //
    // `brand-primary` is near-black in the light theme and near-white in the
    // dark one, so anything painting text on top of it uses
    // `brand-primary-new`, whose fill stays mid-tone in both themes.
    // ------------------------------------------------------------------

    const WORKBENCH_CSS = `
.irw-rail-frame{width:100%;max-width:var(--dsh-chat-content-width,760px);margin:0 auto;padding:0 0 6px}
.irw-rail,.irw-panel{font-size:var(--dsh-content-font-size-secondary,13px);line-height:calc(18px + var(--dsh-content-font-delta-secondary,0px));font-family:var(--dsw-font-family)}
.irw-rail{display:flex;flex-direction:column;gap:6px;padding:8px 10px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
.irw-rail-head{display:flex;align-items:center;gap:10px;min-width:0}
.irw-rail-title{font-weight:600;color:var(--dsw-alias-label-primary);white-space:nowrap;display:inline-flex;align-items:center;gap:6px}
.irw-rail-count{color:var(--dsw-alias-label-tertiary);white-space:nowrap;font-variant-numeric:tabular-nums}
.irw-rail-new{margin-left:auto;flex:none;padding:2px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-button-tool-bar-fill-invisible);color:var(--dsw-alias-label-secondary);cursor:pointer;font:inherit;font-size:11px;white-space:nowrap}
.irw-rail-new:hover{background:var(--dsw-alias-button-tool-bar-hover);color:var(--dsw-alias-label-primary)}
.irw-rail-new:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
.irw-steps{display:flex;align-items:center;gap:2px;min-width:0;overflow:auto;scrollbar-width:none}
.irw-steps::-webkit-scrollbar{display:none}
.irw-step{display:inline-flex;align-items:center;gap:5px;min-width:0;padding:2px 7px 2px 3px;border:1px solid transparent;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:inherit;color:inherit;white-space:nowrap;flex:none}
.irw-step:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.irw-step:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
.irw-step[data-active=true]{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-weight:600}
.irw-dot{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;border:1px solid var(--dsw-alias-border-l2);font-size:9px;font-weight:600;line-height:1;flex:none;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.irw-step[data-done=true] .irw-dot{border-color:var(--dsw-alias-state-done-primary);color:var(--dsw-alias-state-done-primary)}
.irw-step[data-active=true] .irw-dot{border-color:var(--dsw-alias-brand-primary-new-colorprimary-new-color);background:var(--dsw-alias-brand-primary-new-colorprimary-new-color);color:var(--dsw-alias-label-on-color)}
.irw-connector{flex:1 1 8px;min-width:6px;max-width:24px;height:1px;background:var(--dsw-alias-border-l2)}
.irw-progress{height:2px;border-radius:1px;background:var(--dsw-alias-border-l1);overflow:hidden}
.irw-progress-fill{height:100%;min-width:2px;background:var(--dsw-alias-brand-primary-new-colorprimary-new-color);border-radius:1px;transition:width var(--ds-transition-duration) var(--ds-ease-in-out)}
.irw-notice{padding:2px 2px 0;color:var(--dsw-alias-state-warn-label,var(--dsw-alias-label-tertiary));font-size:11px}
.irw-panel{align-self:center;width:100%;max-width:var(--dsh-chat-content-width,760px);margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:6px}
.irw-trigger{display:inline-flex;align-items:center;gap:6px;max-width:100%;padding:4px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-tertiary);cursor:pointer;font:inherit}
.irw-trigger:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}
.irw-trigger:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
.irw-trigger-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dsw-alias-label-secondary)}
.irw-trigger-sub{color:var(--dsw-alias-label-tertiary);white-space:nowrap;font-size:11px}
.irw-card{width:100%;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-1);overflow:hidden;text-align:left}
.irw-tabs{display:flex;gap:2px;padding:6px 8px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}
.irw-tab{padding:4px 10px;border:0;border-bottom:2px solid transparent;border-radius:var(--dsw-radius-sm) var(--dsw-radius-sm) 0 0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:inherit;white-space:nowrap}
.irw-tab:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.irw-tab[data-active=true]{border-bottom-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary);font-weight:600}
.irw-tab:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:-2px}
.irw-body{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:8px;max-height:min(38vh,300px);overflow:auto}
@media (max-width:720px){.irw-body{grid-template-columns:minmax(0,1fr)}}
.irw-node{display:flex;align-items:flex-start;gap:7px;padding:6px 8px;border:1px solid transparent;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;font:inherit;text-align:left;min-width:0}
.irw-node:hover{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary)}
.irw-node:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:0}
.irw-node-title{color:var(--dsw-alias-label-primary);font-weight:600}
.irw-node-detail{display:block;color:var(--dsw-alias-label-tertiary);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.irw-node-glyph{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:9px;font-weight:600;flex:none}
.irw-check{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);cursor:pointer;font:inherit;font-size:11px}
.irw-check:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.irw-check[data-on=true]{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary)}
.irw-check:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
.irw-group{grid-column:1 / -1;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 2px 2px;border-top:1px dashed var(--dsw-alias-border-l1);margin-top:4px}
.irw-group:first-child{border-top:0;margin-top:0;padding-top:2px}
.irw-group-label{color:var(--dsw-alias-label-tertiary);font-size:11px;margin-right:2px}
.irw-foot{display:flex;align-items:center;gap:8px;padding:6px 10px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-tertiary);font-size:11px}
.irw-foot-actions{margin-left:auto;display:flex;gap:4px}
.irw-soft-btn{padding:2px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-button-tool-bar-fill-invisible);color:var(--dsw-alias-label-secondary);cursor:pointer;font:inherit;font-size:11px}
.irw-soft-btn:hover{background:var(--dsw-alias-button-tool-bar-hover);color:var(--dsw-alias-label-primary)}
.irw-soft-btn:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
`

    function Styles({ css }) {
      return h('style', { 'data-dsh-plugin': NS }, css)
    }

    /**
     * Translations through the Client locale service. The service's
     * `bind(NS)` is a stable function that reads the active locale at call
     * time, but a caller only re-renders when the component observes the
     * locale snapshot; subscribe so a dictionary registered late or a
     * language switch updates the rail and panel in place.
     */
    function useTranslate(ctx) {
      const locales = ctx.get('locale')
      const [, setRevision] = useState(0)
      useEffect(() => {
        if (locales === undefined) return undefined
        return locales.subscribe(() => setRevision((value) => value + 1))
      }, [locales])
      return useMemo(() => {
        if (locales === undefined) return (key) => key
        return locales.bind(NS)
      }, [locales])
    }

    // ------------------------------------------------------------------
    // Stage rail: full-width entries above the composer card.
    // ------------------------------------------------------------------

    function StageRail(props) {
      const ctx = props.ctx
      const t = props.t
      const [active, setActive] = useState(0)
      const [done, setDone] = useState(() => new Set())
      const [notice, setNotice] = useState('')

      const stages = useMemo(
        () => STAGE_IDS.map((id) => ({ id, name: t(`stage.${id}`), short: t(`stageShort.${id}`) })),
        [t],
      )

      const toggleDone = useCallback((index) => {
        setDone((prev) => {
          const next = new Set(prev)
          if (next.has(index)) next.delete(index)
          else next.add(index)
          return next
        })
      }, [])

      const pick = useCallback((index) => {
        setActive(index)
        const stage = stages[index]
        if (stage === undefined) return
        setNotice('')
        // Every stage fills its own instruction; a fresh brief belongs to the
        // New topic entry, never to an arbitrary stage.
        if (fillDraft(ctx, props, STAGE_PROMPTS[STAGE_IDS[index]]) === 'blocked') {
          setNotice(t('rail.blocked'))
        }
      }, [ctx, props, stages, t])

      const startTopic = useCallback(() => {
        setDone(new Set())
        setActive(0)
        setNotice(fillDraft(ctx, props, NEW_TOPIC_PROMPT) === 'blocked' ? t('rail.blocked') : '')
      }, [ctx, props, t])

      const progress = Math.round((done.size / STAGE_IDS.length) * 100)

      return h('div', { className: 'irw-rail-frame' },
        h(Styles, { css: WORKBENCH_CSS }),
        h('div', {
          className: 'irw-rail',
          role: 'group',
          'aria-label': t('rail.label'),
          'data-dsh-industry-research-workbench': 'rail',
        },
        h('div', { className: 'irw-rail-head' },
          h('span', { className: 'irw-rail-title' },
            h('span', { 'aria-hidden': true }, '◆'), t('rail.title')),
          h('span', { className: 'irw-rail-count' }, t('rail.progressText')
            .replace('{done}', String(done.size))
            .replace('{total}', String(STAGE_IDS.length))),
          h('button', {
            type: 'button',
            className: 'irw-rail-new',
            onClick: startTopic,
            title: t('rail.newTopicHint'),
          }, t('rail.newTopic')),
        ),
        h('div', { className: 'irw-steps', role: 'toolbar', 'aria-label': t('rail.label') },
          stages.map((stage, index) => h(React.Fragment, { key: stage.id },
            index > 0 ? h('span', { className: 'irw-connector', 'aria-hidden': true, key: 'c' }) : null,
            h('button', {
              key: 'b',
              type: 'button',
              className: 'irw-step',
              'data-active': index === active,
              'data-done': done.has(index),
              'aria-current': index === active ? 'step' : undefined,
              title: t('rail.stepHint')
                .replace('{stage}', stage.name)
                .replace('{hint}', t(`stageHint.${stage.id}`)),
              onClick: (event) => {
                if (event.altKey || event.shiftKey) toggleDone(index)
                else pick(index)
              },
            },
            h('span', { className: 'irw-dot', 'aria-hidden': true }, done.has(index) ? '✓' : String(index + 1)),
            h('span', { className: 'irw-step-label' }, stage.short)),
          )),
        ),
        h('div', {
          className: 'irw-progress',
          role: 'progressbar',
          'aria-valuemin': 0,
          'aria-valuemax': STAGE_IDS.length,
          'aria-valuenow': done.size,
          'aria-valuetext': t('rail.progressText')
            .replace('{done}', String(done.size))
            .replace('{total}', String(STAGE_IDS.length)),
          'aria-label': t('rail.progress'),
        }, h('div', { className: 'irw-progress-fill', style: { width: `${progress}%` } })),
        ),
        notice === '' ? null : h('div', { className: 'irw-notice', role: 'status' }, notice),
      )
    }

    // ------------------------------------------------------------------
    // Research panel: collapsible entries below the composer card.
    // ------------------------------------------------------------------

    function ResearchPanel(props) {
      const ctx = props.ctx
      const t = props.t
      const [open, setOpen] = useState(false)
      const [tab, setTab] = useState('sources')
      const [checks, setChecks] = useState(() => new Set())
      const [notice, setNotice] = useState('')

      /** Fill the composer; close only when the Session actually accepted it. */
      const fill = useCallback((text) => {
        const outcome = fillDraft(ctx, props, text)
        if (outcome === 'blocked') {
          setNotice(t('panel.blocked'))
          return false
        }
        setNotice('')
        setOpen(false)
        return true
      }, [ctx, props, t])

      const toggleCheck = useCallback((id) => {
        setChecks((prev) => {
          const next = new Set(prev)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          return next
        })
      }, [])

      const tabs = [
        { id: 'sources', label: t('tab.sources') },
        { id: 'deliverables', label: t('tab.deliverables') },
        { id: 'checks', label: t('tab.checks') },
      ]

      /**
       * Tab keyboard support: the tablist announces itself as tabs, so Left,
       * Right, Home and End move the selection and focus with it.
       */
      const onTabKeyDown = useCallback((event, index) => {
        const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
        if (!keys.includes(event.key)) return
        event.preventDefault()
        const last = tabs.length - 1
        const next = event.key === 'Home' ? 0
          : event.key === 'End' ? last
            : event.key === 'ArrowLeft' ? (index - 1 + tabs.length) % tabs.length
              : (index + 1) % tabs.length
        setTab(tabs[next].id)
        const target = event.currentTarget.parentElement
        if (target && typeof target.children[next]?.focus === 'function') target.children[next].focus()
      }, [])

      const nodes = useMemo(() => {
        if (tab === 'sources') {
          return SOURCE_IDS.map((id) => ({
            key: id,
            glyph: '◈',
            title: t(`source.${id}`),
            detail: t(`sourceHint.${id}`),
            onPick: () => fill(SOURCE_PROMPTS[id]),
          }))
        }
        if (tab === 'deliverables') {
          return DELIVERABLE_IDS.map((id) => ({
            key: id,
            glyph: '□',
            title: t(`deliverable.${id}`),
            detail: t(`deliverableHint.${id}`),
            onPick: () => fill(ACTIONS.deliverable(id)),
          }))
        }
        return []
      }, [tab, t, fill])

      const checksBody = h('div', { className: 'irw-body' },
        h('div', { className: 'irw-group' },
          h('span', { className: 'irw-group-label' }, t('checks.title')),
          CHECK_IDS.map((id) => h('button', {
            key: id,
            type: 'button',
            className: 'irw-check',
            'data-on': checks.has(id),
            'aria-pressed': checks.has(id),
            title: `${t(`checkHint.${id}`)} · ${t('checks.toggleHint')}`,
            onClick: () => toggleCheck(id),
          }, h('span', { 'aria-hidden': true }, checks.has(id) ? '✓' : '○'), t(`check.${id}`))),
        ),
        h('div', { className: 'irw-group' },
          h('button', {
            type: 'button',
            className: 'irw-soft-btn',
            disabled: checks.size === 0,
            title: t('checks.applyHint'),
            onClick: () => fill(t('checks.apply')
              .replace('{items}', [...checks].map((id) => t(`check.${id}`)).join('、'))),
          }, checks.size > 0
            ? t('checks.apply')
            : t('checks.applyEmpty')),
        ),
      )

      return h('div', { className: 'irw-panel', 'data-dsh-industry-research-workbench': 'panel' },
        h(Styles, { css: WORKBENCH_CSS }),
        !open
          ? h('button', {
            type: 'button',
            className: 'irw-trigger',
            'aria-expanded': false,
            onClick: () => setOpen(true),
            title: t('panel.openHint'),
          },
          h('span', { 'aria-hidden': true }, '◧'),
          h('span', { className: 'irw-trigger-label' }, t('panel.trigger')),
          h('span', { className: 'irw-trigger-sub' }, t('panel.triggerSub')))
          : h('div', { className: 'irw-card', role: 'region', 'aria-label': t('panel.label') },
            h('div', { className: 'irw-tabs', role: 'tablist', 'aria-label': t('panel.label') },
              tabs.map((item, index) => h('button', {
                key: item.id,
                type: 'button',
                role: 'tab',
                id: `irw-tab-${item.id}`,
                className: 'irw-tab',
                'data-active': tab === item.id,
                'aria-selected': tab === item.id,
                'aria-controls': `irw-tabpanel-${item.id}`,
                'tabIndex': tab === item.id ? 0 : -1,
                onClick: () => setTab(item.id),
                onKeyDown: (event) => onTabKeyDown(event, index),
              }, item.label)),
            ),
            h('div', {
              role: 'tabpanel',
              id: `irw-tabpanel-${tab}`,
              'aria-labelledby': `irw-tab-${tab}`,
            }, tab === 'checks' ? checksBody : h('div', { className: 'irw-body' },
              nodes.map((node) => h('button', {
                key: node.key,
                type: 'button',
                className: 'irw-node',
                onClick: node.onPick,
                title: node.detail,
              },
              h('span', { className: 'irw-node-glyph', 'aria-hidden': true }, node.glyph),
              h('span', { style: { minWidth: 0 } },
                h('span', { className: 'irw-node-title' }, node.title),
                h('span', { className: 'irw-node-detail' }, node.detail)),
              )),
            )),
            notice === '' ? null : h('div', { className: 'irw-notice', role: 'status' }, notice),
            h('div', { className: 'irw-foot' },
              h('span', null, t('panel.foot')),
              h('div', { className: 'irw-foot-actions' },
                h('button', {
                  type: 'button',
                  className: 'irw-soft-btn',
                  onClick: () => setOpen(false),
                }, t('panel.collapse'))),
            ),
          ),
      )
    }

    /**
     * Wraps a slot component so it receives the plugin context, the locale
     * translator and the Session identity. The wrapper's identity is stable
     * for the Slot registry's lifetime; only the props change.
     */
    function withCtx(ctx) {
      return function bind(Component) {
        function Bound(props) {
          const t = useTranslate(ctx)
          return h(Component, { ...props, ctx, t })
        }
        return Bound
      }
    }

    /**
     * Styles through an element of a string type: React never invokes a host
     * element's type, so the returned tree stays inspectable and the element
     * still unmounts with its subtree.
     */
    function Styles({ css }) {
      return h('style', { 'data-dsh-plugin': NS }, css)
    }

    return {
      inject: ['slots', 'locale'],

      apply(ctx) {
        // Register both baseline dictionaries under the plugin's namespace so
        // `t('rail.*')` / `t('panel.*')` resolve to copy instead of echoing
        // the key. The service requires the zh and en entries in one call;
        // registration bumps the locale revision and re-renders mounted
        // components through `useTranslate`'s subscription.
        ctx.effect(
          () => ctx.locale.register(NS, { zh: ZH, en: EN }),
          'industry-research-workbench: dictionaries',
        )

        const bind = withCtx(ctx)

        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register(
          {
            name: 'conversation.input.dock',
            id: 'industry-research-stages',
            order: -10,
            label: 'Research stages',
          },
          bind(StageRail),
        ))

        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register(
          {
            name: 'conversation.composer.dock',
            id: 'industry-research-panel',
            order: 10,
            label: 'Research workbench',
          },
          bind(ResearchPanel),
        ))
      },
    }
  },
})