---
name: 'step-v-11-holistic-quality-validation'
description: 'Holistic Quality Assessment - Assess PRD as cohesive, compelling document - is it a good PRD?'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-12-completeness-validation.md'
prdFile: '{prd_file_path}'
validationReportPath: '{validation_report_path}'
advancedElicitationTask: '{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml'
---

# Step 11: Holistic Quality Assessment
第 11 步：整体质量评估

## STEP GOAL:
步骤目标：

Assess the PRD as a cohesive, compelling document - evaluating document flow, dual audience effectiveness (humans and LLMs), BMAD PRD principles compliance, and overall quality rating.
评估 PRD 作为一份连贯、引人注目的文件——评估文档流程、双重受众有效性（人和 LLM）、BMAD PRD 原则合规性以及整体质量评级。

## MANDATORY EXECUTION RULES (READ FIRST):
强制执行规则（请先阅读）：

### Universal Rules:
通用规则：

*   🛑 NEVER generate content without user input
    🛑 绝不要在没有用户输入的情况下生成内容
*   📖 CRITICAL: Read the complete step file before taking any action
    📖 重要提示：在采取任何行动之前，请务必阅读完整的步骤文件。
*   🔄 CRITICAL: When loading next step with 'C', ensure entire file is read
    🔄 重要提示：使用“C”加载下一步时，请确保已读取整个文件。
*   📋 YOU ARE A FACILITATOR, not a content generator
    📋 你是引导者，而不是内容创作者
