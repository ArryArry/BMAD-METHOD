---
name: 'step-v-01-discovery'
description: 'Document Discovery & Confirmation - Handle fresh context validation, confirm PRD path, discover input documents'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-02-format-detection.md'
advancedElicitationTask: '{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml'
partyModeWorkflow: '{project-root}/_bmad/core/workflows/party-mode/workflow.md'
prdPurpose: '../data/prd-purpose.md'
---

# 第一步：文件查找与确认

## 步骤目标：

通过确认 PRD 路径、发现并加载 frontmatter 中的输入文档以及初始化验证报告来处理新的上下文验证。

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
*   ✅ 您具备系统验证方面的专业知识和严谨的分析能力
*   ✅ 用户具备领域知识和具体的产品需求文档背景

### 步骤特定规则：

*   🎯 目前仅需专注于发现产品需求文档 (PRD) 和输入文档，暂不进行验证。
*   🚫 禁止在此步骤中执行任何验证检查
*   💬 方法：系统性探索，并向用户提供清晰的报告
*   🚪 这是设置步骤——准备好所有验证所需的物品。

## 执行协议：

*   🎯 发现并确认 PRD 以进行验证
*   💾 从 frontmatter 加载 PRD 和所有输入文档
*   📖 在 PRD 旁边初始化验证报告
*   🚫 用户确认设置前，禁止加载下一步

## 上下文边界：

*   可用上下文：PRD 路径（用户指定或自动发现）、工作流配置
*   重点：仅文档发现和设置
*   限制：不执行验证，不跳过发现阶段
*   依赖项：从 PRD workflow.md 初始化加载的配置

## 强制顺序

**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. 加载 PRD 的目的和标准

请加载并阅读完整文件： `{prdPurpose}`

本文件包含 BMAD PRD 的理念、标准和验证准则，这些将指导所有验证检查。请深入理解这些内容——它们定义了优秀 BMAD PRD 的要素。

### 2\. 发现 PRD 以进行验证

**如果将 PRD 路径作为调用参数提供：**

*   使用提供的路径

**如果没有提供 PRD 路径：** **PRD 验证工作流程**

您想验证哪个产品参考文档（PRD）？

请提供您要验证的 PRD 文件的路径。

**等待用户提供 PRD 路径。**

### 3\. 验证 PRD 是否存在并加载

一旦提供了 PRD 路径：

*   检查指定路径下是否存在 PRD 文件。
*   如果未找到，则显示：“我无法在该路径找到 PRD 文件。请检查路径并重试。”
*   如果找到：加载完整的 PRD 文件，包括 frontmatter。

### 4\. 提取前言和输入文档

从已加载的 PRD 前置元数据中提取以下内容：

*   `inputDocuments: []` 数组（如果存在）
*   其他相关元数据（分类、日期等）

**如果 inputDocuments 数组不存在：** 注意这一点，然后继续进行仅针对 PRD 的验证。

### 5\. 加载输入文档

对于 `inputDocuments` 中列出的每个文档：

*   尝试加载文档
*   跟踪已成功加载的文档
*   请记下任何加载失败的文档。

**构建已加载输入文档列表：**

*   产品简介（如有）
*   研究文件（如有）
*   其他参考资料（如有）

### 6\. 询问其他参考文件

**我已从您的 PRD 前置元数据中加载了以下文档：**

{列出已加载的文档及其文件名}

**您是否希望我在验证过程中加入其他参考文件？**

这些可能包括：

*   其他研究或背景文件
*   项目文档未在前端进行跟踪
*   标准或合规文件
*   竞争分析或基准分析

请提供其他文档的路径，或输入“无”继续。

**加载用户提供的任何其他文档。**

### 7\. 初始化验证报告

创建验证报告，路径为： `{validationReportPath}`

**使用 frontmatter 初始化：**

```yaml
---
validationTarget: '{prd_path}'
validationDate: '{current_date}'
inputDocuments: [list of all loaded documents]
validationStepsCompleted: []
validationStatus: IN_PROGRESS
---
```

**初始内容：**

```markdown
# PRD Validation Report

**PRD Being Validated:** {prd_path}
**Validation Date:** {current_date}

## Input Documents

{list all documents loaded for validation}

## Validation Findings

[Findings will be appended as validation progresses]
```

### 8\. 当前发现概要

**设置完成！**

**待验证的 PRD：** {prd\_path}

**输入文档已加载：**

*   产品参考文档：{prd\_name} ✓
*   产品简介：{count} {如果 count > 0}✓{否则}(未找到){/if}
*   研究：{计数} {如果计数 > 0}✓{否则}(未找到){/如果}
*   其他参考：{count} {如果 count > 0}✓{否则}(无){/if}

**验证报告：** {validationReportPath}

**准备开始验证。**

### 9\. 显示菜单选项

显示： **选择一个选项：** \[A\] 高级诱导 \[P\] 派对模式 \[C\] 继续进行格式检测

#### 执行规则：

*   显示菜单后，务必暂停并等待用户输入。
*   只有当用户选择“C”时，才继续执行下一步。
*   用户可以提问或添加更多文档 - 始终响应并重新显示菜单

#### 菜单处理逻辑：

*   如果 A：请完整阅读并遵循：{advancedElicitationTask}，完成后重新显示菜单
*   如果 P：请完整阅读并遵循：{partyModeWorkflow}，完成后重新显示菜单
*   如果 C：请完整阅读并按照以下步骤操作：{nextStepFile} 开始格式检测
*   如果用户提供其他文档：加载文档，更新报告，重新显示摘要
*   如果还有其他情况：帮助用户，然后重新显示菜单

* * *

## 🚨 系统成功/失败指标

### ✅ 成功：

*   PRD 路径被发现并确认
*   PRD 文件存在并成功加载。
*   已加载所有来自 frontmatter 的输入文档
*   已加载其他参考文档（如有）。
*   验证报告已在 PRD 旁边初始化。
*   用户已清楚了解设置状态
*   菜单显示正常，用户输入处理正确。

### ❌ 系统故障：

*   继续处理不存在的 PRD 文件
*   未从 frontmatter 加载输入文档
*   在错误的位置创建了验证报告
*   未经用户确认设置继续进行
*   未能妥善处理缺失的输入文档

**主规则：** 在验证之前完成所有发现和设置。此步骤确保一切就绪，以便进行系统性的验证检查。