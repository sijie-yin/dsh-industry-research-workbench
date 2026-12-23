# 行业投研工作台 · Industry Research Workbench

把卖方 / 买方行业投研顾问的标准工作流程，搬进 DeepSeek Harness 的对话区。

A DeepSeek Harness (DSH) bundle that moves the house industry-research workflow
right into the conversation surface: a stage rail above the composer and a
research workbench panel below it.

![研究阶段条与投研工作台面板 · stage rail above the composer, research panel below](https://raw.githubusercontent.com/sijie-yin/dsh-industry-research-workbench/main/docs/preview.zh.svg)

## 它做什么 / What it does

插件在输入框区域注册两个界面（纯 Client 渲染，Host 侧没有任何能力，不读写文件、不发起网络请求）：

The plugin injects two regions around the composer (client-side rendering only —
the Host half is empty; it reads no files and makes no network requests):

| 区域 | Region | 内容 | Contents |
|---|---|---|---|
| 输入框上方 | above the composer | **研究阶段条** Stage rail | 八个阶段：研究任务书 → 数据底稿 → 行业解构 → 驱动因子与验证 → 公司与估值 → 财务质量 → 观点与反方 → 报告交付；含进度条与「新建课题」 |
| 输入框下方 | below the composer | **投研工作台面板** Research panel | 三个页签：数据源 Sources、交付物 Deliverables、质检标准 Standards |

### 交互 / Interaction

- **点击阶段 / 条目** → 把该阶段（或该数据源、交付物、复核请求）写好的指令**填入输入框**。
  Click a stage or entry → its ready-made instruction is written **into the composer**.
- **Shift+点击（或 Alt+点击）阶段** → 只标记该阶段完成，不改输入框内容。
  Shift-click (or Alt-click) a stage → toggles its done mark only.
- **质检标准页签** → 先点选若干标准，再点底部按钮，把「按所选标准复核」的请求写入输入框。
  Standards tab → select chips, then the footer button writes a review request for the selection.
- **新建课题** → 写入一份研究简报模板（主题、投资问题、股票池口径、时间窗、交付物），并清空进度标记。
  New topic → fills a research-brief template and resets progress marks.

安全边界 / Safety boundaries:

- 所有入口**只写入输入框，绝不自动发送**；在你自己按下发送之前，内容不会离开浏览器。
  Entries only fill the composer and **never send**. Nothing leaves the browser until you send it yourself.
- 进度标记只保存在本次会话的组件状态里，不落盘、不跨会话。
  Progress marks live in component state for the current session only — nothing persisted.
- 输入框正在生成或提交时点击会被拒绝并给出提示，不会打断当前回复。
  While the composer is busy, a click is refused with a notice instead of interrupting the reply.
- 在「插件 / Plugins」中关闭本 bundle，两块区域立即消失，不留残留。
  Turn the bundle off in Plugins to remove both regions.

## 为什么这样设计 / Why this shape

八条阶段指令刻意写得简短，只点名阶段与产出物，具体分析规范交给配套的 `industry-research`
技能（skill）。这样界面文案与方法论不会互相漂移、互相矛盾——插件负责「此刻该推进哪一步」，
技能负责「这一步具体怎么做」。

The eight stage prompts are deliberately thin: they name the stage and its output,
and leave the methodology to the companion `industry-research` skill. The UI says
*which step to advance*, the skill says *how to do it*, so the two can never drift
apart or contradict each other.

## 安装 / Install

需要 DeepSeek Harness `0.3.0-rc.5` 及以上（`engines.dsh: ^0.3.0-rc.5`）。

Requires DeepSeek Harness `0.3.0-rc.5` or a later `0.3.x`.

在 DSH 的「插件 / Plugins」页面从本地目录或 Git 仓库安装这个 bundle：

Install this bundle from a local checkout or from this Git repository in DSH's
Plugins page:

```bash
git clone https://github.com/sijie-yin/dsh-industry-research-workbench.git
```

然后把克隆出来的目录作为本地 bundle 安装并启用即可。安装后无需重启，输入框上下会立刻出现
阶段条与工作台面板。

Then add the cloned directory as a local bundle and enable it. No restart is
needed — the rail and the panel appear around the composer right away.

## 使用建议 / How to use it

1. 打开一个投研会话，点「新建课题」，把研究简报的空格填上后发送，让 Agent 先和你对齐口径。
   Start with **New topic**, fill in the brief, and send it so the agent locks scope with you first.
2. 依次点击阶段条上的阶段推进研究，每完成一个阶段就 Shift+点击打勾，看进度条走。
   Advance stage by stage; Shift-click to tick a stage off and watch the progress bar.
3. 中途要补数据，用「数据源」页签的现成检索指令；要换交付形态，用「交付物」页签。
   Use the Sources tab for ready-made retrieval prompts and Deliverables for output formats.
4. 出稿前切到「质检标准」，选中来源可溯 / 时点口径 / 共识差异 / 证伪条件 / 量化表达，一键写入复核请求。
   Before shipping, select the standards you care about and file one review request.

## 目录结构 / Layout

```
index.js            # Host 半：空实现（无 Host 能力）/ empty Host export
client.js           # Client 半：阶段条 + 面板 + 内置中英词条 / rail + panel + inline i18n
cordis.patch.yml    # bundle 插入项 / bundle patch
locale/{zh,en}.json # 插件市场展示元数据与词条 / inventory metadata & copy
docs/DETAIL.*.md    # 详情页单图文档 / single-image detail docs
docs/preview*.svg   # 功能示意图 / feature previews
icon.svg            # 图标 / icon
```

## License

MIT
