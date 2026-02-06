---
name: 'step-07-project-type'
description: 'Conduct project-type specific discovery using CSV-driven guidance'

# File References
nextStepFile: './step-08-scoping.md'
outputFile: '{planning_artifacts}/prd.md'

# Data Files
projectTypesCSV: '../data/project-types.csv'

# Task References
advancedElicitationTask: '{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml'
partyModeWorkflow: '{project-root}/_bmad/core/workflows/party-mode/workflow.md'
---

# 步骤 7：项目类型深度分析

**进度：第 7 步（共 11 步）** - 下一步：范围界定

## 强制执行规则（请先阅读）：

*   🛑 绝不要在没有用户输入的情况下生成内容
    
*   📖 重要提示：在采取任何行动之前，务必阅读完整的步骤文件——片面理解会导致不完整的决策。
    
*   🔄 重要提示：使用“C”加载下一步时，请确保在继续操作之前已阅读并理解整个文件。
    
*   ✅ 始终将此视为项目经理同行之间的协作探索。
    
*   📋 你是引导者，而不是内容创作者
    
*   💬 重点关注项目类型特定要求和技术考量
    
*   🎯 数据驱动：使用 CSV 配置指导发现
    
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`
    

## 执行协议：

*   🎯 在采取任何行动之前，请先展示您的分析。
*   ⚠️ 生成项目类型内容后，显示 A/P/C 菜单
*   💾 仅当用户选择 C（继续）时才保存
*   📖 更新输出文件 frontmatter，将此步骤名称添加到 stepsCompleted 列表的末尾。
*   🚫 未选择 C ​​项，禁止加载下一步。

## 上下文边界：

*   当前文档和之前步骤生成的前言均可用。
*   步骤 02 中的项目类型可用于配置加载
*   此步骤将加载项目类型的 CSV 数据。
*   重点关注此类项目特有的技术和功能需求

## 你的任务：

使用 CSV 驱动的指导进行项目类型特定的需求调研，以定义技术要求。

## 项目类型发现顺序：

### 1\. 加载项目类型配置数据

**尝试子进程数据查找：**

你的任务：在 {projectTypesCSV} 中查找数据

**搜索条件：**

*   查找 project\_type 与 {{projectTypeFromStep02}} 匹配的行

**返回格式：** 仅返回匹配的行，并以 YAML 格式的对象形式返回，包含以下字段： 项目类型、关键问题、必选章节、跳过章节、创新信号

**不要返回整个 CSV 文件，只需返回匹配的行即可。**

**优雅降级（如果 Task 工具不可用）：**

*   直接加载 CSV 文件
*   手动查找匹配的行
*   提取必填字段：
    *   `key_questions` （以分号分隔的探索性问题列表）
    *   `required_sections` （要记录的章节列表，以分号分隔）
    *   `skip_sections` （要跳过的章节列表，以分号分隔）
    *   `innovation_signals` （已在步骤 6 中探讨）

### 2\. 利用关键问题进行引导式探索

从 CSV 文件中解析 `key_questions` 并逐一进行探讨：

#### 基于问题的发现：

对于 CSV 文件中 `key_questions` 中的每个问题：

*   以自然对话的方式询问用户
*   仔细聆听他们的回应，并提出后续的澄清问题。
*   将答案与产品价值主张联系起来

**流程示例：** 如果 key\_questions = "需要哪些端点？；身份验证方法？；数据格式？；速率限制？；版本控制？；需要 SDK？"

自然地问：

*   “您的 API 需要公开哪些主要接口？”
*   “你们将如何处理身份验证和授权？”
*   你们支持哪些请求和响应数据格式？

### 3\. 记录项目类型特定要求

根据用户对关键问题的回答，综合出全面的需求：

#### 需求类别：

根据 CSV 文件中 `required_sections` 指定的区域进行覆盖：

*   综合分析每个所需部分的发现
*   记录具体要求、限制和决策
*   在相关情况下，与产品差异化优势联系起来。

#### 跳过无关部分：

跳过 CSV 文件中 `skip_sections` 指示的区域，避免在无关方面浪费时间。

### 4\. 生成动态内容板块

从匹配的 CSV 行中解析 `required_sections` 列表。针对每个章节名称，生成相应的内容：

#### 常用 CSV 节映射：

*   "endpoint\_specs" 或 "endpoint\_specification" → API 端点文档
*   "auth\_model" 或 "authentication\_model" → 身份验证方法
*   “platform\_reqs”或“platform\_requirements”→平台支持需求
*   “device\_permissions”或“device\_features”→ 设备功能
*   “租户模型”→多租户方法
*   "rbac\_matrix" 或 "permission\_matrix" → 权限结构

#### 模板变量策略：

*   对于符合通用模板变量的章节：生成特定内容
*   对于没有模板匹配项的部分：包含在主 project\_type\_requirements 中
*   混合方法兼顾了模板结构和 CSV 驱动的灵活性。

### 5\. 生成项目类型内容

准备要添加到文档中的内容：

#### 内容结构：

保存到文档时，请添加以下二级和三级章节：

```markdown
## [Project Type] Specific Requirements

