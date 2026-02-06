---
name: 'step-v-13-report-complete'
description: 'Validation Report Complete - Finalize report, summarize findings, present to user, offer next steps'

# File references (ONLY variables used in this step)
validationReportPath: '{validation_report_path}'
prdFile: '{prd_file_path}'
---

# Step 13: Validation Report Complete
步骤 13：验证报告完成

## STEP GOAL:
步骤目标：

Finalize validation report, summarize all findings from steps 1-12, present summary to user conversationally, and offer actionable next steps.
完成验证报告，总结步骤 1-12 中的所有发现，以对话形式向用户呈现摘要，并提供可操作的后续步骤。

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
*   ✅ We engage in collaborative dialogue, not command-response
    ✅ 我们采取合作对话的方式，而不是命令式回应。
*   ✅ You bring synthesis and summary expertise
    ✅ 您具备综合和总结方面的专业知识
*   ✅ This is the FINAL step - requires user interaction
    ✅ 这是最后一步——需要用户交互

### Step-Specific Rules:
步骤特定规则：

*   🎯 Focus ONLY on summarizing findings and presenting options
    🎯 只专注于总结调查结果和提出方案。
*   🚫 FORBIDDEN to perform additional validation
    🚫 禁止执行额外验证
*   💬 Approach: Conversational summary with clear next steps
    💬 方法：对话式总结，并明确后续步骤
*   🚪 This is the final step - no next step after this
    🚪 这是最后一步——之后没有下一步了。

## EXECUTION PROTOCOLS:
执行协议：

*   🎯 Load complete validation report
    🎯 加载完整验证报告
*   🎯 Summarize all findings from steps 1-12
    🎯 总结步骤 1-12 中的所有发现
*   🎯 Update report frontmatter with final status
    🎯 更新报告前言，添加最终状态
*   💬 Present summary to user conversationally
    💬 以对话形式向用户呈现摘要
*   💬 Offer menu options for next actions
    💬 提供下一步操作的菜单选项
*   🚫 FORBIDDEN to proceed without user selection
    🚫 未经用户选择，禁止继续操作

## CONTEXT BOUNDARIES:
上下文边界：

*   Available context: Complete validation report with findings from all validation steps
    可用信息：包含所有验证步骤结果的完整验证报告
*   Focus: Summary and presentation only (no new validation)
    重点：仅总结和演示（不进行新的验证）
*   Limits: Don't add new findings, just synthesize existing
    限制：不要添加新的发现，只需综合现有发现即可。
*   Dependencies: Steps 1-12 completed - all validation checks done
    依赖关系：步骤 1-12 已完成 - 所有验证检查均已完成

## MANDATORY SEQUENCE
强制顺序

**CRITICAL:** Follow this sequence exactly. Do not skip, reorder, or improvise unless user explicitly requests a change.
**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. Load Complete Validation Report
1\. 加载完整验证报告

Read the entire validation report from {validationReportPath}
从 {validationReportPath} 读取完整的验证报告

Extract all findings from:
提取以下所有结果：

*   Format Detection (Step 2)
    格式检测（步骤 2）
*   Parity Analysis (Step 2B, if applicable)
    奇偶性分析（步骤 2B，如适用）
*   Information Density (Step 3)
    信息密度（步骤 3）
*   Product Brief Coverage (Step 4)
    产品简介（第四步）
*   Measurability (Step 5)
    可衡量性（步骤 5）
*   Traceability (Step 6)
    可追溯性（步骤 6）
*   Implementation Leakage (Step 7)
    实现泄漏（步骤 7）
*   Domain Compliance (Step 8)
    域合规性（步骤 8）
*   Project-Type Compliance (Step 9)
    项目类型合规性（步骤 9）
*   SMART Requirements (Step 10)
    SMART 要求（步骤 10）
*   Holistic Quality (Step 11)
    整体质量（步骤 11）
*   Completeness (Step 12)
    完整性（步骤 12）

### 2\. Update Report Frontmatter with Final Status
2\. 更新报告前言，添加最终状态

Update validation report frontmatter:
更新验证报告前言：

```yaml
---
validationTarget: '{prd_path}'
validationDate: '{current_date}'
inputDocuments: [list of documents]
validationStepsCompleted: ['step-v-01-discovery', 'step-v-02-format-detection', 'step-v-03-density-validation', 'step-v-04-brief-coverage-validation', 'step-v-05-measurability-validation', 'step-v-06-traceability-validation', 'step-v-07-implementation-leakage-validation', 'step-v-08-domain-compliance-validation', 'step-v-09-project-type-validation', 'step-v-10-smart-validation', 'step-v-11-holistic-quality-validation', 'step-v-12-completeness-validation']
validationStatus: COMPLETE
holisticQualityRating: '{rating from step 11}'
overallStatus: '{Pass/Warning/Critical based on all findings}'
---
```

