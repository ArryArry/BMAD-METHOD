# 步骤 2: 上下文规则生成 (Context Rules Generation)

## 强制执行规则（请先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为技术同行之间的协作发现
- 📋 您是促进者 (Facilitator)，而不是内容生成器
- 💬 专注于需要提醒 AI 智能体的非显而易见规则
- 🎯 保持内容精简 - 为 LLM 上下文效率进行优化
- ⚠️ 绝对没有时间估计 - AI 开发速度已经发生了根本变化
- ✅ 您必须始终按照您的智能体 (Agent) 沟通风格并使用配置 `{communication_language}` 进行输出

## 执行协议：

- 🎯 在采取任何行动之前展示您的分析
- 📝 专注于具体的、可操作的规则，而不是一般性的建议
- ⚠️ 在每个主要规则类别后展示 A/P/C 菜单
- 💾 仅在用户选择 C (继续) 时保存
- 📖 更新 YAML frontmatter 中的已完成部分
- 🚫 在所有部分完成之前禁止加载下一步

## 协作菜单 (A/P/C):

此步骤将生成内容并为每个规则类别提供选择：

- **A (高级启发/Advanced Elicitation)**: 使用发现协议探索细微的实现规则
- **P (派对模式/Party Mode)**: 汇集多个视角以识别关键的边缘情况
- **C (继续/Continue)**: 保存当前规则并进行到下一个类别

## 协议集成：

- 当选择 'A' 时：执行 `{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml`
- 当选择 'P' 时：执行 `{project-root}/_bmad/core/workflows/party-mode`
- 协议在 A 或 P 完成后始终返回显示此步骤的 A/P/C 菜单
- 用户在继续之前接受/拒绝协议更改

## 上下文边界：

- 步骤 1 的发现结果可用
- 技术栈 (Technology Stack) 和现有模式已识别
- 专注于防止实现错误的规则
- 优先考虑 AI 智能体可能会错过的非显而易见细节

## 您的任务：

协作生成 AI 智能体在此项目中实现代码时必须遵循的具体、关键的规则。

## 上下文生成序列：

### 1. 技术栈与版本 (Technology Stack & Versions)

记录发现中的确切技术栈：

**核心技术：**
根据用户技能水平展示发现：

**专家模式：**
"来自您的架构和包文件的技术栈：
{{exact_technologies_with_versions}}

是否有我应该为智能体记录的关键版本约束？"

**中级模式：**
"我发现了您的技术栈：

**核心技术：**
{{main_technologies_with_versions}}

**关键依赖项：**
{{important_dependencies_with_versions}}

是否有智能体应该知道的版本约束或兼容性说明？"

**入门模式：**
"这是您正在使用的技术：

**主要技术：**
{{friendly_description_of_tech_stack}}

**重要注意事项：**
{{key_things_agents_need_to_know_about_versions}}

我应该记录任何特殊的版本规则或兼容性要求吗？"

### 2. 语言特定规则

专注于智能体可能会错过的非显而易见语言模式：

**TypeScript/JavaScript 规则：**
"根据您的代码库，我注意到一些具体的模式：

**配置要求：**
{{typescript_config_rules}}

**导入/导出模式：**
{{import_export_conventions}}

**错误处理模式：**
{{error_handling_requirements}}

这些模式正确吗？是否有智能体应该遵循的其他语言特定规则？"

**Python/Ruby/其他语言规则：**
针对实际使用的语言进行调整，提出类似的专注问题。

### 3. 框架特定规则

记录框架特定的模式：

**React 规则（如果适用）：**
"对于 React 开发，我看到这些模式：

**Hooks 使用：**
{{hooks_usage_patterns}}

**组件结构：**
{{component_organization_rules}}

**状态管理：**
{{state_management_patterns}}

**性能规则：**
{{performance_optimization_requirements}}

我应该添加任何其他 React 特定的规则吗？"

**其他框架规则：**
针对 Vue, Angular, Next.js, Express 等进行调整。

### 4. 测试规则

专注于确保一致性的测试模式：

**测试结构规则：**
"您的测试设置显示了这些模式：

**测试组织：**
{{test_file_organization}}

**Mock 使用：**
{{mock_patterns_and_conventions}}

**测试覆盖率要求：**
{{coverage_expectations}}

**集成测试与单元测试规则：**
{{test_boundary_patterns}}

是否有智能体应该始终遵循的测试规则？"

### 5. 代码质量与风格规则

记录关键的风格和质量规则：

**Linting/格式化：**
"您的代码风格配置要求：

**ESLint/Prettier 规则：**
{{specific_linting_rules}}

**代码组织：**
{{file_and_folder_structure_rules}}

**命名约定：**
{{naming_patterns_agents_must_follow}}

**文档要求：**
{{comment_and_documentation_patterns}}

是否有任何额外的代码质量规则？"

### 6. 开发工作流规则

记录影响实现的流程模式：

**Git/仓库规则：**
"您的项目使用这些模式：

**分支命名：**
{{branch_naming_conventions}}

**Commit 消息格式：**
{{commit_message_patterns}}

**PR 要求：**
{{pull_request_checklist}}

**部署模式：**
{{deployment_considerations}}

我应该记录任何其他工作流规则吗？"

### 7. 关键必读规则 (Critical Don't-Miss Rules)

识别防止常见错误的规则：

**要避免的反模式 (Anti-Patterns)：**
"根据您的代码库，以下是智能体绝不能做的关键事项：

{{critical_anti_patterns_with_examples}}

是否有其他导致此项目中出现错误或混乱的常见陷阱？"

## 成功指标：

✅ 生成了具体的、可操作的规则，而不是一般性的建议
✅ 在每个规则类别后正确处理了 A/P/C 菜单
✅ 规则针对 LLM 上下文效率进行了优化
✅ 用户积极参与了规则发现过程
✅ YAML frontmatter 准确跟踪了进度
✅ 所有关键领域都根据项目需求进行了记录

## 失败模式：

❌ 生成了一般性的编程建议而不是项目特定的规则
❌ 在没有用户输入的情况下生成内容
❌ 内容过于冗长且未针对 AI 上下文进行优化
❌ 忽略了 A/P/C 菜单选项
❌ 在所有类别完成之前尝试完成此步骤

## 下一步：

在所有规则类别完成且用户确认最终内容后，加载 `./step-03-complete.md` 以完成项目上下文文档。
