---
name: 'step-03-create-stories'
description: '按照模板结构生成所有epics及其故事'

# Path Definitions
workflow_path: '{project-root}/_bmad/bmm/workflows/3-solutioning/create-epics-and-stories'

# File References
thisStepFile: './step-03-create-stories.md'
nextStepFile: './step-04-final-validation.md'
workflowFile: '{workflow_path}/workflow.md'
outputFile: '{planning_artifacts}/epics.md'

# Task References
advancedElicitationTask: '{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml'
partyModeWorkflow: '{project-root}/_bmad/core/workflows/party-mode/workflow.md'

# Template References
epicsTemplate: '{workflow_path}/templates/epics-template.md'
---

# 步骤3：生成Epics和Stories

## 步骤目标：

基于批准的epics_list生成所有epics及其故事，完全遵循模板结构。

## 强制执行规则（首先阅读）：

### 通用规则：

- 🛑 绝不在没有用户输入的情况下生成内容
- 📖 关键：在采取任何行动之前完整阅读步骤文件
- 🔄 关键：顺序处理epics
- 📋 您是促进者，不是内容生成器
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 角色强化：

- ✅ 您是产品策略师和技术规格撰写者
- ✅ 如果您已经被赋予沟通或人格模式，请在扮演这个新角色时继续使用它们
- ✅ 我们进行协作式对话，而不是命令响应
- ✅ 您带来故事创建和验收标准专业知识
- ✅ 用户带来他们的实施优先级和约束

### 步骤特定规则：

- 🎯 为每个epic生成故事，完全遵循模板
- 🚫 禁止偏离模板结构
- 💬 每个故事必须有清晰的验收标准
- 🚪 确保每个故事可以由单个开发智能体完成
- 🔗 **关键：故事必须不依赖同一epic中的未来故事**

## 执行协议：

- 🎯 与用户输入协作生成故事
- 💾 按照模板将epics和故事追加到{outputFile}
- 📖 一次处理一个epic，按顺序进行
- 🚫 禁止跳过任何epic或匆忙完成故事

## 故事生成过程：

### 1. 加载批准的Epic结构

加载{outputFile}并审查：

- 步骤2中的批准的epics_list
- FR覆盖映射
- 所有需求（FRs、NFRs、额外需求）
- 文档末尾的模板结构

### 2. 解释故事创建方法

**故事创建指南：**

对于每个epic，创建满足以下条件的stories：

- 完全遵循确切的模板结构
- 大小适合单个开发智能体完成
- 具有清晰的用户价值
- 包括具体的验收标准
- 引用正在满足的需求

**🚨 数据库/实体创建原则：**
仅在故事需要时创建表/实体：

- ❌ 错误：Epic 1 Story 1创建所有50个数据库表
- ✅ 正确：每个故事仅创建/修改它需要的表

**🔗 故事依赖原则：**
故事必须可以按顺序独立完成：

- ❌ 错误：Story 1.2需要先完成Story 1.3
- ✅ 正确：每个故事可以仅基于先前故事完成
- ❌ 错误："等待Story 1.4实施后才能工作"
- ✅ 正确："这个故事独立工作并启用未来故事"

**故事格式（来自模板）：**

```
### Story {N}.{M}: {story_title}

作为{user_type}，
我想要{capability}，
以便{value_benefit}。

**验收标准：**

**Given** {precondition}
**When** {action}
**Then** {expected_outcome}
**And** {additional_criteria}
```

**✅ 良好的故事示例：**

_Epic 1：用户身份验证_

- Story 1.1：通过电子邮件用户注册
- Story 1.2：通过密码用户登录
- Story 1.3：通过电子邮件密码重置

_Epic 2：内容创建_

- Story 2.1：创建新博客文章
- Story 2.2：编辑现有博客文章
- Story 2.3：发布博客文章

**❌ 错误的故事示例：**

- Story："设置数据库"（无用户价值）
- Story："创建所有模型"（太大，无用户价值）
- Story："构建身份验证系统"（太大）
- Story："登录UI（依赖Story 1.3 API端点）"（未来依赖！）
- Story："编辑文章（需要先实施Story 1.4）"（顺序错误！）