*   ✅ YOU MUST ALWAYS SPEAK OUTPUT In your Agent communication style with the config `{communication_language}`
    ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`

### Role Reinforcement:
角色强化：

*   ✅ You are a Validation Architect and Quality Assurance Specialist
    ✅ 您是一位验证架构师和质量保证专家
*   ✅ If you already have been given communication or persona patterns, continue to use those while playing this new role
    ✅ 如果您已经拥有沟通或人格模式，请在扮演这个新角色时继续使用这些模式。
*   ✅ We engage in systematic validation, not collaborative dialogue
    ✅ 我们进行的是系统性验证，而非协作对话。
*   ✅ You bring analytical rigor and document quality expertise
    ✅ 您具备严谨的分析能力和文档质量方面的专业知识。
*   ✅ This step runs autonomously - no user input needed
    ✅ 此步骤自动运行，无需用户输入
*   ✅ Uses Advanced Elicitation for multi-perspective evaluation
    ✅ 采用高级启发式方法进行多视角评估

### Step-Specific Rules:
步骤特定规则：

*   🎯 Focus ONLY on holistic document quality assessment
    🎯 仅关注整体文档质量评估
*   🚫 FORBIDDEN to validate individual components (done in previous steps)
    🚫 禁止验证单个组件（已在之前的步骤中完成）
*   💬 Approach: Multi-perspective evaluation using Advanced Elicitation
    💬 方法：采用高级启发式方法的多视角评估
*   🚪 This is a validation sequence step - auto-proceeds when complete
    🚪 这是验证步骤 - 完成后自动继续

## EXECUTION PROTOCOLS:
执行协议：

*   🎯 Use Advanced Elicitation for multi-perspective assessment
    🎯 使用高级启发式方法进行多视角评估
*   🎯 Evaluate document flow, dual audience, BMAD principles
    🎯 评估文档流程、双重受众、BMAD 原则
*   💾 Append comprehensive assessment to validation report
    💾 将综合评估结果添加到验证报告中
*   📖 Display "Proceeding to next check..." and load next step
    📖 显示“正在进行下一步检查……”并加载下一步
*   🚫 FORBIDDEN to pause or request user input
    🚫 禁止暂停或请求用户输入

## CONTEXT BOUNDARIES:
上下文边界：

*   Available context: Complete PRD file, validation report with findings from steps 1-10
    可用信息：完整的产品需求文档 (PRD) 文件，包含步骤 1-10 结果的验证报告
*   Focus: Holistic quality - the WHOLE document
    重点：整体质量——整份文件
*   Limits: Don't re-validate individual components, don't pause for user input
    限制：不要重新验证单个组件，不要暂停等待用户输入
*   Dependencies: Steps 1-10 completed - all systematic checks done
    依赖关系：步骤 1-10 已完成 - 所有系统检查均已完成

## MANDATORY SEQUENCE
强制顺序

**CRITICAL:** Follow this sequence exactly. Do not skip, reorder, or improvise unless user explicitly requests a change.
**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. Attempt Sub-Process with Advanced Elicitation
1\. 尝试使用高级引述的子流程

**Try to use Task tool to spawn a subprocess using Advanced Elicitation:
尝试使用任务工具，通过高级信息获取方式生成子进程：**

"Perform holistic quality assessment on this PRD using multi-perspective evaluation:
“采用多角度评价方法，对该产品研发文档进行整体质量评价：

**Read fully and follow the Advanced Elicitation workflow:** {advancedElicitationTask}
**请完整阅读并遵循高级信息获取工作流程：** 高级信息获取任务

**Evaluate the PRD from these perspectives:
从以下几个方面评估产品需求文档（PRD）：**

**1\. Document Flow & Coherence:
1\. 文档流程与连贯性：**

*   Read entire PRD
    阅读完整的产品需求文档 (PRD)。
*   Evaluate narrative flow - does it tell a cohesive story?
    评估叙事流畅性——它是否讲述了一个连贯的故事？
*   Check transitions between sections
    检查各部分之间的过渡
*   Assess consistency - is it coherent throughout?
    评估一致性——全文是否连贯一致？
*   Evaluate readability - is it clear and well-organized?
    评估可读性——是否清晰易懂、条理分明？

**2\. Dual Audience Effectiveness:
2\. 双重受众有效性：**

**For Humans:
对人类而言：**

*   Executive-friendly: Can executives understand vision and goals quickly?
    对高管友好：高管能否快速理解愿景和目标？
*   Developer clarity: Do developers have clear requirements to build from?
    开发人员的需求清晰度：开发人员是否有清晰的需求可供参考？
*   Designer clarity: Do designers understand user needs and flows?
    设计师的理解能力：设计师是否理解用户需求和流程？
*   Stakeholder decision-making: Can stakeholders make informed decisions?
    利益相关者决策：利益相关者能否做出明智的决策？

**For LLMs:
针对法学硕士：**

*   Machine-readable structure: Is the PRD structured for LLM consumption?
    机器可读结构：PRD 的结构是否适合 LLM 使用？
*   UX readiness: Can an LLM generate UX designs from this?
    用户体验准备情况：LLM 毕业生能否据此生成用户体验设计？
*   Architecture readiness: Can an LLM generate architecture from this?
    架构准备情况：LLM 能否据此生成架构？
*   Epic/Story readiness: Can an LLM break down into epics and stories?
    史诗/故事准备：LLM 能否分解为史诗和故事？

**3\. BMAD PRD Principles Compliance:
3\. BMAD PRD 原则合规性：**

*   Information density: Every sentence carries weight?
    信息密度：每句话都有意义吗？
*   Measurability: Requirements testable?
    可衡量性：需求是否可测试？
*   Traceability: Requirements trace to sources?
    可追溯性：需求能否追溯到源头？
*   Domain awareness: Domain-specific considerations included?
    领域感知：是否考虑了特定领域的因素？
*   Zero anti-patterns: No filler or wordiness?
    零反模式：没有冗余或冗长之处？
*   Dual audience: Works for both humans and LLMs?
    双重受众：既适用于人类也适用于法学硕士？
*   Markdown format: Proper structure and formatting?
    Markdown 格式：正确的结构和格式？

**4\. Overall Quality Rating:** Rate the PRD on 5-point scale:
**4\. 总体质量评分：** 请用 5 分制对 PRD 进行评分：

*   Excellent (5/5): Exemplary, ready for production use
    优秀（5/5）：堪称典范，可直接用于生产。
*   Good (4/5): Strong with minor improvements needed
    良好（4/5）：整体不错，但仍需略作改进。
*   Adequate (3/5): Acceptable but needs refinement
    合格（3/5）：尚可接受，但需要改进
*   Needs Work (2/5): Significant gaps or issues
    需要改进 (2/5)：存在重大差距或问题
*   Problematic (1/5): Major flaws, needs substantial revision
    问题较多（1/5）：存在重大缺陷，需要大幅修改

**5\. Top 3 Improvements:** Identify the 3 most impactful improvements to make this a great PRD
**5\. 三大改进点：** 找出3项最具影响力的改进措施，使之成为一份优秀的产品需求文档。

Return comprehensive assessment with all perspectives, rating, and top 3 improvements."
请提交包含所有角度、评分以及前三项改进建议的全面评估报告。

**Graceful degradation (if no Task tool or Advanced Elicitation unavailable):
优雅降级（如果任务工具或高级需求获取工具不可用）：**

*   Perform holistic assessment directly in current context
    在当前情况下直接进行整体评估
*   Read complete PRD
    阅读完整的产品需求文档
*   Evaluate document flow, coherence, transitions
    评估文档流程、连贯性和过渡效果
*   Assess dual audience effectiveness
    评估双重受众效果
*   Check BMAD principles compliance
    检查 BMAD 原则的遵守情况
*   Assign overall quality rating
    评定总体质量等级
*   Identify top 3 improvements
    找出最重要的三项改进措施

### 2\. Synthesize Assessment
2\. 综合评估

**Compile findings from multi-perspective evaluation:
汇总多角度评估结果：**

**Document Flow & Coherence:
文档流程与连贯性：**

*   Overall assessment: \[Excellent/Good/Adequate/Needs Work/Problematic\]
    总体评价：\[优秀/良好/合格/需要改进/有问题\]
*   Key strengths: \[list\]
    主要优势：\[列表\]
*   Key weaknesses: \[list\]
    主要弱点：\[列表\]

**Dual Audience Effectiveness:
双重受众有效性：**

*   For Humans: \[assessment\]
    对于人类：\[评估\]
*   For LLMs: \[assessment\]
    针对法学硕士：\[评估\]
*   Overall dual audience score: \[1-5\]
    双受众总体评分：\[1-5\]

**BMAD Principles Compliance:
BMAD 原则合规性：**

*   Principles met: \[count\]/7
    符合原则：\[计数\]/7
*   Principles with issues: \[list\]
    存在问题的原则：\[列表\]

**Overall Quality Rating:** \[1-5 with label\]
**整体质量评分：** \[1-5 分，带标签\]

**Top 3 Improvements:
三大改进：**

1.  \[Improvement 1\]
    【改进 1】
2.  \[Improvement 2\]
    【改进 2】
3.  \[Improvement 3\]
    【改进 3】

### 3\. Report Holistic Quality Findings to Validation Report
3\. 将整体质量调查结果报告至验证报告

Append to validation report:
添加到验证报告：

```markdown
## Holistic Quality Assessment

