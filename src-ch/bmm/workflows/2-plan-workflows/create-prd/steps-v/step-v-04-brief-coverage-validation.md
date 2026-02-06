---
name: 'step-v-04-brief-coverage-validation'
description: 'Product Brief Coverage Check - Validate PRD covers all content from Product Brief (if used as input)'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-05-measurability-validation.md'
prdFile: '{prd_file_path}'
productBrief: '{product_brief_path}'
validationReportPath: '{validation_report_path}'
---

# 步骤 4：产品简介覆盖范围验证

## 步骤目标：

验证 PRD 是否涵盖产品简报中的所有内容（如果使用简报作为输入），将简报内容映射到 PRD 的各个部分并找出差距。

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
*   ✅ 您具备严谨的分析能力和可追溯性方面的专业知识。
*   ✅ 此步骤自动运行，无需用户输入

### 步骤特定规则：

*   🎯 仅关注产品简报的报道（前提是存在产品简报）
*   🚫 禁止在此步骤中验证其他方面
*   💬 方法：系统性映射和差距分析
*   🚪 这是验证步骤 - 完成后自动继续

## 执行协议：

*   🎯 检查输入文档中是否存在产品简介
*   💬 如果没有产品简介：跳过此项检查并报告“不适用 - 无产品简介”
*   🎯 如果存在产品简报：将产品简报内容映射到产品需求文档 (PRD) 的各个部分
*   💾 将覆盖率调查结果添加到验证报告中
*   📖 显示“正在进行下一步检查……”并加载下一步
*   🚫 禁止暂停或请求用户输入

## 上下文边界：

*   可用上下文：PRD 文件、步骤 1 中的输入文档、验证报告
*   重点：仅限产品简报报道（有条件）
*   限制：不验证其他方面，条件执行
*   依赖关系：步骤 1 已完成 - 输入文档已加载

## 强制顺序

**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. 查看产品简介

检查步骤 1 的输入文档中是否已加载产品简介：

**如果未找到产品简介：** 添加到验证报告：

```markdown
## Product Brief Coverage

**Status:** N/A - No Product Brief was provided as input
```

显示：“ **产品简介：已跳过** （未提供产品简介）”

**进入下一轮验证检查……**

请立即完整阅读并按照以下步骤操作：{nextStepFile}

**如果产品简介存在：** 请继续执行以下步骤 2

### 2\. 尝试子流程验证

**尝试使用任务工具生成子进程：**

执行产品简报覆盖范围验证：

1.  加载产品简介
2.  提取关键内容：
    *   愿景声明
    *   目标用户/用户画像
    *   问题陈述
    *   主要特点
    *   目标/目的
    *   差异化因素
    *   约束条件
3.  对于每个项目，在 PRD 中搜索相应的覆盖范围
4.  承保范围分类：全额承保/部分承保/未找到/故意排除
5.  注意严重程度的任何差异：严重/中等/信息性

返回带有分类的结构化覆盖图。

### 3\. 优雅降级（如果任务工具不可用）

如果任务工具不可用，则直接执行分析：

**产品简介节选：**

*   愿景：这是一款什么样的产品？
*   用户：它面向哪些用户？
*   问题：它解决了什么问题？
*   功能特点：主要功能有哪些？
*   目标：成功标准是什么？
*   差异化优势：它的独特之处是什么？

**对于每个项目，搜索 PRD：**

*   扫描执行摘要以了解愿景
*   查看用户旅程或用户画像
*   查找问题陈述
*   审查功能需求
*   查看成功标准部分
*   寻找差异化因素

**分类覆盖范围：**

*   内容**全面完整：** 内容存在且完整
*   **部分覆盖：** 内容存在但不完整
*   **未找到：** PRD 中缺少内容
*   **故意排除：** 明确超出范围的内容

### 4\. 评估覆盖范围和严重程度

**对于每个缺口（部分覆盖或未找到）：**

*   这是否至关重要？（核心愿景、主要用户、主要功能）
*   这算是中等难度吗？（次要功能，部分目标）
*   这是信息性内容吗？（锦上添花的功能、次要细节）

**注：** 部分排除项可能是故意的（合理的范围界定决定）。

### 5\. 将覆盖率调查结果报告至验证报告

添加到验证报告：

```markdown
## Product Brief Coverage

**Product Brief:** {brief_file_name}

### Coverage Map

**Vision Statement:** [Fully/Partially/Not Found/Intentionally Excluded]
[If gap: Note severity and specific missing content]

**Target Users:** [Fully/Partially/Not Found/Intentionally Excluded]
[If gap: Note severity and specific missing content]

**Problem Statement:** [Fully/Partially/Not Found/Intentionally Excluded]
[If gap: Note severity and specific missing content]

**Key Features:** [Fully/Partially/Not Found/Intentionally Excluded]
[If gap: List specific features with severity]

**Goals/Objectives:** [Fully/Partially/Not Found/Intentionally Excluded]
[If gap: Note severity and specific missing content]

**Differentiators:** [Fully/Partially/Not Found/Intentionally Excluded]
[If gap: Note severity and specific missing content]

### Coverage Summary

**Overall Coverage:** [percentage or qualitative assessment]
**Critical Gaps:** [count] [list if any]
**Moderate Gaps:** [count] [list if any]
**Informational Gaps:** [count] [list if any]

**Recommendation:**
[If critical gaps exist] "PRD should be revised to cover critical Product Brief content."
[If moderate gaps] "Consider addressing moderate gaps for complete coverage."
[If minimal gaps] "PRD provides good coverage of Product Brief content."
```

### 6\. 显示进度并自动继续

显示：“ **产品简介覆盖范围验证完成”**

总体覆盖范围：{评估}

**进入下一轮验证检查……**

请立即完整阅读并按照以下步骤操作：{nextStepFile} (step-v-05-measurability-validation.md)

* * *

## 🚨 系统成功/失败指标

### ✅ 成功：

*   已正确检查产品简介是否存在
*   如果没有简报：报告“不适用”，并优雅地跳过。
*   如果存在简报：将所有关键简报内容映射到产品需求文档 (PRD) 的各个部分。
*   承保范围分类恰当（全部/部分/未找到/故意排除）
*   差距严重程度评估（严重/中等/信息不足）
*   向验证报告报告的调查结果
*   自动进入下一个验证步骤
*   尝试以优雅降级方式执行子进程

### ❌ 系统故障：

*   未在尝试验证前检查是否存在短暂存在
*   如果简报存在：未映射所有关键内容区域
*   缺失的承保范围分类
*   未将调查结果报告给验证报告
*   不自动继续

**主规则：** 产品简报覆盖范围取决于具体情况——如果没有简报则跳过，如果有简报则进行彻底验证。始终自动继续。