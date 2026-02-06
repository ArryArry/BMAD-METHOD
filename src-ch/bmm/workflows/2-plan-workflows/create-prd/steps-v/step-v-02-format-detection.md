---
name: 'step-v-02-format-detection'
description: 'Format Detection & Structure Analysis - Classify PRD format and route appropriately'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-03-density-validation.md'
altStepFile: './step-v-02b-parity-check.md'
prdFile: '{prd_file_path}'
validationReportPath: '{validation_report_path}'
---

# 步骤二：格式检测与结构分析

## 步骤目标：

检测 PRD 是否遵循 BMAD 格式并进行适当路由 - 分类为 BMAD 标准 / BMAD 变体 / 非标准，对非标准格式可选择进行奇偶校验。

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
*   ✅ 您具备系统验证方面的专业知识和模式识别能力
*   ✅ 用户具备领域知识和产品需求文档 (PRD) 背景

### 步骤特定规则：

*   🎯 仅专注于检测格式和分类结构
*   🚫 禁止在此步骤中执行其他验证检查
*   💬 方法：分析严谨、系统性强，清晰报告调查结果
*   🚪 这是一个分支步骤 - 可能会路由到非标准 PRD 的奇偶校验检查

## 执行协议：

*   🎯 系统地分析 PRD 结构
*   💾 将格式检查结果添加到验证报告中
*   📖 根据格式分类进行适当路由
*   🚫 禁止跳过格式检测或在未分类的情况下继续操作

## 上下文边界：

*   可用上下文：PRD 文件已在步骤 1 中加载，验证报告已初始化
*   重点：仅格式检测和分类
*   限制：不执行其他验证，不跳过分类。
*   依赖关系：第一步完成 - PRD 已加载并已初始化报告

## 强制顺序

**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. 提取 PRD 结构

加载完整的 PRD 文件并提取：

**所有二级（##）标题：**

*   通读整个产品需求文档
*   提取所有##节标题
*   按顺序排列

**PRD 前言：**

*   如果存在，请提取分类域。
*   如果存在，则提取 classification.projectType。
*   记录任何其他相关元数据

### 2\. 检查 BMAD PRD 核心部分

检查 PRD 是否包含以下 BMAD PRD 核心部分：

1.  **执行摘要** （或其变体：## 执行摘要、## 概述、## 引言）
2.  **成功标准** （或：## 成功标准，## 目标，## 目的）
3.  **产品范围** （或：## 产品范围、## 范围、## 范围内、## 范围外）
4.  **用户旅程** （或：## 用户旅程、## 用户故事、## 用户流程）
5.  **功能需求** （或：## 功能需求，## 特性，## 能力）
6.  **非功能性需求** （或：## 非功能性需求、## NFR、## 质量属性）

**匹配次数：**

*   这 6 个核心部分中，有多少个存在？
*   具体包含哪些部分？
*   缺少哪些内容？

### 3\. 对产品需求文档 (PRD) 格式进行分类

根据核心节段数量进行分类：

**BMAD 标准：**

*   存在5-6个核心部分
*   与 BMAD PRD 结构紧密相关

**BMAD 变体：**

*   存在 3-4 个核心部分
*   通常遵循 BMAD 模式，但可能存在结构差异。
*   缺少一些章节，但可以辨认出是 BMAD 风格。

**非标准：**

*   核心节段少于3个
*   不遵循 BMAD PRD 结构
*   可能是完全自定义格式、旧版格式，或者来自其他框架

### 4\. 报告格式：验证报告的调查结果

添加到验证报告：

```markdown
## Format Detection

**PRD Structure:**
[List all ## Level 2 headers found]

**BMAD Core Sections Present:**
- Executive Summary: [Present/Missing]
- Success Criteria: [Present/Missing]
- Product Scope: [Present/Missing]
- User Journeys: [Present/Missing]
- Functional Requirements: [Present/Missing]
- Non-Functional Requirements: [Present/Missing]

**Format Classification:** [BMAD Standard / BMAD Variant / Non-Standard]
**Core Sections Present:** [count]/6
```

### 5\. 基于格式分类的路由

**IF 格式为 BMAD 标准格式或 BMAD 变体格式：**

显示：“ **检测到的格式：** {classification}”

接下来将进行系统性的验证检查……

请立即完整阅读并按照以下步骤操作：{nextStepFile} (step-v-03-density-validation.md)

**IF 格式为非标准格式（核心部分少于 3 个）：**

显示：“ **检测到格式：** 非标准 PRD

此 PRD 不符合 BMAD 标准结构（仅包含 {count}/6 个核心部分）。

您有多种选择：

以下为用户选择的菜单选项。

### 6\. 显示菜单选项（仅限非标准产品参考文档）

**\[A\] 一致性检查** \- 分析差距并估算达到 BMAD PRD 一致性所需的工作量 **\[B\] 验证现状** \- 使用当前结构进行验证 **\[C\] 出口** \- 出口验证和审查格式结果

#### 执行规则：

*   始终暂停并等待用户输入
*   仅根据用户选择进行操作

#### 菜单处理逻辑：

*   如果是 A（奇偶校验）：请完整阅读并按照以下步骤操作：{altStepFile}（step-v-02b-parity-check.md）
*   如果 B（按现状验证）：显示“正在进行验证……”，然后完整阅读并执行以下步骤：{nextStepFile}
*   IF C（退出）：显示格式结果摘要和退出验证
*   如果还有其他情况：帮助用户回复，然后重新显示菜单

* * *

## 🚨 系统成功/失败指标

### ✅ 成功：

*   已成功提取所有 ## Level 2 标头
*   BMAD 核心部分经过系统检查
*   根据节数正确分类格式
*   向验证报告报告的调查结果
*   BMAD 标准/变体 PRD 直接进入下一个验证步骤
*   非标准 PRD 会暂停并向用户显示选项。
*   用户可以选择奇偶校验、按原样验证或退出。

### ❌ 系统故障：

*   分类前未提取所有标题
*   格式分类错误
*   未将调查结果报告给验证报告
*   不暂停处理非标准产品需求文档
*   对于非标准格式，无需用户决策即可继续进行。

**主规则：** 格式检测决定验证路径。非标准产品需求文档 (PRD) 需要用户选择才能继续。