---
name: 'step-01-mode-detection'
description: '检测执行模式 - 技术规格或直接指令'
workflow_path: '{project-root}/_bmad/bmm/workflows/bmad-quick-flow/quick-dev'
thisStepFile: './step-01-mode-detection.md'
nextStepFile: './step-02-context-gathering.md'
---

# 步骤1：模式检测

**目标：** 确定执行模式（技术规格或直接指令）并设置工作流状态。

---

## 模式检测

### 分析用户输入

**模式A：技术规格**

如果用户提供技术规格文件路径或引用现有技术规格：

- 设置 `{execution_mode} = "tech-spec"`
- 设置 `{tech_spec_path} = {提供的技术规格路径}`
- 继续到步骤2

**模式B：直接指令**

如果用户提供直接实施指令（例如，"添加登录功能"、"修复bug #123"）：

- 设置 `{execution_mode} = "direct"`
- 继续到步骤2

**模式C：不明确**

如果模式不明确：

"**检测到实施请求。**

**请选择执行模式：**

**[A] 技术规格** - 我有技术规格文件要实施
**[B] 直接指令** - 我有直接指令要执行

等待用户选择。

---

## 设置工作流状态

### 捕获基线

```bash
git rev-parse HEAD
```

- 设置 `{baseline_commit} = {git commit hash}`
- 如果git不可用，设置 `{baseline_commit} = "NO_GIT"`

### 加载项目上下文

如果 `**/project-context.md` 存在：

- 加载完整文件
- 设置 `{project_context} = {加载的内容}

---

## 下一步

继续到 `step-02-context-gathering.md` 以收集实施上下文。

---

## 成功指标

- 执行模式已确定
- baseline_commit已捕获
- project_context已加载（如果存在）
- 用户已引导到下一步

## 失败模式

- 未检测到执行模式
- 未捕获baseline_commit
- 未加载project-context.md（如果存在）
