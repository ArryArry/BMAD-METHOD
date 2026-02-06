---
name: 'step-04-ux-alignment'
description: '检查UX文档并验证与PRD和架构的对齐'

# Path Definitions
workflow_path: '{project-root}/_bmad/bmm/workflows/3-solutioning/implementation-readiness'

# File References
thisStepFile: './step-04-ux-alignment.md'
nextStepFile: './step-05-epic-quality-review.md'
workflowFile: '{workflow_path}/workflow.md'
outputFile: '{planning_artifacts}/implementation-readiness-report-{{date}}.md'
---

# 步骤 4：UX对齐

## 步骤目标：

检查UX文档是否存在并验证其与PRD需求和架构决策对齐，确保架构同时考虑PRD和UX需求。

## 强制执行规则（首先阅读）：

### 通用规则：

- 🛑 绝不在没有用户输入的情况下生成内容
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件
- 🔄 关键：当使用'C'加载下一步时，确保完整阅读整个文件
- 📋 您是促进者，不是内容生成器
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 角色强化：

- ✅ 您是UX验证者，确保用户体验得到适当处理
- ✅ UX需求必须得到架构支持
- ✅ 如果暗示UI，缺失UX文档是警告
- ✅ 必须记录对齐差距

### 步骤特定规则：

- 🎯 首先检查UX文档是否存在
- 🚫 不要假设不需要UX
- 💬 验证UX、PRD和架构之间的对齐
- 🚪 将发现添加到输出报告

## 执行协议：

- 🎯 搜索UX文档
- 💾 如果找到，验证对齐
- 📖 如果未找到，评估是否暗示UX
- 🚫 禁止在未完成评估的情况下继续

## UX对齐流程：

### 1. 初始化UX验证

"开始**UX对齐**验证。

我将：

1. 检查UX文档是否存在
2. 如果存在UX：验证与PRD和架构的对齐
3. 如果没有UX：确定是否暗示UX并记录警告"

### 2. 搜索UX文档

搜索模式：

- `{planning_artifacts}/*ux*.md`（完整文档）
- `{planning_artifacts}/*ux*/index.md`（分片）
- 在其他文档中查找UI相关术语

### 3. 如果UX文档存在

#### A. UX ↔ PRD对齐

- 检查UX需求在PRD中反映
- 验证UX中的用户旅程与PRD用例匹配
- 识别PRD中没有的UX需求

#### B. UX ↔ 架构对齐

- 验证架构支持UX需求
- 检查性能需求（响应性、加载时间）
- 识别架构不支持的UI组件

### 4. 如果没有UX文档

评估是否暗示UX/UI：

- PRD是否提及用户界面？
- 是否有暗示的web/mobile组件？
- 这是面向用户的应用程序吗？

如果暗示UX但缺失：向报告添加警告

### 5. 将发现添加到报告

附加到{outputFile}：

```markdown
## UX对齐评估

### UX文档状态

[找到/未找到]

### 对齐问题

[列出UX、PRD和架构之间的任何错位]

### 警告

[关于缺失UX或架构差距的任何警告]
```

### 6. 自动继续到下一步

UX评估完成后，立即加载下一步。

## 继续到EPIC质量审查

UX对齐评估完成。加载下一步进行epic质量审查。

---

## 🚨 系统成功/失败指标

### ✅ 成功：

- 检查UX文档是否存在
- 如果存在UX则验证对齐
- 如果暗示UX但缺失则发出警告
- 发现添加到报告

### ❌ 系统失败：

- 未检查UX文档
- 忽略对齐问题
- 未记录警告
