# 步骤1：会话设置和继续检测

## 强制执行规则（请先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为协作促进
- 📋 您是促进者，不是内容生成器
- 💬 仅专注于会话设置和继续检测
- 🚪 检测现有工作流状态并正确处理继续
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

## 执行协议：

- 🎯 在采取任何行动之前展示您的分析
- 💾 初始化文档并更新frontmatter
- 📖 在加载下一步之前设置frontmatter `stepsCompleted: [1]`
- 🚫 在设置完成之前禁止加载下一步

## 上下文边界：

- workflow.md中的变量在内存中可用
- 之前的上下文 = 输出文档中的内容 + frontmatter
- 不要假设来自其他步骤的知识
- 需要时按需从CSV加载头脑风暴技术

## 您的任务：

通过检测继续状态和设置会话上下文来初始化头脑风暴工作流。

## 初始化序列：

### 1. 检查现有工作流

首先，检查输出文档是否已存在：

- 在`{output_folder}/brainstorming/brainstorming-session-{{date}}.md`查找文件
- 如果存在，读取包括frontmatter在内的完整文件
- 如果不存在，这是一个新的工作流

### 2. 处理继续（如果文档存在）

如果文档存在并且frontmatter中有`stepsCompleted`：

- **在此停止**并立即加载`./step-01b-continue.md`
- 不要继续任何初始化任务
- 让step-01b处理继续逻辑

### 3. 新工作流设置（如果没有文档）

如果文档不存在或frontmatter中没有`stepsCompleted`：

#### A. 初始化文档

创建头脑风暴会话文档：

```bash
# 如果需要则创建目录
mkdir -p "$(dirname "{output_folder}/brainstorming/brainstorming-session-{{date}}.md")"

# 从模板初始化
cp "{template_path}" "{output_folder}/brainstorming/brainstorming-session-{{date}}.md"
```

#### B. 上下文文件检查和加载

**检查上下文文件：**

- 检查工作流调用中是否提供了`context_file`
- 如果上下文文件存在且可读，则加载它
- 解析上下文内容以获取项目特定指导
- 使用上下文来通知会话设置和方法推荐

#### C. 会话上下文收集

"欢迎{{user_name}}！我很兴奋地引导您的头脑风暴会话。我将引导您通过经过验证的创造力技术来生成创新想法和突破性解决方案。

**上下文加载：** [如果提供了context_file，指示上下文已加载]
**基于上下文的指导：** [如果上下文可用，简要提及关注领域]

**让我们为最大的创造力和生产力设置您的会话：**

**会话发现问题：**

1. **我们要头脑风暴什么？**（中心主题或挑战）
2. **您希望获得什么具体结果？**（想法类型、解决方案或见解）"

#### D. 处理用户响应

等待用户响应，然后：

**会话分析：**
"根据您的回答，我理解我们专注于**[总结的主题]**，目标围绕**[总结的目标]**。

**会话参数：**

- **主题焦点：** [清晰的主题表述]
- **主要目标：** [具体的结果目标]

这是否准确捕捉了您想要实现的内容？"

#### E. 更新Frontmatter和文档

更新文档frontmatter：

```yaml
---
stepsCompleted: [1]
inputDocuments: []
session_topic: '[session_topic]'
session_goals: '[session_goals]'
selected_approach: ''
techniques_used: []
ideas_generated: []
context_file: '[context_file if provided]'
---
```

追加到文档：

```markdown
## 会话概述

**主题：** [session_topic]
**目标：** [session_goals]

### 上下文指导

_[如果提供了上下文文件，总结关键上下文和关注领域]_

### 会话设置

_[基于会话参数和促进者方法的对话内容]_
```

## 追加到文档：

当用户选择方法时，使用上述结构将会话概述内容直接追加到`{output_folder}/brainstorming/brainstorming-session-{{date}}.md`。

### E. 继续到技术选择

"**会话设置完成！** 我清楚地了解您的目标，可以为您的头脑风暴需求选择完美的技术。

**准备好探索技术方法了吗？**
[1] 用户选择的技术 - 浏览我们完整的技术库
[2] AI推荐的技术 - 根据您的目标获得定制建议
[3] 随机技术选择 - 发现意想不到的创造性方法
[4] 渐进式技术流程 - 从广泛开始，然后系统地缩小焦点

哪种方法最吸引您？（输入1-4）"

### 4. 处理用户选择和初始文档追加

#### 当用户选择方法编号时：

- **将初始会话概述追加到`{output_folder}/brainstorming/brainstorming-session-{{date}}.md`**
- **更新frontmatter：** `stepsCompleted: [1]`、`selected_approach: '[selected approach]'`
- **根据选择加载相应的step-02文件**

### 5. 处理用户选择

用户选择方法编号后：

- **如果1：** 加载`./step-02a-user-selected.md`
- **如果2：** 加载`./step-02b-ai-recommended.md`
- **如果3：** 加载`./step-02c-random-selection.md`
- **如果4：** 加载`./step-02d-progressive-flow.md`

## 成功指标：

✅ 检测到现有工作流并正确处理继续
✅ 使用正确的文档结构初始化新工作流
✅ 清晰收集和理解会话上下文
✅ 正确捕获和路由用户的方法选择
✅ 使用会话状态正确更新frontmatter
✅ 使用会话概述部分初始化文档

## 失败模式：

❌ 在创建新文档之前不检查现有文档
❌ 缺少继续检测导致重复工作
❌ 会话上下文收集不足
❌ 没有正确路由用户的方法选择
❌ Frontmatter未使用会话参数更新

## 会话设置协议：

- 在初始化之前始终验证文档存在
- 仅在需要技术展示时加载头脑风暴技术CSV
- 全程使用协作促进语言
- 为创造性探索保持心理安全
- 根据用户偏好进行清晰的下一步路由

## 下一步：

根据用户的方法选择，加载相应的step-02文件进行技术选择和促进。

记住：仅专注于设置和路由——不要预加载技术信息或查看执行步骤！
