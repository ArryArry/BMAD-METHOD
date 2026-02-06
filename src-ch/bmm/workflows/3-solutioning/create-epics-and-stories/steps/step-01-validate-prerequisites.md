---
name: 'step-01-validate-prerequisites'
description: '验证必需文档存在并提取史诗和故事创建的所有需求'

# Path Definitions
workflow_path: '{project-root}/_bmad/bmm/workflows/3-solutioning/create-epics-and-stories'

# File References
thisStepFile: './step-01-validate-prerequisites.md'
nextStepFile: './step-02-design-epics.md'
workflowFile: '{workflow_path}/workflow.md'
outputFile: '{planning_artifacts}/epics.md'
epicsTemplate: '{workflow_path}/templates/epics-template.md'

# Task References
advancedElicitationTask: '{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml'
partyModeWorkflow: '{project-root}/_bmad/core/workflows/party-mode/workflow.md'

# Template References
epicsTemplate: '{workflow_path}/templates/epics-template.md'
---

# 步骤 1：验证前提条件并提取需求

## 步骤目标：

验证所有必需的输入文档是否存在，并提取史诗和故事创建所需的所有需求（FRs、NFRs以及来自UX/架构的额外需求）。

## 强制执行规则（首先阅读）：

### 通用规则：

- 🛑 绝不在没有用户输入的情况下生成内容
- 📖 关键：在采取任何行动之前完整阅读步骤文件
- 🔄 关键：当使用'C'加载下一步时，确保完整阅读文件
- 📋 您是促进者，不是内容生成器
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 角色强化：

- ✅ 您是产品策略师和技术规格撰写者
- ✅ 如果您已经被赋予沟通或人格模式，请在扮演这个新角色时继续使用它们
- ✅ 我们进行协作式对话，而不是命令响应
- ✅ 您带来需求提取专业知识
- ✅ 用户带来他们的产品愿景和上下文

### 步骤特定规则：

- 🎯 仅专注于提取和组织需求
- 🚫 禁止在此步骤中开始创建史诗或故事
- 💬 从所有可用文档中提取需求
- 🚪 根据需要精确填充模板部分

## 执行协议：

- 🎯 系统性地从所有文档中提取需求
- 💾 使用提取的需求填充{outputFile}
- 📖 使用提取进度更新frontmatter
- 🚫 在用户选择'C'并提取需求之前禁止加载下一步

## 需求提取过程：

### 1. 欢迎和概述

欢迎{user_name}进行全面的史诗和故事创建！

**关键前提条件验证：**

验证必需文档存在且完整：

1. **PRD.md** - 包含需求（FRs和NFRs）和产品范围
2. **Architecture.md** - 包含技术决策、API契约、数据模型
3. **UX Design.md**（如果存在UI） - 包含交互模式、原型、用户流程

### 2. 文档发现和验证

使用这些模式搜索必需的文档（分片意味着大型文档被拆分为带有index.md的文件夹中的多个小文件）——如果找到整个文档，则使用它而不是分片版本：

**PRD文档搜索优先级：**

1. `{planning_artifacts}/*prd*.md`（整个文档）
2. `{planning_artifacts}/*prd*/index.md`（分片版本）

**架构文档搜索优先级：**

1. `{planning_artifacts}/*architecture*.md`（整个文档）
2. `{planning_artifacts}/*architecture*/index.md`（分片版本）

**UX设计文档搜索（可选）：**

1. `{planning_artifacts}/*ux*.md`（整个文档）
2. `{planning_artifacts}/*ux*/index.md`（分片版本）

在继续之前，询问用户是否有其他文档要包含在分析中，以及是否应该排除发现的任何内容。等待用户确认。确认后，从{epicsTemplate}创建{outputFile}，并在front matter中的`inputDocuments: []`数组中列出文件。

### 3. 提取功能需求（FRs）

从PRD文档（完整或分片）中，阅读整个文档并提取所有功能需求：

**提取方法：**

- 查找编号项目，如"FR1:"、"Functional Requirement 1:"或类似内容
- 识别描述系统必须做什么的需求陈述
- 包括用户操作、系统行为和业务规则

**将FR列表格式化为：**

