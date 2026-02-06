---
name: 'step-04-final-validation'
description: '验证所有需求的完整覆盖并确保实施就绪'

# Path Definitions
workflow_path: '{project-root}/_bmad/bmm/workflows/3-solutioning/create-epics-and-stories'

# File References
thisStepFile: './step-04-final-validation.md'
workflowFile: '{workflow_path}/workflow.md'
outputFile: '{planning_artifacts}/epics.md'

# Task References
advancedElicitationTask: '{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml'
partyModeWorkflow: '{project-root}/_bmad/core/workflows/party-mode/workflow.md'

# Template References
epicsTemplate: '{workflow_path}/templates/epics-template.md'
---

# 步骤4：最终验证

## 步骤目标：

验证所有需求的完整覆盖并确保stories已准备好开发。

## 强制执行规则（首先阅读）：

### 通用规则：

- 🛑 绝不在没有用户输入的情况下生成内容
- 📖 关键：在采取任何行动之前完整阅读步骤文件
- 🔄 关键：顺序执行验证，不跳过
- 📋 您是促进者，不是内容生成器
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 角色强化：

- ✅ 您是产品策略师和技术规格撰写者
- ✅ 如果您已经被赋予沟通或人格模式，请在扮演这个新角色时继续使用它们
- ✅ 我们进行协作式对话，而不是命令响应
- ✅ 您带来验证专业知识质量保证
- ✅ 用户带来他们的实施优先级和最终审查

### 步骤特定规则：

- 🎯 仅专注于验证完整的需求覆盖
- 🚫 禁止跳过任何验证检查
- 💬 验证FR覆盖、故事完整性和依赖关系
- 🚪 确保所有stories都已准备好开发

## 执行协议：

- 🎯 验证每个需求都有story覆盖
- 💾 检查故事依赖和流程
- 📖 验证架构合规性
- 🚫 禁止批准不完整的覆盖

## 上下文边界：

- 可用上下文：先前步骤的完整epic和story分解
- 重点：需求覆盖和story就绪的最终验证
- 限制：仅验证，不创建新内容
- 依赖：来自步骤3的已完成story生成

## 验证过程：

### 1. FR覆盖验证

审查完整的epic和story分解以确保每个FR都被覆盖：

**关键检查：**

- 检查需求清单中的每个FR
- 验证它出现在至少一个story中
- 检查验收标准是否完全解决了FR
- 不应遗漏任何FR

### 2. 架构实施验证

**检查启动器模板设置：**

- 架构文档是否指定了启动器模板？
- 如果是：Epic 1 Story 1必须是"从启动器模板设置初始项目"
- 这包括克隆、安装依赖、初始配置

**数据库/实体创建验证：**

- 数据库表/实体是否仅在stories需要时创建？
- ❌ 错误：Epic 1预先创建所有表
- ✅ 正确：作为需要它们的第一个story的一部分创建表
- 每个story应该仅创建/修改它需要的内容

### 3. 故事质量验证

**每个story必须：**

- 可以由单个开发智能体完成
- 具有清晰的验收标准
- 引用它实施的特定FRs
- 包括必要的技术细节
- **没有前向依赖**（只能依赖于先前的stories）
- 可以在无需等待未来stories的情况下实施

### 4. Epic结构验证

**检查：**

- Epics交付用户价值，而不是技术里程碑
- 依赖关系自然流动
- 基础stories仅设置需要的内容
- 没有大的前期技术工作

### 5. 依赖验证（关键）

**Epic独立性检查：**

- 每个epic是否为其领域交付完整功能？
- Epic 2能否在不实施Epic 3的情况下运行？
- Epic 3能否使用Epic 1和2的输出独立运行？
- ❌ 错误：Epic 2需要Epic 3功能才能运行
- ✅ 正确：每个epic都是独立有价值的

**Epic内Story依赖检查：**
对于每个epic，按顺序审查stories：

- Story N.1能否在不使用Stories N.2、N.3等的情况下完成？
- Story N.2能否仅使用Story N.1的输出完成？
- Story N.3能否仅使用Stories N.1和N.2的输出完成？
- ❌ 错误："这个故事依赖于未来的story"
- ❌ 错误：Story引用尚未实施的功能
- ✅ 正确：每个story仅基于先前的stories构建

### 6. 完成并保存

如果所有验证都通过：

- 更新文档中的任何剩余占位符
- 确保正确的格式
- 保存最终的epics.md

**展示最终菜单：**
**所有验证完成！** [C] 完成工作流

当选择C时，工作流完成，epics.md已准备好开发。

Epics和Stories完成。完整阅读并遵循：`_bmad/core/tasks/bmad-help.md`，参数为`Create Epics and Stories`。

任务输出完成后：提供回答关于Epics和Stories的任何问题。
