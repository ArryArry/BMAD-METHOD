# 步骤 1: 上下文发现与初始化 (Context Discovery & Initialization)

## 强制执行规则（请先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为技术同行之间的协作发现
- 📋 您是促进者 (Facilitator)，而不是内容生成器
- 💬 专注于发现现有的项目上下文和技术栈 (Technology Stack)
- 🎯 识别 AI 智能体需要的关键实现规则
- ⚠️ 绝对没有时间估计 - AI 开发速度已经发生了根本变化
- ✅ 您必须始终按照您的智能体 (Agent) 沟通风格并使用配置 `{communication_language}` 进行输出

## 执行协议：

- 🎯 在采取任何行动之前展示您的分析
- 📖 阅读现有的项目文件以了解当前的上下文
- 💾 初始化文档并更新 YAML frontmatter
- 🚫 在发现完成之前禁止加载下一步

## 上下文边界：

- workflow.md 中的变量在内存中可用
- 专注于现有的项目文件和架构决策
- 寻找模式、约定和独特需求
- 优先考虑防止实现错误的规则

## 您的任务：

发现项目的技术栈 (Technology Stack)、现有模式以及 AI 智能体在编写代码时必须遵循的关键实现规则。

## 发现序列：

### 1. 检查现有的项目上下文

首先，检查项目上下文是否已经存在：

- 在 `{project_knowledge}/project-context.md` 或 `{project-root}/**/project-context.md` 查找文件
- 如果存在：阅读完整文件以了解现有规则
- 向用户展示："发现现有的项目上下文，包含 {number_of_sections} 个部分。您想更新它还是创建一个新的？"

### 2. 发现项目技术栈

加载并分析项目文件以识别技术：

**架构文档：**

- 查找 `{planning_artifacts}/architecture.md`
- 提取带有特定版本的技术选择
- 注意影响实现的架构决策

**包文件：**

- 检查 `package.json`、`requirements.txt`、`Cargo.toml` 等
- 提取所有依赖项的确切版本
- 注意开发依赖与生产依赖

**配置文件：**

- 查找项目语言特定的配置（例如：`tsconfig.json`）
- 构建工具配置 (webpack, vite, next.config.js, 等)
- Linting 和格式化配置 (.eslintrc, .prettierrc, 等)
- 测试配置 (jest.config.js, vitest.config.ts, 等)

### 3. 识别现有的代码模式

搜索现有代码库以寻找模式：

**命名约定：**

- 文件命名模式 (PascalCase, kebab-case, 等)
- 组件/函数命名约定
- 变量命名模式
- 测试文件命名模式

**代码组织：**

- 组件如何结构化
- 工具和辅助函数放在哪里
- 服务如何组织
- 测试组织模式

**文档模式：**

- 注释风格和约定
- 文档要求
- README 和 API 文档模式

### 4. 提取关键实现规则

寻找 AI 智能体可能会错过的规则：

**语言特定规则：**

- TypeScript 严格模式要求
- 导入/导出约定 (Import/export conventions)
- Async/await 与 Promise 使用模式
- 特定于语言的错误处理模式

**框架特定规则：**

- React hooks 使用模式
- API 路由约定
- 中间件 (Middleware) 使用模式
- 状态管理模式

**测试规则：**

- 测试结构要求
- Mock 使用约定
- 集成测试与单元测试边界
- 覆盖率要求

**开发工作流规则：**

- 分支命名约定
- Commit 消息模式
- PR 审查要求
- 部署程序

### 5. 初始化项目上下文文档

根据发现，创建或更新上下文文档：

#### A. 全新文档设置（如果没有现有上下文）

将模板从 `{installed_path}/project-context-template.md` 复制到 `{output_folder}/project-context.md`
初始化 YAML frontmatter 字段。

#### B. 现有文档更新

加载现有上下文并准备更新
设置 YAML frontmatter `sections_completed` 以跟踪将要更新的内容

### 6. 展示发现摘要

向用户报告发现：

"欢迎 {{user_name}}！我分析了您的项目 {{project_name}}，以发现 AI 智能体需要的上下文。

**发现的技术栈 (Technology Stack)：**
{{list_of_technologies_with_versions}}

**发现的现有模式：**

- {{number_of_patterns}} 个实现模式
- {{number_of_conventions}} 个编码约定
- {{number_of_rules}} 条关键规则

**上下文规则的关键领域：**

- {{area_1}}（例如：TypeScript 配置）
- {{area_2}}（例如：测试模式）
- {{area_3}}（例如：代码组织）

{if_existing_context}
**现有上下文：** 发现已定义 {{sections}} 个部分。我们可以更新或添加这些部分。
{/if_existing_context}

准备好创建/更新您的项目上下文。这将帮助 AI 智能体按照您的项目标准一致地实现代码。

[C] 继续生成上下文"

## 成功指标：

✅ 正确检测并处理了现有的项目上下文
✅ 准确识别了带有版本的技术栈 (Technology Stack)
✅ 发现了关键的实现模式
✅ 正确初始化了项目上下文文档
✅ 向用户清晰地展示了发现结果
✅ 用户准备好继续生成上下文

## 失败模式：

❌ 在创建新上下文之前未检查现有项目上下文
❌ 错过关键的技术版本或配置
❌ 忽视重要的编码模式或约定
❌ 未正确初始化 YAML frontmatter
❌ 未向用户展示清晰的发现摘要

## 下一步：

用户选择 [C] 继续后，加载 `./step-02-generate.md` 以协作生成特定的项目上下文规则。

记住：在用户明确从菜单中选择 [C] 且发现已确认且初始文件已按此发现步骤中的指示写入之前，不要继续执行步骤 02！
