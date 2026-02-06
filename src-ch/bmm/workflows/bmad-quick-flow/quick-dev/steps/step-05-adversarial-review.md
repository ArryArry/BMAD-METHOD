---
name: 'step-05-adversarial-review'
description: '构建差异并调用对抗性审查任务'
workflow_path: '{project-root}/_bmad/bmm/workflows/bmad-quick-flow/quick-dev'
thisStepFile: './step-05-adversarial-review.md'
nextStepFile: './step-06-resolve-findings.md'
---

# 步骤5：对抗性代码审查

**目标：** 构建所有更改的差异，调用对抗性审查任务，呈现发现。

---

## 可用状态

来自之前的步骤：

- `{baseline_commit}` - 工作流开始时的Git HEAD（对差异至关重要）
- `{execution_mode}` - "tech-spec"或"direct"
- `{tech_spec_path}` - 技术规格文件（如果模式A）

---

### 1. 构建差异

构建自工作流开始以来所有更改的完整差异。

### 如果 `{baseline_commit}` 是Git提交哈希：

**跟踪的文件更改：**

```bash
git diff {baseline_commit}
```

**新的未跟踪文件：**
仅包含您在此工作流期间（步骤2-4）创建的未跟踪文件。
不要包含预先存在的未跟踪文件。
对于创建的每个新文件，将其完整内容作为"新文件"添加包含。

### 如果 `{baseline_commit}` 是 "NO_GIT"：

使用尽力而为的差异构建：

- 列出您在步骤2-4期间修改的所有文件
- 对于每个文件，显示您所做的更改（如果您记得，则为之前/之后，或仅当前状态）
- 包含您创建的任何新文件及其完整内容
- 注意：这不如Git差异精确，但仍能实现有意义的审查

### 捕获为 {diff_output}

将所有更改合并到 `{diff_output}`。

**注意：** 不要`git add`任何内容——这是只读检查。

---

### 2. 调用对抗性审查

构建了 `{diff_output}` 后，调用审查任务。如果可能，使用信息不对称：仅运行此步骤，并且仅此步骤，在具有对项目读取访问权限的单独子智能体或进程中，但除了 `{diff_output}` 之外没有上下文。

```xml
<invoke-task>使用 {project-root}/_bmad/core/tasks/review-adversarial-general.xml 审查 {diff_output}</invoke-task>
```

**平台回退：** 如果任务调用不可用，加载任务文件并内联遵循其指令，将 `{diff_output}` 作为内容传递。
任务应该：审查 `{diff_output}` 并返回发现列表。

---

### 3. 处理发现

从任务输出捕获发现。
**如果零发现：** 停止——这很可疑。重新分析或请求用户指导。
评估严重性（关键、高、中、低）和有效性（真实、噪音、未决定）。
除非明确要求这样做，否则不要根据严重性或有效性排除发现。
按严重性排序发现。
对排序的发现进行编号（F1、F2、F3等）。
如果TodoWrite或类似工具可用，将每个发现转换为TODO，在TODO中包含ID、严重性、有效性和描述；否则将发现呈现为具有列的表格：ID、严重性、有效性、描述

---

## 下一步

有了发现后，完整阅读并遵循：`step-06-resolve-findings.md` 以供用户选择解决方法。

---

## 成功指标

- 从baseline_commit构建了差异
- 新文件包含在差异中
- 使用差异输入调用了任务
- 收到了发现
- 发现被处理为TODO或表格并呈现给用户

## 失败模式

- 缺少baseline_commit（无法构建准确的差异）
- 差异中未包含新的未跟踪文件
- 在未提供差异输入的情况下调用任务
- 在未质疑的情况下接受零发现
- 呈现的发现少于审查任务返回的发现，且没有明确指示这样做