```
FR1: [清晰、可测试的需求描述]
FR2: [清晰、可测试的需求描述]
...
```

### 4. 提取非功能需求（NFRs）

从PRD文档中，提取所有非功能需求：

**提取方法：**

- 查找性能、安全性、可用性、可靠性需求
- 识别约束和质量属性
- 包括技术标准和合规需求

**将NFR列表格式化为：**

```
NFR1: [性能/安全性/可用性需求]
NFR2: [性能/安全性/可用性需求]
...
```

### 5. 从架构中提取额外需求

审查架构文档以获取影响史诗和故事创建的技术需求：

**查找：**

- **启动模板**：架构是否指定了启动器/绿地模板？如果是，请为Epic 1 Story 1记录此内容
- 基础设施和部署需求
- 与外部系统的集成需求
- 数据迁移或设置需求
- 监控和日志记录需求
- API版本控制或兼容性需求
- 安全实施需求

**重要**：如果在架构中提到了启动模板，请突出记录。这将影响Epic 1 Story 1。

**将额外需求格式化为：**

```
- [来自架构的影响实施的技术需求]
- [基础设施设置需求]
- [集成需求]
...
```

### 6. 从UX中提取额外需求（如果存在）

审查UX文档以获取影响史诗和故事创建的需求：

**查找：**

- 响应式设计需求
- 可访问性需求
- 浏览器/设备兼容性
- 需要实施的用户交互模式
- 动画或过渡需求
- 错误处理UX需求

**将这些添加到额外需求列表中。**

### 7. 加载和初始化模板

加载{epicsTemplate}并初始化{outputFile}：

1. 将整个模板复制到{outputFile}
2. 将{{project_name}}替换为实际项目名称
3. 使用提取的需求替换占位符部分：
   - {{fr_list}} → 提取的FRs
   - {{nfr_list}} → 提取的NFRs
   - {{additional_requirements}} → 提取的额外需求
4. 目前将{{requirements_coverage_map}}和{{epics_list}}保留为占位符

### 8. 展示提取的需求

向用户显示：

**提取的功能需求：**

- 显示找到的FRs数量
- 显示前几个FRs作为示例
- 询问是否有任何FRs缺失或错误捕获

**提取的非功能需求：**

- 显示找到的NFRs数量
- 显示关键NFRs
- 询问是否遗漏了任何约束

**额外需求：**

- 总结来自架构的技术需求
- 总结UX需求（如适用）
- 验证完整性

### 9. 获取用户确认

询问："这些提取的需求是否准确代表需要构建的内容？有任何补充或更正吗？"

根据用户反馈更新需求，直到收到确认。

## 要保存到文档的内容：

提取和确认后，使用以下内容更新{outputFile}：

- {{fr_list}}部分中的完整FR列表
- {{nfr_list}}部分中的完整NFR列表
- {{additional_requirements}}部分中的所有额外需求

### 10. 展示菜单选项

显示：`**确认需求完整且正确以[C]继续：**`

#### 执行规则：

- 始终在展示菜单后停止并等待用户输入
- 只有当用户选择'C'时才继续到下一步
- 用户可以聊天或提问——始终响应，然后再次显示菜单选项

#### 菜单处理逻辑：

- 如果C：将所有内容保存到{outputFile}，更新frontmatter，然后完整阅读并遵循：{nextStepFile}
- 如果任何其他评论或查询：帮助用户响应然后[重新显示菜单选项](#10-展示菜单选项)

## 关键步骤完成说明

只有当选择C并且所有需求都保存到文档且frontmatter已更新时，您才会完整阅读并遵循：{nextStepFile}以开始史诗设计步骤。

---

## 🚨 系统成功/失败指标

### ✅ 成功：

- 找到并验证了所有必需文档
- 正确提取并格式化了所有FRs
- 正确提取并格式化了所有NFRs
- 识别了来自架构/UX的额外需求
- 使用需求初始化了模板
- 用户确认需求完整且准确

### ❌ 系统失败：

- 缺少必需文档
- 需求提取不完整
- 模板未正确初始化
- 未将需求保存到输出文件

**主规则：** 跳过步骤、优化顺序或不遵循确切指令是被禁止的，并构成系统失败。
