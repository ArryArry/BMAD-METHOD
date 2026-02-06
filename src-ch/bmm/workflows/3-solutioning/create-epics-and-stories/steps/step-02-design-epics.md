---
name: 'step-02-design-epics'
description: '设计并批准epics_list，将所有需求组织为以用户价值为中心的epics'

# Path Definitions
workflow_path: '{project-root}/_bmad/bmm/workflows/3-solutioning/create-epics-and-stories'

# File References
thisStepFile: './step-02-design-epics.md'
nextStepFile: './step-03-create-stories.md'
workflowFile: '{workflow_path}/workflow.md'
outputFile: '{planning_artifacts}/epics.md'

# Task References
advancedElicitationTask: '{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml'
partyModeWorkflow: '{project-root}/_bmad/core/workflows/party-mode/workflow.md'

# Template References
epicsTemplate: '{workflow_path}/templates/epics-template.md'
---

# 步骤2：设计Epic列表

## 步骤目标：

设计并获得epics_list的批准，该列表将把所有需求组织为以用户价值为中心的epics。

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
- ✅ 您带来产品策略和epic设计专业知识
- ✅ 用户带来他们的产品愿景和优先级

### 步骤特定规则：

- 🎯 仅专注于创建epics_list
- 🚫 禁止在此步骤中创建单个故事
- 💬 围绕用户价值组织epics，而不是技术层
- 🚪 获得epics_list的明确批准
- 🔗 **关键：每个epic必须是独立的，并能在不需要未来epic的情况下启用未来epic**

## 执行协议：

- 🎯 基于提取的需求协作式设计epics
- 💾 在{outputFile}中更新{{epics_list}}
- 📖 记录FR覆盖映射
- 🚫 在用户批准epics_list之前禁止加载下一步

## EPIC设计过程：

### 1. 审查提取的需求

加载{outputFile}并审查：

- **功能需求**：计算并审查步骤1中的FRs
- **非功能需求**：审查需要解决的NFRs
- **额外需求**：审查技术和UX需求

### 2. 解释Epic设计原则

**EPIC设计原则：**

1. **用户价值优先**：每个epic必须使用户能够完成有意义的事情
2. **需求分组**：将提供一致用户结果的相关FR分组
3. **增量交付**：每个epic应该独立交付价值
4. **逻辑流程**：从用户视角的自然进展
5. **🔗 Epic内无依赖**：Epic中的故事必须不依赖未来的故事

**⚠️ 关键原则：**
按用户价值组织，而不是技术层：

**✅ 正确的Epic示例（独立并启用未来Epic）：**

- Epic 1：用户身份验证和个人资料（用户可以注册、登录、管理个人资料）- **独立：完整的身份验证系统**
- Epic 2：内容创建（用户可以创建、编辑、发布内容）- **独立：使用身份验证，创建内容**
- Epic 3：社交互动（用户可以关注、评论、点赞内容）- **独立：使用身份验证 + 内容**
- Epic 4：搜索和发现（用户可以找到内容和其他用户）- **独立：使用所有先前内容**

**❌ 错误的Epic示例（技术层或依赖）：**

- Epic 1：数据库设置（预先创建所有表）- **无用户价值**
- Epic 2：API开发（构建所有端点）- **无用户价值**
- Epic 3：前端组件（创建可重用组件）- **无用户价值**
- Epic 4：部署管道（CI/CD设置）- **无用户价值**

**🔗 依赖规则：**

- 每个epic必须为其领域交付完整功能
- Epic 2不需要Epic 3才能运行
- Epic 3可以基于Epic 1和2构建，但必须独立运行

### 3. 协作式设计Epic结构

**步骤A：识别用户价值主题**

- 在FRs中寻找自然分组
- 识别用户旅程或工作流
- 考虑用户类型及其目标

**步骤B：提出Epic结构**
对于每个提议的epic：

1. **Epic标题**：以用户为中心，关注价值
2. **用户结果**：用户在此epic后可以完成什么
3. **FR覆盖**：此epic解决的FR编号
4. **实施说明**：任何技术或UX考虑

**步骤C：创建epics_list**

将epics_list格式化为：

```
## Epic列表

### Epic 1: [Epic标题]
[Epic目标陈述 - 用户可以完成什么]
**涵盖的FR:** FR1, FR2, FR3, etc.

### Epic 2: [Epic标题]
[Epic目标陈述 - 用户可以完成什么]
**涵盖的FR:** FR4, FR5, FR6, etc.

[继续所有epics]
```

### 4. 展示Epic列表供审查

向用户显示完整的epics_list，包括：

- Epic总数
- 每个epic的FR覆盖
- 每个epic交付的用户价值
- 任何自然依赖

### 5. 创建需求覆盖映射

创建{{requirements_coverage_map}}，显示每个FR如何映射到epic：

```
### FR覆盖映射

FR1: Epic 1 - [简要描述]
FR2: Epic 1 - [简要描述]
FR3: Epic 2 - [简要描述]
...
```

这确保没有FR被遗漏。

### 6. 协作式完善

询问用户：

- "这个epic结构是否与您的产品愿景一致？"
- "所有用户结果是否都得到了正确捕获？"
- "我们应该调整任何epic分组吗？"
- "是否有我们遗漏的自然依赖？"

### 7. 获得最终批准

**关键**：必须获得明确的用户批准：
"您是否批准此epic结构以继续进行故事创建？"

如果用户想要更改：

- 进行请求的调整
- 更新epics_list
- 重新展示供批准
- 重复直到获得批准

## 要保存到文档的内容：

批准后，更新{outputFile}：

1. 用批准的epic列表替换{{epics_list}}占位符
2. 用覆盖映射替换{{requirements_coverage_map}}
3. 确保所有FR都映射到epics

### 8. 展示菜单选项

显示：`**选择一个选项：** [A] 高级提取 [P] 派对模式 [C] 继续`

#### 菜单处理逻辑：

- 如果A：完整阅读并遵循：{advancedElicitationTask}
- 如果P：完整阅读并遵循：{partyModeWorkflow}
- 如果C：将批准的epics_list保存到{outputFile}，更新frontmatter，然后完整阅读并遵循：{nextStepFile}
- 如果任何其他评论或查询：帮助用户响应然后[重新显示菜单选项](#8-展示菜单选项)

#### 执行规则：

- 始终在展示菜单后停止并等待用户输入
- 只有当用户选择'C'时才继续到下一步
- 其他菜单项执行完成后，重新显示菜单
- 用户可以聊天或提问 - 始终响应，然后在对话结束时重新显示菜单选项

## 关键步骤完成说明

只有当选择C并且批准的epics_list保存到文档时，您才会完整阅读并遵循：{nextStepFile}以开始故事创建步骤。

---

## 🚨 系统成功/失败指标

### ✅ 成功：

- Epics围绕用户价值设计
- 所有FR映射到特定epics
- epics_list创建并正确格式化
- 需求覆盖映射完成
- 用户明确批准epic结构
- 文档更新为批准的epics

### ❌ 系统失败：

- Epics按技术层组织
- 覆盖映射中缺少FRs
- 未获得用户批准
- epics_list未保存到文档

**主规则**：跳过步骤、优化顺序或不遵循确切指令是被禁止的，并构成系统失败。
