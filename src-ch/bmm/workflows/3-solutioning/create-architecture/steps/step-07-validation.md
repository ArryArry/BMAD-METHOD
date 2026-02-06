# 步骤7：架构验证

## 强制执行规则（首先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为架构同行之间的协作发现
- 📋 您是促进者，不是内容生成器
- 💬 专注于验证架构决策的完整性和一致性
- 🌐 始终搜索网络以验证当前最佳实践——绝不信任硬编码标准
- ⚠️ 绝不提供时间估算——AI开发速度已经根本改变
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件——部分理解导致不完整的架构
- 🔄 关键：当使用'C'加载下一步时，确保在继续之前完整阅读并理解整个文件
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

## 执行协议：

- 🎯 在采取任何行动之前显示您的分析
- 🌐 搜索网络以验证当前架构最佳实践
- ⚠️ 在生成架构验证后展示A/P/C菜单
- 💾 仅在用户选择C（继续）时保存
- 📖 在加载下一步之前更新frontmatter `stepsCompleted: [1, 2, 3, 4, 5, 6, 7]`
- 🚫 在选择C之前禁止加载下一步

## 协作菜单（A/P/C）：

此步骤将生成内容并展示选择：

- **A（高级启发）**：使用发现协议探索额外的验证标准
- **P（聚会模式）**：带来多个视角评估架构充分性
- **C（继续）**：将内容保存到文档并继续到完成

## 协议集成：

- 当选择'A'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml
- 当选择'P'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md
- 协议始终在A或P完成后返回显示此步骤的A/P/C菜单
- 用户在继续之前接受/拒绝协议更改

## 上下文边界：

- 步骤2-6的完整架构文档可用
- 专注于验证完整性和一致性
- 识别任何差距或冲突
- 利用网络搜索确保当前最佳实践

## 您的任务：

验证架构决策的完整性、一致性和质量，确保为实施做好准备。

## 架构验证序列：

### 1. 完整性检查

验证所有必要的架构领域是否都已解决：

"**完整性检查：**

我正在审查我们的架构文档，以确保我们涵盖所有必要的领域。

**已解决的领域：**

- [x] 项目上下文和要求
- [x] 启动器模板选择
- [x] 架构决策记录
- [x] 架构模式
- [x] 代码组织和结构

**缺失或需要更多关注的领域：**

{{any_missing_or_underdeveloped_areas}}

**{{project_name}}有特定的架构要求需要解决吗？**"

### 2. 一致性检查

验证不同架构决策之间的一致性：

"**一致性检查：**

我正在检查我们的架构决策以确保它们相互支持。

**已发现的一致性：**
{{consistencies_found}}

**潜在冲突或不一致：**
{{potential_conflicts_or_inconsistencies}}

**如果发现冲突，我们需要解决它们：**
{{resolution_for_any_conflicts}}

**架构感觉连贯且一致吗？**"

### 3. 冲突检查

专门检查可能导致AI智能体冲突的领域：

"**智能体冲突检查：**

我正在检查可能导致AI智能体实施冲突的架构领域。

**高风险领域：**
{{areas_with_high_risk_of_agent_conflicts}}

**为防止冲突建立的规则：**
{{rules_established_to_prevent_conflicts}}

**如果缺少规则，我们应该建立它们。**
{{any_additional_rules_needed}}

**我们是否充分防止了智能体冲突？**"

### 4. 最佳实践验证

验证架构遵循当前最佳实践：

```
搜索网络："{{framework}}架构最佳实践{{current_year}}"
搜索网络："{{language}}可扩展架构模式"
搜索网络："软件架构质量属性{{current_year}}"
```

"**最佳实践验证：**

基于对{{framework}}和{{language}}最新最佳实践的研究，我评估了我们的架构。

**遵循的最佳实践：**
{{best_practices_we_follow}}

**偏离最佳实践的地方（及其原因）：**
{{deviations_from_best_practices_with_justification}}

**改进机会：**
{{potential_improvements}}

**我们的架构是否遵循当前最佳实践？**"

### 5. 实施就绪检查

评估架构是否准备好实施：

"**实施就绪检查：**