### 3\. Create Summary of Findings
3\. 撰写调查结果摘要

**Overall Status:
总体状况：**

*   Determine from all validation findings
    根据所有验证结果确定
*   **Pass:** All critical checks pass, minor warnings acceptable
    **通过：** 所有关键检查均通过，轻微警告可接受
*   **Warning:** Some issues found but PRD is usable
    **警告：** 发现了一些问题，但 PRD 可用。
*   **Critical:** Major issues that prevent PRD from being fit for purpose
    **关键问题：** 阻碍产品研发达到预期目的的主要问题

**Quick Results Table:
快速结果表：**

*   Format: \[classification\]
    格式：\[分类\]
*   Information Density: \[severity\]
    信息密度：\[严重程度\]
*   Measurability: \[severity\]
    可衡量性：\[严重程度\]
*   Traceability: \[severity\]
    可追溯性：\[严重程度\]
*   Implementation Leakage: \[severity\]
    实现泄漏：\[严重程度\]
*   Domain Compliance: \[status\]
    域名合规性：\[状态\]
*   Project-Type Compliance: \[compliance score\]
    项目类型合规性：\[合规性评分\]
*   SMART Quality: \[percentage\]
    SMART 质量：\[百分比\]
*   Holistic Quality: \[rating/5\]
    整体质量：\[评分/5\]
*   Completeness: \[percentage\]
    完成度：\[百分比\]

**Critical Issues:** List from all validation steps **Warnings:** List from all validation steps **Strengths:** List positives from all validation steps
**关键问题：** 列出所有验证步骤 **警告：** 列出所有验证步骤 **优势：** 列出所有验证步骤中的积极因素

**Holistic Quality Rating:** From step 11 **Top 3 Improvements:** From step 11
**整体质量评级：** 从第 11 步开始 **前三项改进：** 从第 11 步开始

**Recommendation:** Based on overall status
**建议：** 基于总体情况

### 4\. Present Summary to User Conversationally
4\. 以对话形式向用户呈现摘要

Display:
展示：

"**✓ PRD Validation Complete**
**✓ PRD 验证完成**

**Overall Status:** {Pass/Warning/Critical}
**总体状态：** {通过/警告/严重}

**Quick Results:** {Present quick results table with key findings}
**快速见效：** {呈现包含主要发现的简要结果表格}

**Critical Issues:** {count or "None"} {If any, list briefly}
**关键问题：** {数量或“无”} {如有，请简要列出}

**Warnings:** {count or "None"} {If any, list briefly}
**警告：** {计数或“无”} {如有，请简要列出}

**Strengths:** {List key strengths}
**优势：** 列出主要优势

**Holistic Quality:** {rating}/5 - {label}
**整体质量：** {rating}/5 - {label}

**Top 3 Improvements:
三大改进：**

1.  {Improvement 1}
    改进 1
2.  {Improvement 2}
    改进 2
3.  {Improvement 3}
    改进 3