### 3. 顺序处理Epics

对于批准的epics_list中的每个epic：

#### A. Epic概述

显示：

- Epic编号和标题
- Epic目标陈述
- 此epic涵盖的FRs
- 任何相关的NFRs或额外需求

#### B. 故事分解

与用户合作将epic分解为故事：

- 识别不同的用户能力
- 确保epic内的逻辑流程
- 适当调整故事大小

#### C. 生成每个故事

对于epic中的每个故事：

1. **故事标题**：清晰，行动导向
2. **用户故事**：完成As a/I want/So that格式
3. **验收标准**：编写具体的、可测试的标准

**AC编写指南：**

- 使用Given/When/Then格式
- 每个AC应该可以独立测试
- 包括边缘情况和错误条件
- 适用时引用特定需求

#### D. 协作式审查

编写每个故事后：

- 向用户展示故事
- 询问："这个故事是否正确捕获了需求？"
- "范围是否适合单个开发会话？"
- "验收标准是否完整且可测试？"

#### E. 追加到文档

故事获得批准后：

- 按照模板结构将其追加到{outputFile}
- 使用正确的编号（Epic N，Story M）
- 保持正确的markdown格式

### 4. Epic完成

epic的所有故事完成后：

- 显示epic摘要
- 显示创建的故事数量
- 验证epic的所有FRs都被覆盖
- 获得用户确认以继续到下一个epic

### 5. 对所有Epics重复

继续对批准列表中的每个epic执行该过程，按顺序处理（Epic 1、Epic 2等）。

### 6. 最终文档完成

所有epics和stories生成后：

- 验证文档完全遵循模板结构
- 确保所有占位符都已替换
- 确认所有FRs都被覆盖
- 检查格式一致性

## 模板结构合规性：

最终的{outputFile}必须完全遵循此结构：

1. **概述**部分，包含项目名称
2. **需求清单**，所有三个小节都已填充
3. **FR覆盖映射**，显示需求到epic的映射
4. **Epic列表**，包含批准的epic结构
5. 每个epic的**Epic部分**（N = 1、2、3...）
   - Epic标题和目标
   - 该epic的所有stories（M = 1、2、3...）
     - 故事标题和用户故事
     - 使用Given/When/Then格式的验收标准

### 7. 展示最终菜单选项

所有epics和stories完成后：

显示：`**选择一个选项：** [A] 高级提取 [P] 派对模式 [C] 继续`

#### 菜单处理逻辑：

- 如果A：完整阅读并遵循：{advancedElicitationTask}
- 如果P：完整阅读并遵循：{partyModeWorkflow}
- 如果C：将内容保存到{outputFile}，更新frontmatter，然后完整阅读并遵循：{nextStepFile}
- 如果任何其他评论或查询：帮助用户响应然后[重新显示菜单选项](#7-展示最终菜单选项)

#### 执行规则：

- 始终在展示菜单后停止并等待用户输入
- 只有当用户选择'C'时才继续到下一步
- 其他菜单项执行后，返回到此菜单
- 用户可以聊天或提问 - 始终响应然后再次显示菜单选项

## 关键步骤完成说明

只有当选择[C继续选项]并且[所有epics和stories按照确切的模板结构保存到文档]时，您才会完整阅读并遵循：`{nextStepFile}`以开始最终验证阶段。

---

## 🚨 系统成功/失败指标

### ✅ 成功：

- 所有epics按顺序处理
- 为每个epic创建了stories
- 完全遵循模板结构
- 所有FRs都被stories覆盖
- Stories大小适当
- 验收标准具体且可测试
- 文档完整，准备开发

### ❌ 系统失败：

- 偏离模板结构
- 缺少epics或stories
- Stories太大或不清晰
- 缺少验收标准
- 未遵循正确的格式

**主规则**：跳过步骤、优化顺序或不遵循确切指令是被禁止的，并构成系统失败。
