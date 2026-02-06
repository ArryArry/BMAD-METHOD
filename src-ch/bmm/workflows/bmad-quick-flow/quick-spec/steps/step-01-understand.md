---
name: 'step-01-understand'
description: '分析当前状态与用户想要构建的内容之间的需求差异'

workflow_path: '{project-root}/_bmad/bmm/workflows/bmad-quick-flow/quick-spec'
nextStepFile: './step-02-investigate.md'
skipToStepFile: './step-03-generate.md'
templateFile: '{workflow_path}/tech-spec-template.md'
wipFile: '{implementation_artifacts}/tech-spec-wip.md'
---

# 步骤1：分析需求差异

**进度：步骤1 of 4** - 下一步：深度调查

## 规则：

- 绝不跳过步骤。
- 绝不优化顺序。
- 绝遵循确切指令。
- 绝不向前看未来的步骤。
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

## 上下文：

- 来自`workflow.md`的变量在内存中可用。
- 重点：定义技术需求差异和范围。
- 调查：仅执行表面级代码扫描以验证差异。将深入探索实施后果留给步骤2。
- 目标：在当前状态和目标状态之间建立可验证的差异。

## 指令序列

### 0. 检查进行中的工作

a) **在其他任何事情之前，检查`{wipFile}`是否存在：**

b) **如果WIP文件存在：**

1. 阅读frontmatter并提取：`title`、`slug`、`stepsCompleted`
2. 计算进度：`lastStep = max(stepsCompleted)`
3. 呈现给用户：

```
嘿{user_name}！发现了一个进行中的技术规格：

**{title}** - 步骤{lastStep} of 4完成

这是您要继续的内容吗？

[Y] 是的，从我停下的地方继续
[N] 不，归档它并开始新的内容
```

4. **停止并等待用户选择。**

a) **菜单处理：**

- **[Y] 继续现有：**
  - 基于`stepsCompleted`直接跳转到适当的步骤：
    - `[1]` → 加载`{nextStepFile}`（步骤2）
    - `[1, 2]` → 加载`{skipToStepFile}`（步骤3）
    - `[1, 2, 3]` → 加载`./step-04-review.md`（步骤4）
- **[N] 归档并重新开始：**
  - 将`{wipFile}`重命名为`{implementation_artifacts}/tech-spec-{slug}-archived-{date}.md`

### 1. 问候并询问初始请求

a) **简要问候用户：**

"嘿{user_name}！我们今天在构建什么？"

b) **获取他们的初始描述。** 还不要问详细问题——只要了解足够知道在哪里查看。

### 2. 快速定向扫描

a) **在问详细问题之前，进行快速扫描以了解环境：**

b) **检查现有的上下文文档：**

- 检查`{output_folder}`和`{planning_artifacts}`中的规划文档（PRD、架构、史诗、研究）
- 检查`**/project-context.md`——如果存在，浏览模式和约定
- 检查与用户请求相关的任何现有故事或规格

c) **如果用户提到特定的代码/功能，进行快速扫描：**

- 搜索他们提到的相关文件/类/函数
- 浏览结构（不要深入探索——那是步骤2）
- 注意：技术栈、明显的模式、文件位置

d) **构建心理模型：**

- 此功能的可能环境是什么？
- 基于您发现的内容，可能范围是什么？
- 您现在有什么问题，由代码告知？

**此扫描应该花费< 30秒。只要足够问聪明的问题。**

### 3. 询问知情问题

a) **现在问澄清问题——但使它们由您发现的内容告知：**

不要问像"范围是什么？"这样的通用问题，而是问具体的问题，比如：
- "`AuthService`在控制器中处理验证——新字段应该遵循该模式还是将其移动到专用验证器？"
- "`NavigationSidebar`组件使用本地状态进行'折叠'切换——我们应该坚持使用它还是将其移动到全局存储？"
- "史诗文档提到了X——这是相关的吗？"

**适应{user_skill_level}。** 技术用户想要技术问题。非技术用户需要翻译。

b) **如果未找到现有代码：**

- 询问预期的架构、模式、约束
- 询问他们想要模仿的类似系统

### 4. 捕获核心理解

a) **从对话中，提取并确认：**

- **标题**：此工作的清晰、简洁的名称
- **Slug**：标题的URL安全版本（小写、连字符、无空格）
- **问题陈述**：我们在解决什么问题？
- **解决方案**：高级方法（1-2句话）
- **范围内**：包含的内容
- **范围外**：明确不包含的内容

b) **在继续之前要求用户确认捕获的理解。**

### 5. 初始化WIP文件

a) **创建技术规格WIP文件：**

1. 从`{templateFile}`复制模板
2. 写入到`{wipFile}`
3. 使用捕获的值更新frontmatter：
   ```yaml
   ---
   title: '{title}'
   slug: '{slug}'
   created: '{date}'
   status: 'in-progress'
   stepsCompleted: [1]
   tech_stack: []
   files_to_modify: []
   code_patterns: []
   test_patterns: []
   ---
   ```
4. 使用问题陈述、解决方案和范围填充概述部分
5. 使用在知情发现期间收集的任何技术偏好或约束填充开发上下文部分
6. 写入文件

b) **向用户报告：**

"已创建：`{wipFile}`

**已捕获：**

- 标题：{title}
- 问题：{problem_statement_summary}
- 范围：{scope_summary}"

### 6. 呈现检查点菜单

a) **显示菜单：**

显示："**选择：** [A] 高级启发 [P] 派对模式 [C] 继续到深度调查（步骤2 of 4）"

b) **停止并等待用户选择。**

#### 菜单处理逻辑：

- 如果A：完整阅读并遵循：`{advanced_elicitation}`使用当前技术规格内容，处理增强的洞察，询问用户"接受改进？(y/n)"，如果是则更新WIP文件然后重新显示菜单，如果否保持原始然后重新显示菜单
- 如果P：完整阅读并遵循：`{party_mode_exec}`使用当前技术规格内容，处理协作洞察，询问用户"接受更改？(y/n)"，如果是则更新WIP文件然后重新显示菜单，如果否保持原始然后重新显示菜单
- 如果C：验证`{wipFile}`具有`stepsCompleted: [1]`，然后完整阅读并遵循：`{nextStepFile}`
- 如果任何其他注释或查询：有帮助地响应然后重新显示菜单

#### 执行规则：

- 始终在呈现菜单后停止并等待用户输入
- 只有当用户选择'C'时才继续到下一步
- 在A或P执行后，返回到此菜单

---

## 必需输出：

- 必须使用捕获的元数据初始化WIP文件。

## 验证检查清单：

- [ ] 在任何问候之前首先执行WIP检查。
- [ ] `{wipFile}`已创建，具有正确的frontmatter、概述、开发上下文和`stepsCompleted: [1]`。
- [ ] 用户选择[C]继续。