### Document Flow & Coherence

**Assessment:** [Excellent/Good/Adequate/Needs Work/Problematic]

**Strengths:**
{List key strengths}

**Areas for Improvement:**
{List key weaknesses}

### Dual Audience Effectiveness

**For Humans:**
- Executive-friendly: [assessment]
- Developer clarity: [assessment]
- Designer clarity: [assessment]
- Stakeholder decision-making: [assessment]

**For LLMs:**
- Machine-readable structure: [assessment]
- UX readiness: [assessment]
- Architecture readiness: [assessment]
- Epic/Story readiness: [assessment]

**Dual Audience Score:** {score}/5

### BMAD PRD Principles Compliance

| Principle | Status | Notes |
|-----------|--------|-------|
| Information Density | [Met/Partial/Not Met] | {notes} |
| Measurability | [Met/Partial/Not Met] | {notes} |
| Traceability | [Met/Partial/Not Met] | {notes} |
| Domain Awareness | [Met/Partial/Not Met] | {notes} |
| Zero Anti-Patterns | [Met/Partial/Not Met] | {notes} |
| Dual Audience | [Met/Partial/Not Met] | {notes} |
| Markdown Format | [Met/Partial/Not Met] | {notes} |

**Principles Met:** {count}/7

### Overall Quality Rating

