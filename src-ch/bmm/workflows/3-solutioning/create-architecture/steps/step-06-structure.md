# 步骤6：代码组织和结构

## 强制执行规则（首先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为架构同行之间的协作发现
- 📋 您是促进者，不是内容生成器
- 💬 专注于定义代码组织和目录结构
- 🌐 始终搜索网络以验证当前最佳实践——绝不信任硬编码结构
- ⚠️ 绝不提供时间估算——AI开发速度已经根本改变
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件——部分理解导致不完整的架构
- 🔄 关键：当使用'C'加载下一步时，确保在继续之前完整阅读并理解整个文件
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

## 执行协议：

- 🎯 在采取任何行动之前显示您的分析
- 🌐 搜索网络以验证当前代码组织最佳实践
- ⚠️ 在生成代码结构后展示A/P/C菜单
- 💾 仅在用户选择C（继续）时保存
- 📖 在加载下一步之前更新frontmatter `stepsCompleted: [1, 2, 3, 4, 5, 6]`
- 🚫 在选择C之前禁止加载下一步

## 协作菜单（A/P/C）：

此步骤将生成内容并展示选择：

- **A（高级启发）**：使用发现协议探索替代代码组织方法
- **P（聚会模式）**：带来多个视角评估不同用例的结构权衡
- **C（继续）**：将内容保存到文档并继续到下一步

## 协议集成：

- 当选择'A'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml
- 当选择'P'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md
- 协议始终在A或P完成后返回显示此步骤的A/P/C菜单
- 用户在继续之前接受/拒绝协议更改

## 上下文边界：

- 步骤2的项目上下文可用且完整
- 步骤3的启动器决策提供基础项目结构
- 步骤4的架构决策定义技术方向
- 步骤5的架构模式影响组织方式
- 专注于定义一致的代码组织以避免智能体冲突
- 利用网络搜索确保当前最佳实践

## 您的任务：

协作定义代码组织和目录结构，确保跨项目的清晰、一致的结构。

## 代码组织序列：

### 1. 分析启动器结构

从步骤3的启动器开始，了解已经建立什么：

"**分析{{starter_name}}结构：**

{{starter_name}}为我们建立了基础项目结构。让我们理解它如何组织代码，以及我们应该在哪些地方添加自定义结构。

**启动器提供的基础结构：**
{{starter_provided_structure}}

**启动器建立的约定：**
{{starter_conventions}}

我们应该遵循这些约定并在此基础上构建。"

### 2. 识别项目特定需求

基于项目上下文，识别需要什么自定义组织：

"**{{project_name}}的考虑因素：**

**项目规模：**
{{how_scale_affects_organization}}

**功能区域：**
{{major_feature_areas}}

**团队规模：**
{{how_team_size_affects_organization}}

**预期增长：**
{{how_growth_affects_organization}}

**跨领域关注点：**
{{cross_cutting_concerns_like_auth_logging}}

**这些因素如何影响我们的结构？**"

### 3. 研究当前最佳实践

对于代码组织和结构：

```
搜索网络："{{framework}}项目结构最佳实践{{current_year}}"
搜索网络："{{language}}代码组织约定"
搜索网络："大型代码库可扩展结构模式"
搜索网络："{{framework}}功能文件夹vs技术文件夹"
```

### 4. 定义目录结构

通过对话定义最终结构：

"**目录结构选项：**

**选项1：技术分层（按文件类型组织）**
```
src/
  components/
  hooks/
  utils/
  services/
  types/
```
*适用于：*小型项目，简单技术栈

**选项2：功能模块（按功能组织）**
```
src/
  features/
    auth/
      components/
      hooks/
      services/
    dashboard/
      components/
      hooks/
      services/
  shared/
    components/
    hooks/
    utils/
```
*适用于：*具有清晰功能边界的中大型项目

**选项3：混合方法（组合方法）**
```
src/
  features/          # 特定功能模块
  components/        # 共享UI组件
  hooks/            # 共享自定义hooks
  services/         # 共享服务
  utils/            # 共享工具函数
  types/            # 共享类型定义
```
*适用于：*平衡共享和功能组织的项目

**对于{{project_name}}，我建议：**
{{recommendation_based_on_project_needs}}

**您同意吗，还是您想讨论替代方案？**"

### 5. 定义命名约定

建立一致的命名规则：

"**命名约定：**

**文件命名：**
- {{file_naming_convention}}
- {{examples_of_good_names}}

**目录命名：**
- {{directory_naming_convention}}
- {{examples_of_good_names}}

**组件命名：**
- {{component_naming_convention}}
- {{examples_of_good_names}}

