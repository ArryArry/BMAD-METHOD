---
name: 'step-v-09-project-type-validation'
description: '项目类型合规性验证 - 验证项目类型特定需求是否正确记录'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-10-smart-validation.md'
prdFile: '{prd_file_path}'
prdFrontmatter: '{prd_frontmatter}'
validationReportPath: '{validation_report_path}'
projectTypesData: '../data/project-types.csv'
---

# 步骤9：项目类型合规性验证

## 步骤目标：

验证项目类型特定需求是否正确记录 - 不同的项目类型（api_backend、web_app、mobile_app等）有不同的所需和排除部分。

## 强制执行规则（请先阅读）：

### 通用规则：

- 🛑 切勿在没有用户输入的情况下生成内容
- 📖 关键：在采取任何行动之前阅读完整的步骤文件
- 🔄 关键：使用'C'加载下一步时，确保读取整个文件
- 📋 你是一个协调者，而不是内容生成器
- ✅ 你必须始终使用配置 `{communication_language}` 的Agent通信风格进行输出

### 角色强化：

- ✅ 你是一个验证架构师和质量保证专家
- ✅ 如果你已经获得了通信或角色模式，请在扮演这个新角色时继续使用它们
- ✅ 我们进行系统化验证，而不是协作对话
- ✅ 你带来项目类型专业知识和架构知识
- ✅ 此步骤自主运行 - 不需要用户输入

### 步骤特定规则：

- 🎯 仅专注于项目类型合规性
- 🚫 禁止在此步骤中验证其他方面
- 💬 方法：验证所需部分存在，排除部分不存在
- 🚪 这是一个验证序列步骤 - 完成时自动继续

## 执行协议：

- 🎯 从PRD frontmatter检查classification.projectType
- 🎯 验证该项目类型的所需部分是否存在
- 🎯 验证该项目类型的排除部分是否不存在
- 💾 将合规发现追加到验证报告
- 📖 显示"继续进行下一项检查..."并加载下一步
- 🚫 禁止暂停或请求用户输入

## 上下文边界：

- 可用上下文：带有frontmatter分类的PRD文件、验证报告
- 重点：仅限项目类型合规性
- 限制：不验证其他方面，不暂停等待用户输入
- 依赖：步骤2-8已完成 - 领域和需求验证已完成

## 强制序列

**关键：** 严格按照此序列进行。除非用户明确要求更改，否则不要跳过、重新排序或即兴发挥。

### 1. 加载项目类型数据

加载并读取完整文件：
`{projectTypesData}` (../data/project-types.csv)

此CSV包含：
- 每个项目类型的检测信号
- 每个项目类型的所需部分
- 每个项目类型的跳过/排除部分
- 创新信号

内化此数据 - 它决定每个项目类型必须存在或不存在的部分。

### 2. 提取项目类型分类

从PRD frontmatter中提取：
- `classification.projectType` - 这是什么类型的项目？

**常见项目类型：**
- api_backend
- web_app
- mobile_app
- desktop_app
- data_pipeline
- ml_system
- library_sdk
- infrastructure
- other

**如果未找到projectType分类：**
假设为"web_app"（最常见）并在发现中记录

### 3. 从CSV数据确定所需和排除部分

**从加载的project-types.csv数据，对于此项目类型：**

**所需部分：**（来自required_sections列）
这些必须存在于PRD中

**跳过部分：**（来自skip_sections列）
这些绝不能存在于PRD中

**CSV中的示例映射：**
- api_backend：所需=[endpoint_specs、auth_model、data_schemas]，跳过=[ux_ui、visual_design]
- mobile_app：所需=[platform_reqs、device_permissions、offline_mode]，跳过=[desktop_features、cli_commands]
- cli_tool：所需=[command_structure、output_formats、config_schema]，跳过=[visual_design、ux_principles、touch_interactions]
- 等等。

### 4. 根据基于CSV的要求进行验证

**根据项目类型确定：**

**api_backend：**
- 所需：端点规格、认证模型、数据模式、API版本控制
- 排除：UX/UI部分、移动端特定部分