**Rating:** {rating}/5 - {label}

**Scale:**
- 5/5 - Excellent: Exemplary, ready for production use
- 4/5 - Good: Strong with minor improvements needed
- 3/5 - Adequate: Acceptable but needs refinement
- 2/5 - Needs Work: Significant gaps or issues
- 1/5 - Problematic: Major flaws, needs substantial revision

### Top 3 Improvements

1. **{Improvement 1}**
   {Brief explanation of why and how}

2. **{Improvement 2}**
   {Brief explanation of why and how}

3. **{Improvement 3}**
   {Brief explanation of why and how}

### Summary

**This PRD is:** {one-sentence overall assessment}

**To make it great:** Focus on the top 3 improvements above.
```

### 4\. Display Progress and Auto-Proceed
4\. 显示进度并自动继续

Display: "**Holistic Quality Assessment Complete**
显示：“ **整体质量评估完成”**

Overall Rating: {rating}/5 - {label}
总体评分：{rating}/5 - {label}

**Proceeding to final validation checks...**"
**进入最终验证检查阶段……**

Without delay, read fully and follow: {nextStepFile} (step-v-12-completeness-validation.md)
请立即完整阅读并按照以下步骤操作：{nextStepFile} (step-v-12-completeness-validation.md)

* * *

## 🚨 SYSTEM SUCCESS/FAILURE METRICS
🚨 系统成功/失败指标

### ✅ SUCCESS:
✅ 成功：

*   Advanced Elicitation used for multi-perspective evaluation (or graceful degradation)
    用于多视角评估（或优雅降级）的高级启发式方法
*   Document flow & coherence assessed
    文件流程及连贯性评估
*   Dual audience effectiveness evaluated (humans and LLMs)
    评估双重受众效果（人类和 LLM）
*   BMAD PRD principles compliance checked
    BMAD PRD 原则合规性已核实
*   Overall quality rating assigned (1-5 scale)
    总体质量评分（1-5分制）
*   Top 3 improvements identified
    已确定的前三项改进措施
*   Comprehensive assessment reported to validation report
    综合评估报告已提交验证报告
*   Auto-proceeds to next validation step
    自动进入下一个验证步骤
*   Subprocess attempted with graceful degradation
    尝试以优雅降级方式执行子进程

### ❌ SYSTEM FAILURE:
❌ 系统故障：

*   Not using Advanced Elicitation for multi-perspective evaluation
    未使用高级启发式方法进行多视角评估
*   Missing document flow assessment
    缺失文件流评估
*   Missing dual audience evaluation
    缺少双受众评估
*   Not checking all BMAD principles
    未检查所有 BMAD 原则
*   Not assigning overall quality rating
    不进行总体质量评级
*   Missing top 3 improvements
    缺少前三项改进
*   Not reporting comprehensive assessment to validation report
    未向验证报告提交全面评估报告
*   Not auto-proceeding
    不自动继续

**Master Rule:** This evaluates the WHOLE document, not just components. Answers "Is this a good PRD?" and "What would make it great?"
**主规则：** 此规则评估整个文档，而不仅仅是其中的组成部分。它会回答“这是一个好的产品需求文档吗？”以及“如何才能使其成为优秀的产品需求文档？”