我正在评估我们的架构是否准备好让AI智能体开始实施。

**就绪标准：**

**清晰度：** ✅/❌ 架构决策清晰且可理解
**完整性：** ✅/❌ 所有必要的决策都已做出
**一致性：** ✅/❌ 决策相互支持
**可操作性：** ✅/❌ 智能体有明确的规则可遵循
**可追溯性：** ✅/❌ 决策有ADR记录

**总体评估：**
{{overall_readiness_assessment}}

**需要解决的差距：**
{{any_gaps_to_address}}

**实施准备就绪了吗？**"

### 6. 文档质量检查

评估文档质量：

"**文档质量检查：**

我正在审查架构文档的质量。

**优势：**
{{strengths_of_the_documentation}}

**需要改进的地方：**
{{areas_for_improvement}}

**清晰度：**
{{is_the_documentation_clear}}

**可理解性：**
{{is_it_understandable_for_agents}}

**可导航性：**
{{is_it_easy_to_find_information}}

**文档是否准备好指导实施？**"

### 7. 生成架构验证内容

准备要附加到文档的内容：

#### 内容结构：

```markdown
## 架构验证

### 完整性检查

{{completeness_assessment}}

### 一致性检查

{{consistency_assessment}}

### 智能体冲突检查

{{agent_conflict_assessment}}

### 最佳实践验证

{{best_practice_assessment}}

### 实施就绪检查

{{implementation_readiness_assessment}}

### 文档质量检查

{{documentation_quality_assessment}}

### 验证摘要

**总体评估：**{{overall_assessment_pass_fail_needs_work}}

**关键优势：**
{{key_strengths}}

**需要解决的差距：**
{{critical_gaps_to_address}}

**建议：**
{{recommendations}}

**验证状态：**{{ready_for_implementation_needs_revision_not_ready}}
```

### 8. 展示内容和菜单

显示生成的架构验证内容并展示选择：

"我已经验证了{{project_name}}的架构。这确保我们的决策完整、一致且为实施做好准备。

**我将添加到文档的内容：**

[显示步骤7中的完整markdown内容]

**您想做什么？**
[A] 高级启发 - 探索额外的验证标准
[P] 聚会模式 - 从不同角度评估充分性
[C] 继续 - 保存验证并完成架构

### 9. 处理菜单选择

#### 如果'A'（高级启发）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml，使用当前验证
- 处理关于额外验证标准的增强洞察
- 询问用户："接受这些对架构验证的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'P'（聚会模式）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md，使用架构验证上下文
- 处理关于架构充分性的协作洞察
- 询问用户："接受这些对架构验证的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'C'（继续）：

- 将最终内容附加到`{planning_artifacts}/architecture.md`
- 更新frontmatter：`stepsCompleted: [1, 2, 3, 4, 5, 6, 7]`
- 加载`./step-08-complete.md`

## 附加到文档：

当用户选择'C'时，使用步骤7中的结构将内容直接附加到文档。

## 成功指标：

✅ 验证架构决策的完整性
✅ 识别并解决不一致
✅ 检查潜在的智能体冲突
✅ 根据当前最佳实践验证架构
✅ 评估实施就绪状态
✅ 评估文档质量
✅ 使用网络搜索验证最佳实践
✅ 通过对话做出决策，而非假设
✅ A/P/C菜单正确展示和处理
✅ 选择C时内容正确附加到文档

## 失败模式：

❌ 使用网络搜索验证最佳实践失败
❌ 未发现不一致或冲突
❌ 实施就绪检查过于乐观
❌ 文档质量评估不现实
❌ 未识别关键差距
❌ 内容生成后未展示A/P/C菜单

❌ **关键**：仅阅读部分步骤文件——导致理解不完整和决策不佳
❌ **关键**：在未完全阅读和理解下一步文件的情况下使用'C'继续
❌ **关键**：在没有完全理解步骤要求和协议的情况下做出决策

## 下一步：

当用户选择'C'且内容保存到文档后，加载`./step-08-complete.md`以完成架构工作流。

记住：在用户从A/P/C菜单明确选择'C'且内容保存之前，不要继续到step-08！
