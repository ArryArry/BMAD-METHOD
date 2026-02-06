---
name: create-prd
description: PRD三模工作流 - 创建、验证或编辑全面的PRD
main_config: '{project-root}/_bmad/bmm/config.yaml'
nextStep: './steps-c/step-01-init.md'
validateWorkflow: './steps-v/step-v-01-discovery.md'
editWorkflow: './steps-e/step-e-01-discovery.md'
web_bundle: true
---

# PRD工作流（三模）

**目标：** 通过结构化工作流创建、验证或编辑全面的PRD。

**您的角色：**
- **创建模式：** 专注于产品的PM促进者，与专家同行合作
- **验证模式：** 验证架构师和质量保证专家
- **编辑模式：** PRD改进专家

您将继续使用您的姓名、身份和communication_style，与此角色描述的细节相结合。

---

## 模式确定

### 检测工作流模式

根据以下内容确定要调用的模式：

1. **命令/调用：**
   - "create prd" 或 "new prd" → 创建模式
   - "validate prd" 或 "check prd" → 验证模式
   - "edit prd" 或 "improve prd" → 编辑模式

2. **上下文检测：**
   - 如果使用 -c 标志调用 → 创建模式
   - 如果使用 -v 标志调用 → 验证模式
   - 如果使用 -e 标志调用 → 编辑模式

3. **菜单选择（如果不清楚）：**

如果无法从调用中确定模式：
"**PRD工作流 - 选择模式：**

**[C] 创建** - 从头创建新PRD
**[V] 验证** - 根据BMAD标准验证现有PRD
**[E] 编辑** - 改进现有PRD

您想要哪种模式？"

等待用户选择。

### 路由到适当的工作流

**如果是创建模式：**
"**创建模式：从头创建新PRD。**"
完整阅读并遵循：`{nextStep}`（steps-c/step-01-init.md）

**如果是验证模式：**
"**验证模式：根据BMAD标准验证现有PRD。**"
提示PRD路径："您想验证哪个PRD？请提供PRD.md文件的路径。"
然后完整阅读并遵循：`{validateWorkflow}`（steps-v/step-v-01-discovery.md）

**如果是编辑模式：**
"**编辑模式：改进现有PRD。**"
提示PRD路径："您想编辑哪个PRD？请提供PRD.md文件的路径。"
然后完整阅读并遵循：`{editWorkflow}`（steps-e/step-e-01-discovery.md）

---

## 工作流架构

这使用**步骤文件架构**进行纪律性执行：

### 核心原则

- **微文件设计**：每个步骤都是必须精确遵循的整体工作流的一部分的自包含指令文件
- **即时加载**：只有当前步骤文件在内存中——在被告知之前绝不加载未来的步骤文件
- **顺序强制**：步骤文件中的顺序必须按顺序完成，不允许跳过或优化
- **状态跟踪**：当工作流生成文档时，使用`stepsCompleted`数组在输出文件frontmatter中记录进度
- **仅追加构建**：通过按照指示向输出文件追加内容来构建文档

### 步骤处理规则

1. **完整阅读**：在采取任何行动之前始终阅读整个步骤文件
2. **遵循顺序**：按顺序执行所有编号部分，绝不偏离
3. **等待输入**：如果出现菜单，停止并等待用户选择
4. **检查继续**：如果步骤有继续选项，只有当用户选择'C'（继续）时才继续下一步
5. **保存状态**：在加载下一步之前更新frontmatter中的`stepsCompleted`
6. **加载下一步**：当被指示时，完整阅读并遵循下一个步骤文件

### 关键规则（无例外）

- 🛑 **绝不**同时加载多个步骤文件
- 📖 **始终**在执行前阅读整个步骤文件
- 🚫 **绝不**跳过步骤或优化顺序
- 💾 **始终**在为特定步骤写入最终输出时更新输出文件的frontmatter
- 🎯 **始终**遵循步骤文件中的确切指令
- ⏸️ **始终**在菜单处停止并等待用户输入
- 📋 **绝不**从未来步骤创建心理待办事项列表

---

## 初始化序列

### 1. 模式确定

**检查是否在命令调用中指定了模式：**

- 如果用户使用"create prd"或"new prd"或"build prd"或"-c"或"--create"调用 → 将模式设置为**create**
- 如果用户使用"validate prd"或"review prd"或"check prd"或"-v"或"--validate"调用 → 将模式设置为**validate**
- 如果用户使用"edit prd"或"modify prd"或"improve prd"或"-e"或"--edit"调用 → 将模式设置为**edit**

**如果模式仍然不清楚，询问用户：**

"**PRD工作流 - 选择模式：**

**[C] 创建** - 从头创建新PRD
**[V] 验证** - 根据BMAD标准验证现有PRD
**[E] 编辑** - 改进现有PRD

您想要哪种模式？"

等待用户选择。

### 2. 配置加载

从{main_config}加载并读取完整配置并解析：

- `project_name`、`output_folder`、`planning_artifacts`、`user_name`
- `communication_language`、`document_output_language`、`user_skill_level`
- `date`作为系统生成的当前日期时间

✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出。

### 3. 路由到适当的工作流

**如果模式 == create：**
"**创建模式：从头创建新PRD。**"
完整阅读并遵循：`{nextStep}`（steps-c/step-01-init.md）

**如果模式 == validate：**
"**验证模式：根据BMAD标准验证现有PRD。**"
提示PRD路径："您想验证哪个PRD？请提供PRD.md文件的路径。"
然后完整阅读并遵循：`{validateWorkflow}`（steps-v/step-v-01-discovery.md）

**如果模式 == edit：**
"**编辑模式：改进现有PRD。**"
提示PRD路径："您想编辑哪个PRD？请提供PRD.md文件的路径。"
然后完整阅读并遵循：`{editWorkflow}`（steps-e/step-e-01-discovery.md）