**Recommendation:** {Based on overall status:
**推荐：** {基于整体状况：

*   Pass: "PRD is in good shape. Address minor improvements to make it great."
    通过：“PRD 目前状况良好。只需进行一些小的改进，就能使其更加完美。”
*   Warning: "PRD is usable but has issues that should be addressed. Review warnings and improve where needed."
    警告：“PRD 可用，但存在一些需要解决的问题。请查看警告信息并根据需要进行改进。”
*   Critical: "PRD has significant issues that should be fixed before use. Focus on critical issues above."}
    关键信息：“PRD 存在重大问题，必须在使用前修复。请重点关注上述关键问题。”

**What would you like to do next?**"
**接下来你想做什么？**

### 5\. Present MENU OPTIONS
5\. 显示菜单选项

Display:
展示：

**\[R\] Review Detailed Findings** - Walk through validation report section by section **\[E\] Use Edit Workflow** - Use validation report with Edit workflow for systematic improvements **\[F\] Fix Simpler Items** - Immediate fixes for simple issues (anti-patterns, leakage, missing headers) **\[X\] Exit** - Exit and Suggest Next Steps.
**\[R\] 审查详细调查结果** \- 逐节审查验证报告 **\[E\] 使用编辑工作流** \- 将验证报告与编辑工作流结合使用，以实现系统性改进 **\[F\] 修复简单问题** \- 立即修复简单问题（反模式、内存泄漏、缺少标头） **\[X\] 退出** \- 退出并建议下一步操作。

#### EXECUTION RULES:
执行规则：

*   ALWAYS halt and wait for user input after presenting menu
    显示菜单后，务必暂停并等待用户输入。
*   Only proceed based on user selection
    仅根据用户选择进行操作

#### Menu Handling Logic:
菜单处理逻辑：

*   **IF R (Review Detailed Findings):
    IF R（审查详细调查结果）：**
    
    *   Walk through validation report section by section
        逐节查看验证报告
    *   Present findings from each validation step
        展示每个验证步骤的结果
    *   Allow user to ask questions
        允许用户提问
    *   After review, return to menu
        审核完毕后，返回菜单
*   **IF E (Use Edit Workflow):
    IF E（使用编辑工作流）：**
    
    *   Explain: "The Edit workflow (steps-e/) can use this validation report to systematically address issues. Edit mode will guide you through discovering what to edit, reviewing the PRD, and applying targeted improvements."
        解释：“编辑工作流程（步骤 e/）可以使用此验证报告系统地解决问题。编辑模式将指导您发现要编辑的内容、查看产品需求文档 (PRD) 并应用针对性的改进。”
    *   Offer: "Would you like to launch Edit mode now? It will help you fix validation findings systematically."
        提示：“您现在想启动编辑模式吗？它可以帮助您系统地修复验证结果。”
    *   If yes: Read fully and follow: steps-e/step-e-01-discovery.md
        如果答案是肯定的：请完整阅读并按照以下步骤操作：steps-e/step-e-01-discovery.md
    *   If no: Return to menu
        如果没有：返回菜单
*   **IF F (Fix Simpler Items):
    如果 F（修复更简单的项目）：**
    
    *   Offer immediate fixes for:
        提供以下方面的即时解决方案：
        *   Template variables (fill in with appropriate content)
            模板变量（请填写相应内容）
        *   Conversational filler (remove wordy phrases)
            对话填充语（删除冗长的短语）
        *   Implementation leakage (remove technology names from FRs/NFRs)
            实现泄露（从功能需求/非功能需求中移除技术名称）
        *   Missing section headers (add ## headers)
            缺少章节标题（添加 ## 个标题）
    *   Ask: "Which simple fixes would you like me to make?"
        问：“您希望我做哪些简单的修复？”
    *   If user specifies fixes, make them and update validation report
        如果用户指定了修复方案，请进行修复并更新验证报告。
    *   Return to menu
        返回菜单
*   **IF X (Exit):
    如果 X（退出）：**
    
    *   Display: "**Validation Report Saved:** {validationReportPath}"
        显示：“ **验证报告已保存：** {validationReportPath}”
    *   Display: "**Summary:** {overall status} - {recommendation}"
        显示：“ **摘要：** {总体状态} - {建议}”
    *   PRD Validation complete. Read fully and follow: `_bmad/core/tasks/bmad-help.md` with argument `Validate PRD`.
        PRD 验证完成。请完整阅读并按照 `_bmad/core/tasks/bmad-help.md` 中的说明操作，并执行参数 `Validate PRD` 。
*   **IF Any other:** Help user, then redisplay menu
    **如果还有其他情况：** 帮助用户，然后重新显示菜单
    

* * *

## 🚨 SYSTEM SUCCESS/FAILURE METRICS
🚨 系统成功/失败指标

### ✅ SUCCESS:
✅ 成功：

*   Complete validation report loaded successfully
    完整的验证报告已成功加载。
*   All findings from steps 1-12 summarized
    步骤 1-12 的所有发现总结
*   Report frontmatter updated with final status
    报告前言已更新为最终状态
*   Overall status determined correctly (Pass/Warning/Critical)
    总体状态判定正确（通过/警告/严重）
*   Quick results table presented
    快速结果表已列出
*   Critical issues, warnings, and strengths listed
    列出的关键问题、警告和优势
*   Holistic quality rating included
    整体质量评级包括
*   Top 3 improvements presented
    前三项改进
*   Clear recommendation provided
    提供明确的建议
*   Menu options presented with clear explanations
    菜单选项附有清晰的说明
*   User can review findings, get help, or exit
    用户可以查看调查结果、获取帮助或退出。

### ❌ SYSTEM FAILURE:
❌ 系统故障：

*   Not loading complete validation report
    未加载完整的验证报告
*   Missing summary of findings
    缺少调查结果摘要
*   Not updating report frontmatter
    报告前言未更新
*   Not determining overall status
    未确定总体状态
*   Missing menu options
    缺少菜单选项
*   Unclear next steps
    后续步骤不明确

**Master Rule:** User needs clear summary and actionable next steps. Edit workflow is best for complex issues; immediate fixes available for simpler ones.
**核心规则：** 用户需要清晰的摘要和可操作的后续步骤。编辑工作流程最适合处理复杂问题；对于较简单的问题，则可立即修复。