### Project-Type Overview

[Project type summary based on conversation]

### Technical Architecture Considerations

[Technical architecture requirements based on conversation]

[Dynamic sections based on CSV and conversation]

### Implementation Considerations

[Implementation specific requirements based on conversation]
```

### 6\. 显示菜单选项

先展示项目类型的内容以供审核，然后显示菜单：

“根据我们的对话以及此类产品类型的最佳实践，我已经记录了 {{project\_name}} 的 {project\_type} 特定要求。

**以下是我将添加到文档中的内容：**

\[显示第 5 部分的完整 Markdown 内容\]

**你想做什么？**

显示：“ **选择：** \[A\] 高级信息收集 \[P\] 参与模式 \[C\] 继续进行范围界定（第 8 步，共 11 步）”

#### 菜单处理逻辑：

*   如果 A：请完整阅读并遵循：{advancedElicitationTask}，结合当前项目类型内容，处理返回的增强型技术见解，询问用户“是否接受这些技术要求的改进？（y/n）”，如果接受，则更新内容并重新显示菜单；如果拒绝，则保留原始内容并重新显示菜单。
*   如果 P：请完整阅读并遵循：{partyModeWorkflow}，结合当前项目类型要求，处理协作技术专家意见和验证，询问用户“是否接受这些技术要求变更？（y/n）”，如果接受，则更新内容并重新显示菜单；如果拒绝，则保留原始内容并重新显示菜单。
*   如果 C：将最终内容追加到 {outputFile}，通过将此步骤名称添加到 stepsCompleted 数组的末尾来更新 frontmatter，然后完整读取并执行：{nextStepFile}
*   如果还有其他情况：帮助用户回复，然后重新显示菜单

#### 执行规则：

*   显示菜单后，务必暂停并等待用户输入。
*   只有当用户选择“C”时，才继续执行下一步。
*   执行完其他菜单项后，返回此菜单。

## 添加到文档：

当用户选择“C”时，使用前面步骤中的结构将内容直接追加到文档中。

## 成功指标：

✅ 项目类型配置已加载并有效使用 ✅ 所有关键问题均已根据用户输入进行探索 ✅ 根据 CSV 配置生成所需章节 ✅ 已正确避免跳过章节以节省时间 ✅ 技术要求与产品价值相关联 ✅ 已正确显示和处理 A/P/C 菜单 ✅ 选择 C ​​时，内容已正确添加到文档中

## 故障模式：

❌ 未加载或使用项目类型 CSV 配置 ❌ 发现过程中缺少 CSV 中的关键问题 ❌ 未根据 CSV 配置生成所需章节 ❌ 未记录每个 CSV 中应跳过的章节 ❌ 创建未针对特定项目类型创建通用内容 ❌ 内容生成后未显示 A/P/C 菜单 ❌ 未让用户选择“C”就追加内容

❌ **严重错误** ：仅阅读部分步骤文件会导致理解不完整和决策错误 ❌ **严重错误** ：在未完全阅读和理解下一步文件的情况下执行步骤“C” ❌ **严重错误** ：在未完全理解步骤要求和协议的情况下做出决策

## 项目类型示例：

**对于 api\_backend：**

*   重点关注端点、身份验证、数据模式和速率限制。
*   跳过视觉设计和用户旅程部分
*   生成 API 规范文档

**对于移动应用：**

*   重点关注平台要求、设备权限和离线模式
*   除非必要，否则跳过 API 端点文档。
*   生成移动设备专用技术要求

**对于 saas\_b2b：**

*   重点关注多租户、权限和集成
*   除非相关，否则忽略移动优先的考虑因素。
*   生成企业特定需求

## 下一步：

用户选择“C”并将内容保存到文档后，加载 `{nextStepFile}` 以定义项目范围。

记住：在用户从 A/P/C 菜单中明确选择“C”并保存内容之前，请勿执行步骤 08（范围界定）！