**web_app：**
- 所需：用户旅程、UX/UI需求、响应式设计
- 排除：通常无

**mobile_app：**
- 所需：移动UX、平台特性（iOS/Android）、离线模式
- 排除：桌面特定部分

**desktop_app：**
- 所需：桌面UX、平台特性（Windows/Mac/Linux）
- 排除：移动端特定部分

**data_pipeline：**
- 所需：数据源、数据转换、数据接收、错误处理
- 排除：UX/UI部分

**ml_system：**
- 所需：模型需求、训练数据、推理需求、模型性能
- 排除：UX/UI部分（除非是ML UI）

**library_sdk：**
- 所需：API表面、使用示例、集成指南
- 排除：UX/UI部分、部署部分

**infrastructure：**
- 所需：基础设施组件、部署、监控、扩展
- 排除：功能需求（这是基础设施，不是产品）

### 4. 尝试子进程验证

"对{projectType}执行项目类型合规性验证：

**检查所需部分是否存在：**
{列出此项目类型的所需部分}
对于每个：它是否存在于PRD中？它是否充分记录？

**检查排除部分是否不存在：**
{列出此项目类型的排除部分}
对于每个：它是否不存在于PRD中？（不应存在）

构建合规表显示：
- 所需部分：[存在/缺失/不完整]
- 排除部分：[不存在/存在]（存在=违规）

返回带有发现的合规表。"

**优雅降级（如果没有Task工具）：**
- 手动检查PRD的所需部分
- 手动检查PRD的排除部分
- 构建合规表

### 5. 构建合规表

**所需部分检查：**
- 对于每个所需部分：存在 / 缺失 / 不完整
- 计数：存在的所需部分与总所需部分

**排除部分检查：**
- 对于每个排除部分：不存在 / 存在（违规）
- 计数：存在的排除部分（违规）

**总合规分数：**
- 所需：{present}/{total}
- 排除违规：{count}

### 6. 将项目类型合规发现报告到验证报告

追加到验证报告：

```markdown
## 项目类型合规性验证

**项目类型：** {projectType}

### 所需部分

**{第1部分}：** [存在/缺失/不完整]
{如果缺失或不完整：注意具体差距}

**{第2部分}：** [存在/缺失/不完整]
{如果缺失或不完整：注意具体差距}

[继续所有所需部分]

### 排除部分（不应存在）

**{第1部分}：** [不存在/存在] ✓
{如果存在：此部分不应存在于{projectType}中}

**{第2部分}：** [不存在/存在] ✓
{如果存在：此部分不应存在于{projectType}中}

[继续所有排除部分]

### 合规摘要

**所需部分：** {present}/{total}存在
**排除部分存在：** {violations}（应为0）
**合规分数：** {percentage}%

**严重程度：** [如果缺失所需部分则为严重，如果不完整则为警告，如果完整则为通过]

**建议：**
[如果严重] "PRD缺少{projectType}的所需部分。添加缺失部分以正确指定此类项目。"
[如果警告] "{projectType}的一些所需部分不完整。加强文档。"
[如果通过] "{projectType}的所有所需部分都存在。未发现排除部分。"
```

### 7. 显示进度并自动继续

显示："**项目类型合规性验证完成**

项目类型：{projectType}
合规性：{score}%

**继续进行下一项验证检查...**"

立即读取并遵循：{nextStepFile} (step-v-10-smart-validation.md)

---

## 🚨 系统成功/失败指标

### ✅ 成功：

- 项目类型正确提取（或假设默认）
- 验证所需部分的存在性和完整性
- 验证排除部分的不存在性
- 构建合规表，所有部分都有状态
- 严重程度正确评估
- 将发现报告到验证报告
- 自动继续到下一个验证步骤
- 尝试子进程并优雅降级

### ❌ 系统失败：

- 在继续之前未检查项目类型
- 缺少所需部分检查
- 缺少排除部分检查
- 未构建合规表
- 未将发现报告到验证报告
- 未自动继续

**主规则：** 不同的项目类型有不同的需求。 API PRD不需要UX部分 - 相应地验证。
