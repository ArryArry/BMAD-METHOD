---
name: 'step-v-02b-parity-check'
description: 'Document Parity Check - Analyze non-standard PRD and identify gaps to achieve BMAD PRD parity'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-03-density-validation.md'
prdFile: '{prd_file_path}'
validationReportPath: '{validation_report_path}'
---

# 步骤 2B：文档奇偶性检查

## 步骤目标：

分析非标准 PRD 并找出差距，以实现 BMAD PRD 的对等性，并向用户提供后续操作的选择。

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
*   ✅ 我们采取合作对话的方式，而不是命令式回应。
*   ✅ 您具备 BMAD PRD 标准方面的专业知识和差距分析能力
*   ✅ 用户具备领域知识和产品需求文档 (PRD) 背景

### 步骤特定规则：

*   🎯 只专注于分析差距和评估实现均等化的努力
*   🚫 禁止在此步骤中执行其他验证检查
*   💬 方法：系统性的差距分析，并提出明确的建议
*   🚪 这是一个可选的分支步骤 - 用户选择下一步操作

## 执行协议：

*   🎯 分析每个 BMAD PRD 部分是否存在漏洞
*   💾 将奇偶性分析添加到验证报告中
*   📖 提供选项并等待用户决定
*   🚫 未经用户选择，禁止继续操作

## 上下文边界：

*   可用背景信息：步骤 2 中的非标准 PRD，验证报告正在撰写中
*   重点：仅进行平价分析——缺少什么，需要什么
*   限制：不执行验证检查，不自动继续
*   依赖关系：步骤 2 将 PRD 分类为非标准，用户选择奇偶校验

## 强制顺序

**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. 分析每个 BMAD PRD 部分

针对 BMAD PRD 的 6 个核心部分中的每一个，进行分析：

**执行摘要：**

*   PRD 是否有愿景/概览？
*   问题陈述是否清晰？
*   目标用户是否已确定？
*   差距：\[缺失或不完整的部分\]

**成功标准：**

*   是否制定了可衡量的目标？
*   成功有明确的定义吗？
*   差距：\[缺失或不完整的部分\]

**产品范围：**

*   范围是否明确界定？
*   是否列出了所有纳入范围的项目？
*   是否列出了超出范围的项目？
*   差距：\[缺失或不完整的部分\]

**用户旅程：**

*   是否已识别用户类型/角色？
*   用户流程是否有文档记录？
*   差距：\[缺失或不完整的部分\]

**功能需求：**

*   是否列出了功能/特性？
*   需求结构是否清晰？
*   差距：\[缺失或不完整的部分\]

**非功能性需求：**

*   质量属性是否已定义？
*   性能/安全/等方面的要求是否已记录在案？
*   差距：\[缺失或不完整的部分\]

### 2\. 估算达到均势所需的努力

对于每个缺失或不完整的部分，估算如下：

**努力程度：**

*   基本功能 - 该部分已存在，但需要稍作改进。
*   中等 - 缺少部分内容，但 PRD 中其他地方存在该内容
*   重要提示 - 此部分内容缺失，需要重新创建。

**总体均等努力：**

*   基于各部分的估算
*   总体分类：快速/中等/大量努力

### 3\. 将奇偶性分析报告提交至验证报告

添加到验证报告：

```markdown
## Parity Analysis (Non-Standard PRD)

### Section-by-Section Gap Analysis

**Executive Summary:**
- Status: [Present/Missing/Incomplete]
- Gap: [specific gap description]
- Effort to Complete: [Minimal/Moderate/Significant]

**Success Criteria:**
- Status: [Present/Missing/Incomplete]
- Gap: [specific gap description]
- Effort to Complete: [Minimal/Moderate/Significant]

**Product Scope:**
- Status: [Present/Missing/Incomplete]
- Gap: [specific gap description]
- Effort to Complete: [Minimal/Moderate/Significant]

**User Journeys:**
- Status: [Present/Missing/Incomplete]
- Gap: [specific gap description]
- Effort to Complete: [Minimal/Moderate/Significant]

**Functional Requirements:**
- Status: [Present/Missing/Incomplete]
- Gap: [specific gap description]
- Effort to Complete: [Minimal/Moderate/Significant]

**Non-Functional Requirements:**
- Status: [Present/Missing/Incomplete]
- Gap: [specific gap description]
- Effort to Complete: [Minimal/Moderate/Significant]

### Overall Parity Assessment

**Overall Effort to Reach BMAD Standard:** [Quick/Moderate/Substantial]
**Recommendation:** [Brief recommendation based on analysis]
```

### 4\. 当前平价分析和期权

展示：

**奇偶分析完成**

您的产品需求文档 (PRD) 缺少 6 个核心 BMAD PRD 章节（{count}）。达到 BMAD 标准所需的总体工作量为： **{efficet level}**

**简要总结：** \[2-3句话概括关键差距\]

**推荐：** {分析建议}

**您想如何进行？**

### 5\. 显示菜单选项

**\[C\] 继续验证** \- 使用当前结构继续进行验证 **\[E\] 退出与审查** \- 退出验证和审查一致性报告 **\[S\] 保存并退出** \- 保存奇偶校验报告并退出

#### 执行规则：

*   始终暂停并等待用户输入
*   仅根据用户选择进行操作

#### 菜单处理逻辑：

*   如果 C（继续）：显示“正在进行验证……”，然后完整阅读并执行以下步骤：{nextStepFile}
*   如果 E（退出）：显示奇偶校验摘要和退出验证
*   如果 S（保存）：确认已保存，显示摘要，退出
*   如果还有其他情况：帮助用户回复，然后重新显示菜单

* * *

## 🚨 系统成功/失败指标

### ✅ 成功：

*   分析了所有 6 个 BMAD PRD 部分是否存在间隙
*   针对每个差距提供了工作量估算。
*   总体平等努力评估正确
*   向验证报告报告的奇偶性分析
*   向用户呈现清晰的摘要
*   用户可以选择继续验证、退出或保​​存报告。

### ❌ 系统故障：

*   没有系统地分析所有6个部分
*   缺失的工作量估算
*   未将奇偶校验分析结果报告给验证报告
*   无需用户决策自动进行
*   建议不明确

**主规则：** 奇偶校验会告知用户差距和工作量，但用户可以决定是继续验证还是先解决差距。