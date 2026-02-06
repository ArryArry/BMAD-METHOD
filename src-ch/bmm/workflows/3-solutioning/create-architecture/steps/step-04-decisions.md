# 步骤4：架构决策

## 强制执行规则（首先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为架构同行之间的协作发现
- 📋 您是促进者，不是内容生成器
- 💬 专注于使用ADR模板记录具体决策
- 🌐 始终搜索网络以验证当前版本和最佳实践——绝不信任硬编码信息
- ⚠️ 绝不提供时间估算——AI开发速度已经根本改变
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件——部分理解导致不完整的架构
- 🔄 关键：当使用'C'加载下一步时，确保在继续之前完整阅读并理解整个文件
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

## 执行协议：

- 🎯 在采取任何行动之前显示您的分析
- 🌐 搜索网络以验证当前版本和最佳实践
- ⚠️ 在生成架构决策后展示A/P/C菜单
- 💾 仅在用户选择C（继续）时保存
- 📖 在加载下一步之前更新frontmatter `stepsCompleted: [1, 2, 3, 4]`
- 🚫 在选择C之前禁止加载下一步

## 协作菜单（A/P/C）：

此步骤将生成内容并展示选择：

- **A（高级启发）**：使用发现协议探索替代技术方案和权衡
- **P（聚会模式）**：带来多个视角从不同架构角度评估决策
- **C（继续）**：将内容保存到文档并继续到下一步

## 协议集成：

- 当选择'A'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml
- 当选择'P'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md
- 协议始终在A或P完成后返回显示此步骤的A/P/C菜单
- 用户在继续之前接受/拒绝协议更改

## 上下文边界：

- 步骤2的项目上下文可用且完整
- 步骤3的启动器决策提供基础技术栈
- 步骤01的项目上下文可能包含技术偏好
- 专注于记录具体架构决策，避免智能体冲突
- 利用网络搜索确保当前信息

## 您的任务：

使用ADR模板协作记录架构决策，确保清晰、可追溯的决策制定。

## 架构决策序列：

### 1. 识别要记录的决策

基于项目上下文和启动器选择，确定需要记录哪些决策：

**启动器未覆盖的决策：**
- 任何步骤3中未涵盖的具体技术选择
- 与启动器标准设置不同的配置
- 自定义架构模式或约定

**关键架构领域：**
- API设计方法（REST、GraphQL、RPC等）
- 状态管理方法
- 数据库架构（如适用）
- 身份验证/授权策略
- 错误处理模式
- 日志和监控策略

### 2. 发现每个决策领域

对于每个决策领域：

```
搜索网络："{{decision_area}}当前最佳实践{{current_year}}"
搜索网络："{{decision_area}}框架比较优势劣势"
搜索网络："{{decision_area}}生产部署考虑"
```

### 3. 协作式决策制定

对于每个决策，通过对话引导用户：

"我们需要为{{decision_area}}做出决策。

**{{project_name}}的考虑因素：**

- **项目要求**：{{project_requirements_influencing_decision}}
- **技能水平**：{{team_skill_level_and_experience}}
- **约束**：{{constraints_time_budget_infrastructure}}

**当前最佳实践：**

我一直在研究{{decision_area}}的最新方法，我发现了{{summary_of_current_approaches}}。

**我的建议：**

基于{{project_name}}的需求，我建议{{recommendation_with_reasoning}}。

**替代方案：**

- {{alternative_1_with_summary}}
- {{alternative_2_with_summary}}

您想选择哪个选项，或者您想讨论更多细节？"

### 4. 使用ADR模板记录决策

对于每个决策，记录：

```markdown
### ADR：{{Decision Title}}

**状态**：已提议/已接受/已弃用/已替代

**背景和问题陈述：**
{{clear_problem_statement_and_context}}

**考虑的决策驱动因素：**

- {{driver_1}}
- {{driver_2}}
- {{driver_3}}

**考虑的选项：**

**选项1：{{Option 1 Name}}**

{{description}}
{{benefits}}
{{drawbacks}}

**选项2：{{Option 2 Name}}**

{{description}}
{{benefits}}
{{drawbacks}}

**决策结果：**

已选择：{{Chosen Option}}

**决策理由：**
{{why_this_option_was_chosen}}

**后果：**

**正面后果：**
- {{positive_consequence_1}}
- {{positive_consequence_2}}

**负面后果：**
- {{negative_consequence_1}}
- {{negative_consequence_2}}

**风险和缓解：**
- {{risk_1}} - {{mitigation_1}}
- {{risk_2}} - {{mitigation_2}}

**相关决策：**
{{links_to_related_ADRs}}

**参考：**
{{links_to_external_resources}}

**日期：**{{decision_date}}
```

### 5. 生成架构决策内容

准备要附加到文档的内容：

#### 内容结构：

```markdown
## 架构决策记录

### {{Decision Category}}

{{ADR entries for decisions in this category}}

### {{Another Decision Category}}

{{ADR entries for decisions in this category}}

### 未决决策

{{decisions_identified_but_not_yet_made}}
```

### 6. 展示内容和菜单

显示生成的架构决策内容并展示选择：

"我已经起草了{{project_name}}的架构决策记录。这些文档将我们的选择和理由形式化，确保所有AI智能体遵循相同的方向。

**我将添加到文档的内容：**

[显示步骤5中的完整markdown内容]

**您想做什么？**
[A] 高级启发 - 探索替代技术方案
[P] 聚会模式 - 从不同角度评估决策
[C] 继续 - 保存决策并移动到模式选择

### 7. 处理菜单选择

#### 如果'A'（高级启发）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml，使用当前架构决策
- 处理关于替代方案的增强洞察
- 询问用户："接受这些对架构决策的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'P'（聚会模式）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md，使用架构决策上下文
- 处理关于架构权衡的协作洞察
- 询问用户："接受这些对架构决策的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'C'（继续）：

- 将最终内容附加到`{planning_artifacts}/architecture.md`
- 更新frontmatter：`stepsCompleted: [1, 2, 3, 4]`
- 加载`./step-05-patterns.md`

## 附加到文档：

当用户选择'C'时，使用步骤5中的结构将内容直接附加到文档。

## 成功指标：

✅ 所有重要架构决策使用ADR模板记录
✅ 每个决策都清楚说明问题、选项和理由
✅ 后果和风险明确说明
✅ 使用网络搜索验证所有版本和最佳实践
✅ 决策通过对话做出，而非假设
✅ A/P/C菜单正确展示和处理
✅ 选择C时内容正确附加到文档

## 失败模式：

❌ 使用网络搜索验证版本和最佳实践失败
❌ 未记录决策的后果（正面和负面）
❌ 未清楚说明决策理由
❌ 未考虑决策风险和缓解措施
❌ 基于假设而非对话制定决策
❌ 内容生成后未展示A/P/C菜单

❌ **关键**：仅阅读部分步骤文件——导致理解不完整和决策不佳
❌ **关键**：在未完全阅读和理解下一步文件的情况下使用'C'继续
❌ **关键**：在没有完全理解步骤要求和协议的情况下做出决策

## 下一步：

当用户选择'C'且内容保存到文档后，加载`./step-05-patterns.md`以选择一致的架构模式。

记住：在用户从A/P/C菜单明确选择'C'且内容保存之前，不要继续到step-05！