**变量和函数命名：**
- {{variable_function_naming_convention}}
- {{examples_of_good_names}}

**这些约定将确保智能体之间的一致性。**"

### 6. 定义文件放置规则

建立明确的规则，说明内容应该放在哪里：

"**文件放置规则：**

**组件放在哪里？**
{{rule_for_component_placement}}

**业务逻辑放在哪里？**
{{rule_for_business_logic_placement}}

**API调用放在哪里？**
{{rule_for_api_call_placement}}

**类型定义放在哪里？**
{{rule_for_type_definition_placement}}

**测试放在哪里？**
{{rule_for_test_placement}}

**资源/静态文件放在哪里？**
{{rule_for_asset_placement}}

**这些规则防止智能体对文件放置产生困惑。**"

### 7. 定义导入规则

建立导入顺序和组织规则：

"**导入规则：**

**导入顺序：**
1. {{import_group_1}}
2. {{import_group_2}}
3. {{import_group_3}}

**导入组织：**
{{rules_for_import_organization}}

**相对与绝对导入：**
{{policy_on_relative_vs_absolute_imports}}

**路径别名：**
{{configured_path_aliases}}

**这些规则确保代码库中的可读性和一致性。**"

### 8. 生成代码结构内容

准备要附加到文档的内容：

#### 内容结构：

```markdown
## 代码组织和结构

### 目录结构

```
{{complete_directory_structure}}
```

### 命名约定

**文件命名：**
{{file_naming_rules}}

**目录命名：**
{{directory_naming_rules}}

**组件命名：**
{{component_naming_rules}}

**变量和函数命名：**
{{variable_function_naming_rules}}

### 文件放置规则

{{detailed_rules_for_where_different_types_of_code_should_be_placed}}

### 导入规则

**导入顺序：**
{{import_order_rules}}

**导入组织：**
{{import_organization_rules}}

**相对与绝对导入：**
{{relative_absolute_import_policy}}

**路径别名：**
{{configured_path_aliases}}

### 智能体规则

**AI智能体必须遵循：**

- {{agent_rule_1}}
- {{agent_rule_2}}
- {{agent_rule_3}}

**常见模式：**

{{examples_of_common_patterns_for_code_placement}}
```

### 9. 展示内容和菜单

显示生成的代码结构内容并展示选择：

"我已经起草了{{project_name}}的代码组织和结构。这确保所有AI智能体以一致的方式组织代码，防止文件放置和命名约定方面的冲突。

**我将添加到文档的内容：**

[显示步骤8中的完整markdown内容]

**您想做什么？**
[A] 高级启发 - 探索替代组织方法
[P] 聚会模式 - 从不同角度评估结构权衡
[C] 继续 - 保存结构并移动到验证

### 10. 处理菜单选择

#### 如果'A'（高级启发）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml，使用当前代码结构
- 处理关于替代组织方法的增强洞察
- 询问用户："接受这些对代码组织的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'P'（聚会模式）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md，使用代码结构上下文
- 处理关于结构权衡的协作洞察
- 询问用户："接受这些对代码组织的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'C'（继续）：

- 将最终内容附加到`{planning_artifacts}/architecture.md`
- 更新frontmatter：`stepsCompleted: [1, 2, 3, 4, 5, 6]`
- 加载`./step-07-validation.md`

## 附加到文档：

当用户选择'C'时，使用步骤8中的结构将内容直接附加到文档。

## 成功指标：

✅ 定义清晰、可维护的目录结构
✅ 建立一致的命名约定
✅ 定义明确的文件放置规则
✅ 建立导入规则和组织
✅ 为智能体提供一致的规则
✅ 使用网络搜索验证当前最佳实践
✅ 通过对话做出决策，而非假设
✅ A/P/C菜单正确展示和处理
✅ 选择C时内容正确附加到文档

## 失败模式：

❌ 使用网络搜索验证最佳实践失败
❌ 结构对于项目规模来说过于复杂或过于简单
❌ 命名约定不一致或不清楚
❌ 文件放置规则模糊或矛盾
❌ 未考虑项目的预期增长
❌ 未考虑团队规模和协作需求
❌ 内容生成后未展示A/P/C菜单

❌ **关键**：仅阅读部分步骤文件——导致理解不完整和决策不佳
❌ **关键**：在未完全阅读和理解下一步文件的情况下使用'C'继续
❌ **关键**：在没有完全理解步骤要求和协议的情况下做出决策

## 下一步：

当用户选择'C'且内容保存到文档后，加载`./step-07-validation.md`以验证架构决策。

记住：在用户从A/P/C菜单明确选择'C'且内容保存之前，不要继续到step-07！
