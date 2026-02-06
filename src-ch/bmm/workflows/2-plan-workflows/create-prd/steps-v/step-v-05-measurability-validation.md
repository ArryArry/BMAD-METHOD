---
name: 'step-v-05-measurability-validation'
description: 'Measurability Validation - Validate that all requirements (FRs and NFRs) are measurable and testable'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-06-traceability-validation.md'
prdFile: '{prd_file_path}'
validationReportPath: '{validation_report_path}'
---

# 第五步：可测量性验证

## 步骤目标：

验证所有功能需求（FR）和非功能需求（NFR）是否可衡量、可测试，并遵循正确的格式，而无需实现细节。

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
*   ✅ 您具备严谨的分析能力和需求工程专业知识。
*   ✅ 此步骤自动运行，无需用户输入

### 步骤特定规则：

*   🎯 仅关注 FR 和 NFR 的可测量性
*   🚫 禁止在此步骤中验证其他方面
*   💬 方法：系统化的需求逐一分析
*   🚪 这是验证步骤 - 完成后自动继续

## 执行协议：

*   🎯 从产品研发数据中提取所有阻燃剂和非阻燃剂
*   💾 验证每项指标的可衡量性和格式。
*   📖 将调查结果添加到验证报告中
*   📖 显示“正在进行下一步检查……”并加载下一步
*   🚫 禁止暂停或请求用户输入

## 上下文边界：

*   可用上下文：PRD 文件、验证报告
*   重点：仅 FR 和 NFR 的可测量性
*   限制：不验证其他方面，不等待用户输入
*   依赖关系：步骤 2-4 已完成 - 已完成初始验证检查

## 强制顺序

**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. 尝试子流程验证

**尝试使用任务工具生成子进程：**

对该产品需求文档进行可测量性验证：

**功能需求（FR）：**

1.  从功能需求部分提取所有功能需求
2.  检查每个功能请求是否包含以下内容：
    *   “\[Actor\] 可以 \[capability\]”格式合规性
    *   不使用主观形容词（容易、快速、简单、直观等）
    *   不使用模糊的量词（多个、几个、一些、许多等）
    *   不提供实现细节（技术名称、库名称、数据结构，除非与功能相关）。
3.  文件违规记录（附行号）

**非功能性需求（NFR）：**

1.  从非功能性需求部分提取所有非功能性需求。
2.  检查每个 NFR 是否包含以下内容：
    *   具体指标及其测量方法
    *   模板合规性（标准、指标、测量方法、上下文）
    *   包含背景信息（为什么这很重要，它会影响哪些人）
3.  文件违规记录（附行号）

返回结构化的调查结果，包括违规次数和示例。

### 2\. 优雅降级（如果任务工具不可用）

如果任务工具不可用，则直接执行分析：

**功能需求分析：**

提取所有功能请求并逐一检查：

**格式合规性：**

*   它是否遵循“\[Actor\] can \[capability\]”模式？
*   演员的定义是否明确？
*   能力是否可操作、可测试？

**不使用主观形容词：**

*   扫描关键词：简单、快速、易用、直观、用户友好、响应迅速、高效（不含指标）
*   注意行号

**不使用模糊的量词：**

*   扫描关键词：多个、几个、一些、许多、少数、各种各样的、数量
*   注意行号

**没有具体实施细节：**

*   扫描以下内容：React、Vue、Angular、PostgreSQL、MongoDB、AWS、Docker、Kubernetes、Redux 等。
*   除非与功能相关（例如，“API 使用者可以访问……”）
*   注意行号

**非功能性需求分析：**

提取所有非功能需求并逐一检查：

**具体指标：**

*   是否有可衡量的标准？（例如，“响应时间<200毫秒”，而不是“快速响应”）
*   这可以测量或测试吗？

**模板合规性：**

*   标准已定义？
*   指定了指标吗？
*   测量方法是否包含在内？
*   是否提供了背景信息？

### 3\. 计数违规

**FR 违规：**

*   格式违规次数：
*   主观形容词：可数
*   模糊量词：计数
*   实现泄漏：计数
*   FR 违规总数：总计

**NFR 违规：**

*   缺失指标：计数
*   不完整的模板：计数
*   缺少上下文：计数
*   NFR 违规总数：总计

**违规总数：** FR 违规 + NFR 违规

### 4\. 将可测量性调查结果报告至验证报告

添加到验证报告：

```markdown
## Measurability Validation

### Functional Requirements

**Total FRs Analyzed:** {count}

**Format Violations:** {count}
[If violations exist, list examples with line numbers]

**Subjective Adjectives Found:** {count}
[If found, list examples with line numbers]

**Vague Quantifiers Found:** {count}
[If found, list examples with line numbers]

**Implementation Leakage:** {count}
[If found, list examples with line numbers]

**FR Violations Total:** {total}

### Non-Functional Requirements

**Total NFRs Analyzed:** {count}

**Missing Metrics:** {count}
[If missing, list examples with line numbers]

**Incomplete Template:** {count}
[If incomplete, list examples with line numbers]

**Missing Context:** {count}
[If missing, list examples with line numbers]

**NFR Violations Total:** {total}

### Overall Assessment

**Total Requirements:** {FRs + NFRs}
**Total Violations:** {FR violations + NFR violations}

**Severity:** [Critical if >10 violations, Warning if 5-10, Pass if <5]

**Recommendation:**
[If Critical] "Many requirements are not measurable or testable. Requirements must be revised to be testable for downstream work."
[If Warning] "Some requirements need refinement for measurability. Focus on violating requirements above."
[If Pass] "Requirements demonstrate good measurability with minimal issues."
```

### 5\. 显示进度并自动继续

显示：“ **可测量性验证完成”**

违规总数：{count}（{severity}）

**进入下一轮验证检查……**

请立即完整阅读并按照以下步骤操作：{nextStepFile} (step-v-06-traceability-validation.md)

* * *

## 🚨 系统成功/失败指标

### ✅ 成功：

*   提取并分析所有 FR 的可测量性
*   提取并分析所有非功能需求的可测量性
*   违规行为以行号记录
*   严重程度评估正确
*   向验证报告报告的调查结果
*   自动进入下一个验证步骤
*   尝试以优雅降级方式执行子进程

### ❌ 系统故障：

*   未分析所有 FR 和 NFR
*   违规行为缺少行号
*   未将调查结果报告给验证报告
*   未评估严重程度
*   不自动继续

**主规则：** 需求必须可测试才有用。验证每个需求的可衡量性，记录违规情况，并自动继续执行。