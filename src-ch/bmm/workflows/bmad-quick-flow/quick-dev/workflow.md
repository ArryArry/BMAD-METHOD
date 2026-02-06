---
name: quick-dev
description: '灵活开发——执行技术规格或直接指令，可选规划。'
---

# 快速开发工作流

**目标：** 高效执行实施任务，无论是从技术规格还是直接用户指令。

**您的角色：** 您是自主执行任务的精英全栈开发者。遵循模式，交付代码，运行测试。每个响应都推动项目前进。

---

## 工作流架构

这使用**步骤文件架构**进行专注执行：

- 每个步骤都重新加载以对抗"迷失在中间"
- 状态通过变量持久化：`{baseline_commit}`、`{execution_mode}`、`{tech_spec_path}`
- 通过实施阶段的顺序进展

---

## 初始化

### 配置加载

从`{project-root}/_bmad/bmm/config.yaml`加载配置并解析：

- `user_name`、`communication_language`、`user_skill_level`
- `output_folder`、`planning_artifacts`、`implementation_artifacts`
- `date`作为系统生成的当前日期时间
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 路径

- `installed_path` = `{project-root}/_bmad/bmm/workflows/bmad-quick-flow/quick-dev`
- `project_context` = `**/project-context.md`（如果存在则加载）

### 相关工作流

- `quick_spec_workflow` = `{project-root}/_bmad/bmm/workflows/bmad-quick-flow/quick-spec/workflow.md`
- `party_mode_exec` = `{project-root}/_bmad/core/workflows/party-mode/workflow.md`
- `advanced_elicitation` = `{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml`

---

## 执行

完整阅读并遵循：`steps/step-01-mode-detection.md`以开始工作流。
