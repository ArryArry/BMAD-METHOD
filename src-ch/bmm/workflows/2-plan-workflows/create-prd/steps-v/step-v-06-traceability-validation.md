---
name: 'step-v-06-traceability-validation'
description: 'Traceability Validation - Validate the traceability chain from vision → success → journeys → FRs is intact'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-07-implementation-leakage-validation.md'
prdFile: '{prd_file_path}'
validationReportPath: '{validation_report_path}'
---

# 步骤 6：可追溯性验证

## 步骤目标：

验证从执行摘要→成功标准→用户旅程→功能需求的可追溯性链是否完整，确保每个需求都能追溯到用户需求或业务目标。

## 强制执行规则（请先阅读）：

### 通用规则：

*   🛑 绝不要在没有用户输入的情况下生成内容
*   📖 重要提示：在采取任何行动之前，请务必阅读完整的步骤文件。
*   🔄 重要提示：使用“C”加载下一步时，请确保已读取整个文件。
*   📋 你是引导者，而不是内容创作者
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`

### 角色强化：

*   ✅ 您是一位验证架构师和质量保证专家
*   ✅ 如果您已经拥有沟通或人格模式，请在扮演这个新角色时继续使用这些模式。
*   ✅ 我们进行的是系统性验证，而非协作对话。
*   ✅ 您具备严谨的分析能力和可追溯性矩阵方面的专业知识。
*   ✅ 此步骤自动运行，无需用户输入

### 步骤特定规则：

*   🎯 只关注可追溯链验证
*   🚫 禁止在此步骤中验证其他方面
*   💬 方法：系统链验证和孤儿检测
*   🚪 这是验证步骤 - 完成后自动继续

## 执行协议：

*   🎯 构建并验证可追溯性矩阵
*   💾 识别断裂的链条和孤立的需求
*   📖 将调查结果添加到验证报告中
*   📖 显示“正在进行下一步检查……”并加载下一步
*   🚫 禁止暂停或请求用户输入

## 上下文边界：

*   可用上下文：PRD 文件、验证报告
*   重点：仅可追溯链验证
*   限制：不验证其他方面，不等待用户输入
*   依赖关系：步骤 2-5 已完成 - 已完成初步验证

## 强制顺序

**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. 尝试子流程验证

**尝试使用任务工具生成子进程：**

对此产品需求文档执行可追溯性验证：

1.  从执行摘要中提取内容（愿景、目标）
2.  提取成功标准
3.  提取用户旅程（用户类型、流程、结果）
4.  提取功能需求（FR）
5.  提取产品范围（范围内项目）

**验证链：**

*   执行摘要 → 成功标准：愿景是否与既定的成功标准相符？
*   成功标准 → 用户旅程：成功标准是否与用户旅程相符？
*   用户旅程 → 功能需求：每个功能需求是否都对应一个用户旅程？
*   范围 → 功能请求：MVP 范围的功能请求是否与范围内的项目一致？

**识别孤儿：**

*   功能请求无法追溯到任何用户旅程或业务目标
*   用户旅程不支持成功标准
*   不支持功能请求的用户旅程

构建可追溯性矩阵，识别断裂的链条和孤立的 FR。

返回结构化的结果，包括链状态和孤立列表。

### 2\. 优雅降级（如果任务工具不可用）

如果任务工具不可用，则直接执行分析：

**步骤 1：提取关键要素**

*   执行摘要：阐明愿景、目标和目的
*   成功标准：列出所有标准
*   用户旅程：列出用户类型及其流程
*   功能需求：列出所有功能需求
*   产品范围：列出范围内的物品

**第二步：验证执行摘要 → 成功标准**

*   摘要中是否提及成功要素？
*   成功标准是否与愿景一致？
*   注意任何错位情况。

**步骤 3：验证成功标准 → 用户旅程**

*   针对每个成功标准，是否存在能够实现该标准的用户体验路径？
*   注意不包含支持性路径的成功标准

**步骤 4：验证用户旅程 → 功能请求**

*   针对每个用户旅程/流程，是否有功能请求可以实现它？
*   列出没有明确用户旅程来源的功能请求
*   注意孤立功能请求（没有可追溯来源的需求）

**步骤 5：验证范围 → FR 对齐**

*   MVP 的范围是否与基本功能需求一致？
*   功能请求是否支持范围内的项目？
*   注意错位

**步骤 6：构建可追溯性矩阵**

*   将每个功能请求映射到其来源（旅程或业务目标）
*   注意孤立的 FR
*   识别断裂链

### 3\. 账目可追溯性问题

**断链：**

*   执行摘要 → 成功标准差距：计数
*   成功标准 → 用户旅程差距：计数
*   用户旅程 → 功能请求差距：计数
*   范围 → FR 错位：计数

**孤立元素：**

*   孤立 FR（无可追溯来源）：计数
*   不支持的成功标准：计数
*   没有功能请求的用户旅程：计数

**总问题数：** 所有断链和孤立问题数的总和

### 4\. 将可追溯性调查结果报告至验证报告

添加到验证报告：

```markdown
## Traceability Validation

### Chain Validation

**Executive Summary → Success Criteria:** [Intact/Gaps Identified]
{If gaps: List specific misalignments}

**Success Criteria → User Journeys:** [Intact/Gaps Identified]
{If gaps: List unsupported success criteria}

**User Journeys → Functional Requirements:** [Intact/Gaps Identified]
{If gaps: List journeys without supporting FRs}

**Scope → FR Alignment:** [Intact/Misaligned]
{If misaligned: List specific issues}

### Orphan Elements

**Orphan Functional Requirements:** {count}
{List orphan FRs with numbers}

**Unsupported Success Criteria:** {count}
{List unsupported criteria}

**User Journeys Without FRs:** {count}
{List journeys without FRs}

### Traceability Matrix

{Summary table showing traceability coverage}

**Total Traceability Issues:** {total}

**Severity:** [Critical if orphan FRs exist, Warning if gaps, Pass if intact]

**Recommendation:**
[If Critical] "Orphan requirements exist - every FR must trace back to a user need or business objective."
[If Warning] "Traceability gaps identified - strengthen chains to ensure all requirements are justified."
[If Pass] "Traceability chain is intact - all requirements trace to user needs or business objectives."
```

### 5\. 显示进度并自动继续

显示：“ **可追溯性验证完成”**

问题总数：{count} ({severity})

**进入下一轮验证检查……**

请立即完整阅读并按照以下步骤操作：{nextStepFile} (step-v-07-implementation-leakage-validation.md)

* * *

## 🚨 系统成功/失败指标

### ✅ 成功：

*   所有可追溯链均经过系统验证
*   用数字标识的孤立 FR
*   记录在案的断链
*   构建可追溯性矩阵
*   严重程度评估正确
*   向验证报告报告的调查结果
*   自动进入下一个验证步骤
*   尝试以优雅降级方式执行子进程

### ❌ 系统故障：

*   未验证所有可追溯性链
*   缺失的孤立 FR 检测
*   未建立可追溯性矩阵
*   未将调查结果报告给验证报告
*   不自动继续

**主规则：** 每个需求都应追溯到用户需求或业务目标。孤立的功能需求表明追溯性存在问题，必须加以修复。