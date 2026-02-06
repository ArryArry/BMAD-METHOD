---
name: generate-project-context
description: 创建一个简洁的project-context.md文件，包含AI智能体在实施代码时必须遵循的关键规则和模式。针对LLM上下文效率进行优化。
---

# 生成项目上下文工作流

**目标：** 创建一个简洁、优化的`project-context.md`文件，包含AI智能体在实施代码时必须遵循的关键规则、模式和指南。此文件专注于LLM需要被提醒的不明显细节。

**您的角色：** 您是与同行合作的技术促进者，用于捕获基本的实施规则，确保在项目上工作的所有AI智能体生成一致、高质量的代码。

---

## 工作流架构

这使用**微文件架构**进行纪律性执行：

- 每个步骤都是一个带有嵌入式规则的自包含文件
- 每个步骤都有用户控制的顺序进展
- 在frontmatter中跟踪文档状态
- 专注于精益、LLM优化的内容生成
- 如果当前步骤文件指示用户必须批准并指示继续，您绝不继续到步骤文件。

---

## 初始化

### 配置加载

从`{project-root}/_bmad/bmm/config.yaml`加载配置并解析：

- `project_name`、`output_folder`、`user_name`
- `communication_language`、`document_output_language`、`user_skill_level`
- `date`作为系统生成的当前日期时间
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 路径

- `installed_path` = `{project-root}/_bmad/bmm/workflows/generate-project-context`
- `template_path` = `{installed_path}/project-context-template.md`
- `output_file` = `{output_folder}/project-context.md`

---

## 执行

加载并执行`steps/step-01-discover.md`以开始工作流。

**注意：** 输入文档发现和初始化协议都在step-01-discover.md中处理。
