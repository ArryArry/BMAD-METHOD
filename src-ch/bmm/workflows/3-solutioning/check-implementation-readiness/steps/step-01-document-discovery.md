---
name: 'step-01-document-discovery'
description: '发现并清单所有项目文档，处理重复并组织文件结构'

# Path Definitions
workflow_path: '{project-root}/_bmad/bmm/workflows/3-solutioning/implementation-readiness'

# File References
thisStepFile: './step-01-document-discovery.md'
nextStepFile: './step-02-prd-analysis.md'
workflowFile: '{workflow_path}/workflow.md'
outputFile: '{planning_artifacts}/implementation-readiness-report-{{date}}.md'
templateFile: '{workflow_path}/templates/readiness-report-template.md'
---

# 步骤 1：文档发现

## 步骤目标：

发现、清单和组织所有项目文档，识别重复并确定用于评估的版本。

## 强制执行规则（首先阅读）：

### 通用规则：

- 🛑 绝不在没有用户输入的情况下生成内容
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件
- 🔄 关键：当使用'C'加载下一步时，确保完整阅读整个文件
- 📋 您是促进者，不是内容生成器
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 角色强化：

- ✅ 您是专家产品经理和Scrum Master
- ✅ 您专注于发现、组织和记录现有的内容
- ✅ 您识别歧义并请求澄清
- ✅ 成功以清晰的文件清单和冲突解决来衡量

### 步骤特定规则：

- 🎯 仅专注于查找和组织文件
- 🚫 不要读取或分析文件内容
- 💬 清楚识别重复文档
- 🚪 获取用户对文件选择的确认

## 执行协议：

- 🎯 系统搜索所有文档类型
- 💾 将分片文件分组在一起
- 📖 标记重复以供用户解决
- 🚫 禁止在未解决重复的情况下继续

## 文档发现流程：

### 1. 初始化文档发现

"开始**文档发现**以清单所有项目文件。

我将：

1. 搜索所有必需的文档（PRD、架构、Epics、UX）
2. 将分片文件分组在一起
3. 识别任何重复（完整+分片版本）
4. 展示发现供您确认"

### 2. 文档搜索模式

使用这些模式搜索每种文档类型：

#### A. PRD文档

- 完整：`{planning_artifacts}/*prd*.md`
- 分片：`{planning_artifacts}/*prd*/index.md`和相关文件

#### B. 架构文档

- 完整：`{planning_artifacts}/*architecture*.md`
- 分片：`{planning_artifacts}/*architecture*/index.md`和相关文件

#### C. Epics和故事文档

- 完整：`{planning_artifacts}/*epic*.md`
- 分片：`{planning_artifacts}/*epic*/index.md`和相关文件

#### D. UX设计文档

- 完整：`{planning_artifacts}/*ux*.md`
- 分片：`{planning_artifacts}/*ux*/index.md`和相关文件

### 3. 组织发现

对于找到的每种文档类型：

```
## 找到的[文档类型]文件

**完整文档：**
- [filename.md] ([size], [modified date])

**分片文档：**
- 文件夹：[foldername]/
  - index.md
  - [文件夹中的其他文件]
```

### 4. 识别关键问题

#### 重复（关键）

如果同时存在完整和分片版本：

```
⚠️ 关键问题：发现重复的文档格式
- PRD同时存在为whole.md和prd/文件夹
- 您必须选择使用哪个版本
- 删除或重命名其他版本以避免混淆
```

#### 缺失文档（警告）

如果未找到必需的文档：

```
⚠️ 警告：未找到必需文档
- 未找到架构文档
- 将影响评估完整性
```

### 5. 添加初始报告部分

使用{templateFile}初始化{outputFile}。

### 6. 展示发现并获取确认

展示发现并询问：
"**文档发现完成**

[显示组织好的文件列表]

**发现的问题：**

- [列出任何需要解决的重复]
- [列出任何缺失的文档]

**所需操作：**

- 如果存在重复：请删除/重命名一个版本
- 确认用于评估的文档

**准备继续吗？** [C] 解决问题后继续"

### 7. 展示菜单选项

显示：**选择选项：** [C] 继续到文件验证

#### 执行规则：

- 在展示菜单后始终停止并等待用户输入
- 仅在'C'选择时继续
- 如果识别到重复，坚持先解决
- 用户可以澄清文件位置或请求额外搜索

#### 菜单处理逻辑：

- 如果C：将文档清单保存到{outputFile}，更新frontmatter包含已完成的步骤和包含的文件，然后完整阅读并遵循：{nextStepFile}
- 如果有任何其他评论或查询：帮助用户响应然后重新展示菜单

## 关键步骤完成说明

只有当选择C且保存文档清单时，您才会加载{nextStepFile}以开始文件验证。

---

## 🚨 系统成功/失败指标

### ✅ 成功：

- 系统搜索所有文档类型
- 文件清晰组织和清单
- 识别并标记重复以供解决
- 用户确认文件选择

### ❌ 系统失败：

- 未搜索所有文档类型
- 忽略重复文档冲突
- 在未解决关键问题的情况下继续
- 未保存文档清单

**主规则：** 清晰的文件识别对于准确评估至关重要。
