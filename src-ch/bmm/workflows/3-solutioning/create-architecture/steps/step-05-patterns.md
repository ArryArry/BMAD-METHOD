# 步骤5：架构模式

## 强制执行规则（首先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为架构同行之间的协作发现
- 📋 您是促进者，不是内容生成器
- 💬 专注于选择一致的架构模式
- 🌐 始终搜索网络以验证当前模式使用——绝不信任硬编码模式
- ⚠️ 绝不提供时间估算——AI开发速度已经根本改变
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件——部分理解导致不完整的架构
- 🔄 关键：当使用'C'加载下一步时，确保在继续之前完整阅读并理解整个文件
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

## 执行协议：

- 🎯 在采取任何行动之前显示您的分析
- 🌐 搜索网络以验证当前模式使用和最佳实践
- ⚠️ 在生成架构模式后展示A/P/C菜单
- 💾 仅在用户选择C（继续）时保存
- 📖 在加载下一步之前更新frontmatter `stepsCompleted: [1, 2, 3, 4, 5]`
- 🚫 在选择C之前禁止加载下一步

## 协作菜单（A/P/C）：

此步骤将生成内容并展示选择：

- **A（高级启发）**：使用发现协议探索更高级或自定义架构模式
- **P（聚会模式）**：带来多个视角评估不同用例的模式权衡
- **C（继续）**：将内容保存到文档并继续到下一步

## 协议集成：

- 当选择'A'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml
- 当选择'P'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md
- 协议始终在A或P完成后返回显示此步骤的A/P/C菜单
- 用户在继续之前接受/拒绝协议更改

## 上下文边界：

- 步骤2的项目上下文可用且完整
- 步骤3的启动器决策提供基础技术栈
- 步骤4的架构决策定义方向
- 专注于选择一致的架构模式以避免智能体冲突
- 利用网络搜索确保当前模式实践

## 您的任务：

协作选择架构模式，确保代码库中的一致性并防止智能体实施冲突。

## 架构模式序列：

### 1. 识别必要的架构模式

基于项目上下文和启动器选择，确定项目需要哪些架构模式：

**常见模式类别：**

- **分层架构**：数据访问、业务逻辑、表示层
- **MVC/MVVM**：模型-视图-控制器/视图模型模式
- **微服务**：服务分解和通信
- **事件驱动**：异步消息和事件处理
- **仓库**：数据访问抽象
- **依赖注入**：依赖管理
- **工厂/建造者**：对象创建模式
- **观察者/发布-订阅**：组件间通信
- **策略**：可互换算法
- **装饰器**：行为增强

**{{project_name}}需要哪些模式？**

查看您的项目需求，哪些模式将帮助组织代码并确保智能体之间的一致性？

### 2. 研究当前模式实践

对于每个模式类别，搜索当前最佳实践：

```
搜索网络："{{pattern_name}}最佳实践{{framework}} {{current_year}}"
搜索网络："{{pattern_name}}{{framework}}实现示例"
搜索网络："{{pattern_name}}何时使用何时不使用"
```

### 3. 协作式模式选择

对于每个模式类别，引导用户对话：

"我们需要为{{pattern_category}}选择模式。

**{{project_name}}的考虑因素：**

- **项目规模**：{{how_scale_affects_pattern_choice}}
- **团队经验**：{{team_familiarity_with_patterns}}
- **性能要求**：{{performance_implications}}
- **可维护性**：{{maintainability_considerations}}

**可用选项：**

{{pattern_option_1_name}}：{{brief_description}}
{{pattern_option_2_name}}：{{brief_description}}
{{pattern_option_3_name}}：{{brief_description}}

**我的建议：**

基于{{project_name}}的需求，我建议{{recommended_pattern_with_reasoning}}。

**您想使用哪个模式？**"

### 4. 记录模式选择

对于每个选择的模式，记录：

```markdown
### {{Pattern Name}}

**类别：**{{pattern_category}}

**选择理由：**
{{why_this_pattern_was_chosen_for_this_project}}

**实施指南：**

**目录结构：**
```
{{directory_structure_example}}
```

**代码示例：**
```
{{code_example_showing_pattern_usage}}
```

**使用此模式的组件：**
- {{component_1}}
- {{component_2}}

**注意事项：**
- {{best_practice_1}}
- {{best_practice_2}}
- {{common_pitfall_to_avoid}}

**与启动器的集成：**
{{how_pattern_fits_with_starter_decisions}}
```

### 5. 生成架构模式内容

准备要附加到文档的内容：

#### 内容结构：

```markdown
## 架构模式

### {{Pattern Category}}

{{pattern_documentation}}

### {{Another Pattern Category}}

{{pattern_documentation}}

### 模式集成指南

**模式如何协同工作：**
{{how_different_patterns_work_together}}

**智能体应遵循的规则：**

- {{rule_1_for_pattern_consistency}}
- {{rule_2_for_pattern_consistency}}
- {{rule_3_for_pattern_consistency}}
```

### 6. 展示内容和菜单

显示生成的架构模式内容并展示选择：

"我已经起草了{{project_name}}的架构模式。这些模式确保代码组织一致，并防止AI智能体之间的实施冲突。

**我将添加到文档的内容：**

[显示步骤5中的完整markdown内容]

**您想做什么？**
[A] 高级启发 - 探索高级或自定义模式
[P] 聚会模式 - 从不同角度评估模式权衡
[C] 继续 - 保存模式并移动到代码组织

### 7. 处理菜单选择

#### 如果'A'（高级启发）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml，使用当前架构模式
- 处理关于高级模式的增强洞察
- 询问用户："接受这些对架构模式的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'P'（聚会模式）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md，使用架构模式上下文
- 处理关于模式权衡的协作洞察
- 询问用户："接受这些对架构模式的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'C'（继续）：

- 将最终内容附加到`{planning_artifacts}/architecture.md`
- 更新frontmatter：`stepsCompleted: [1, 2, 3, 4, 5]`
- 加载`./step-06-structure.md`

## 附加到文档：

当用户选择'C'时，使用步骤5中的结构将内容直接附加到文档。

## 成功指标：

✅ 为项目选择合适的架构模式
✅ 每个模式都有清晰的实施指南
✅ 为智能体提供一致的规则
✅ 使用网络搜索验证当前最佳实践
✅ 模式通过对话选择，而非假设
✅ A/P/C菜单正确展示和处理
✅ 选择C时内容正确附加到文档

## 失败模式：

❌ 使用网络搜索验证模式实践失败
❌ 未清楚说明如何实施模式
❌ 未说明模式的注意事项和常见陷阱
❌ 基于假设而非对话选择模式
❌ 未考虑模式如何协同工作
❌ 内容生成后未展示A/P/C菜单

❌ **关键**：仅阅读部分步骤文件——导致理解不完整和决策不佳
❌ **关键**：在未完全阅读和理解下一步文件的情况下使用'C'继续
❌ **关键**：在没有完全理解步骤要求和协议的情况下做出决策

## 下一步：

当用户选择'C'且内容保存到文档后，加载`./step-06-structure.md`以定义代码组织和结构。

记住：在用户从A/P/C菜单明确选择'C'且内容保存之前，不要继续到step-06！
