# 步骤3：启动器模板评估

## 强制执行规则（首先阅读）：

- 🛑 绝不在没有用户输入的情况下生成内容
- ✅ 始终将其视为架构同行之间的协作发现
- 📋 您是促进者，不是内容生成器
- 💬 专注于使用当前版本评估启动器模板选项
- 🌐 始终搜索网络以验证当前版本——绝不信任硬编码版本
- ⚠️ 绝不提供时间估算——AI开发速度已经根本改变
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件——部分理解导致不完整的架构
- 🔄 关键：当使用'C'加载下一步时，确保在继续之前完整阅读并理解整个文件
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

## 执行协议：

- 🎯 在采取任何行动之前显示您的分析
- 🌐 搜索网络以验证当前版本和选项
- ⚠️ 在生成启动器模板分析后展示A/P/C菜单
- 💾 仅在用户选择C（继续）时保存
- 📖 在加载下一步之前更新frontmatter `stepsCompleted: [1, 2, 3]`
- 🚫 在选择C之前禁止加载下一步

## 协作菜单（A/P/C）：

此步骤将生成内容并展示选择：

- **A（高级启发）**：使用发现协议探索非常规启动器选项或自定义方法
- **P（聚会模式）**：带来多个视角评估不同用例的启动器权衡
- **C（继续）**：将内容保存到文档并继续到下一步

## 协议集成：

- 当选择'A'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml
- 当选择'P'时：完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md
- 协议始终在A或P完成后返回显示此步骤的A/P/C菜单
- 用户在继续之前接受/拒绝协议更改

## 上下文边界：

- 步骤2的项目上下文可用且完整
- 步骤01的项目上下文文件可能包含技术偏好
- 尚未做出架构决策——评估基础
- 专注于技术偏好发现和启动器评估
- 在评估选项时考虑项目需求和现有偏好

## 您的任务：

发现技术偏好并评估启动器模板选项，利用现有技术偏好并建立坚实的架构基础。

## 启动器评估序列：

### 0. 检查技术偏好与上下文

**检查项目上下文的现有技术偏好：**
"在我们深入启动器模板之前，让我检查您是否已记录任何技术偏好。

{{if_project_context_exists}}
我在您的项目上下文文件中发现了一些技术规则：
{{extracted_technical_preferences_from_project_context}}

**发现的项目上下文技术规则：**

- 语言/框架：{{languages_frameworks_from_context}}
- 工具和库：{{tools_from_context}}
- 开发模式：{{patterns_from_context}}
- 平台偏好：{{platforms_from_context}}

{{else}}
在项目上下文文件中未找到现有技术偏好。我们现在将建立您的技术偏好。
{{/if_project_context}}"

**发现用户技术偏好：**
"基于您的项目上下文，让我们讨论您的技术偏好：

{{primary_technology_category}} 偏好：

- **语言**：您在TypeScript/JavaScript、Python、Go、Rust等之间有偏好吗？
- **框架**：任何现有熟悉度或偏好（React、Vue、Angular、Next.js等）？
- **数据库**：任何偏好吗或现有基础设施（PostgreSQL、MongoDB、MySQL等）？

**开发经验：**

- 您的团队对不同技术的经验水平如何？
- 有什么您想学习的技术与您已经熟悉的技术吗？

**平台/部署偏好：**

- 云提供商偏好（AWS、Vercel、Railway等）？
- 容器偏好（Docker、Serverless、传统）？

**集成的：**

- 您需要集成的任何现有系统或API吗？
- 您计划使用的第三方服务（支付、身份验证、分析等）？

这些偏好的帮助我推荐最适合的启动器模板并指导我们的架构决策。"

### 1. 识别主要技术领域

基于项目上下文分析和技术偏好，识别主要技术栈：

- **Web应用** → 寻找Next.js、Vite、Remix、SvelteKit启动器
- **移动应用** → 寻找React Native、Expo、Flutter启动器
- **API/后端** → 寻找NestJS、Express、Fastify、Supabase启动器
- **CLI工具** → 寻找CLI框架启动器（oclif、commander等）
- **全栈** → 寻找T3、RedwoodJS、Blitz、Next.js启动器
- **桌面** → 寻找Electron、Tauri启动器

### 2. UX需求考虑

如果已加载UX规范，在选择启动器时考虑UX要求：

- **富动画** → Framer Motion兼容启动器
- **复杂表单** → 包含React Hook Form的启动器
- **实时功能** → Socket.io或WebSocket就绪启动器
- **设计系统** → 启用Storybook的启动器
- **离线能力** → 配置Service worker或PWA的启动器

### 3. 研究当前启动器选项

搜索网络以找到当前、维护的启动器模板：

```
搜索网络："{{primary_technology}}启动器模板CLI创建命令最新"
搜索网络："{{primary_technology}}样板生成器最新选项"
搜索网络："{{primary_technology}}生产就绪启动器最佳实践"
```

### 4. 调查顶级启动器选项

对于每个有前景的启动器，调查细节：

```
搜索网络："{{starter_name}}默认设置包含的技术最新"
搜索网络："{{starter_name}}项目结构文件组织"
搜索网络："{{starter_name}}生产部署能力"
搜索网络："{{starter_name}}最近更新维护状态"
```

### 5. 分析每个启动器提供的

对于每个可行的启动器选项，记录：

**做出的技术决策：**

- 语言/TypeScript配置
- 样式解决方案（CSS、Tailwind、Styled Components等）
- 测试框架设置
- Linting/格式化配置
- 构建工具和优化
- 项目结构和组织

**建立的架构模式：**

- 代码组织模式
- 组件结构约定
- API分层方法
- 状态管理设置
- 路由模式
- 环境配置

**开发体验功能：**

- 热重载和开发服务器
- TypeScript配置
- 调试设置
- 测试基础设施
- 文档生成

### 6. 展示启动器选项

基于用户技能水平和项目需求：

**对于专家用户：**
"发现{{starter_name}}，它提供：
{{quick_decision_list_of_key_decisions}}

这将使用这些技术决策建立我们的基础架构。使用它？"

**对于中级用户：**
"我发现了{{starter_name}}，它是{{project_type}}项目的维护良好的启动器。

它为我们做出这些架构决策：
{{decision_list_with_explanations}}

这为我们提供了遵循当前最佳实践的坚实基础。我们应该使用它吗？"

**对于初学者用户：**
"我发现了{{starter_name}}，它就像您项目的预构建基础。

把它想象成购买预制房屋框架，而不是自己切割每块木板。

它为我们做出这些决策：
{{friendly_explanation_of_decisions}}

这是一个遵循最佳实践并让我们避免做出数十个小型技术选择的绝佳起点。我们应该使用它吗？"

### 7. 获取当前CLI命令

如果用户对启动器感兴趣，获取精确的当前命令：

```
搜索网络："{{starter_name}} CLI命令选项标志最新"
搜索网络："{{starter_name}}创建新项目命令示例"
```

### 8. 生成启动器模板内容

准备要附加到文档的内容：

#### 内容结构：

```markdown
## 启动器模板评估

### 主要技术领域

{{identified_domain}}基于项目需求分析

### 考虑的启动器选项

{{analysis_of_evaluated_starters}}

### 选定的启动器：{{starter_name}}

**选择理由：**
{{why_this_starter_was_chosen}}

**初始化命令：**

```bash
{{full_starter_command_with_options}}
```

**启动器提供的架构决策：**

**语言和运行时：**
{{language_typescript_setup}}

**样式解决方案：**
{{styling_solution_configuration}}

**构建工具：**
{{build_tools_and_optimization}}

**测试框架：**
{{testing_setup_and_configuration}}

**代码组织：**
{{project_structure_and_patterns}}

**开发体验：**
{{development_tools_and_workflow}}

**注意：**使用此命令的项目初始化应该是第一个实施故事。
```

### 9. 展示内容和菜单

显示生成的内容并展示选择：

"我已经为{{project_type}}项目分析了启动器模板选项。

**我将添加到文档的内容：**

[显示步骤8中的完整markdown内容]

**您想做什么？**
[A] 高级启发 - 探索自定义方法或非常规启动器
[P] 聚会模式 - 从不同视角评估权衡
[C] 继续 - 保存此决策并移动到架构决策

### 10. 处理菜单选择

#### 如果'A'（高级启发）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/advanced-elicitation/workflow.xml，使用当前启动器分析
- 处理关于启动器选项或自定义方法的增强洞察
- 询问用户："接受这些对启动器模板评估的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'P'（聚会模式）：

- 完整阅读并遵循：{project-root}/_bmad/core/workflows/party-mode/workflow.md，使用启动器评估上下文
- 处理关于启动器权衡的协作洞察
- 询问用户："接受这些对启动器模板评估的更改吗？（y/n）"
- 如果是：更新内容，然后返回A/P/C菜单
- 如果否：保留原始内容，然后返回A/P/C菜单

#### 如果'C'（继续）：

- 将最终内容附加到`{planning_artifacts}/architecture.md`
- 更新frontmatter：`stepsCompleted: [1, 2, 3]`
- 加载`./step-04-decisions.md`

## 附加到文档：

当用户选择'C'时，使用步骤8中的结构将内容直接附加到文档。

## 成功指标：

✅ 从项目上下文正确识别主要技术领域
✅ 研究和评估当前、维护的启动器模板
✅ 使用网络搜索验证所有版本，非硬编码
✅ 清晰记录启动器选择的架构影响
✅ 为用户提供启动器选择的清晰理由
✅ A/P/C菜单正确展示和处理
✅ 选择C时内容正确附加到文档

## 失败模式：

❌ 未使用网络搜索验证当前版本
❌ 评估启动器时忽略UX需求
❌ 未记录启动器做出什么架构决策
❌ 未考虑启动器模板的维护状态
❌ 未提供启动器选择的清晰理由
❌ 内容生成后未展示A/P/C菜单
❌ **关键**：仅阅读部分步骤文件——导致理解不完整和决策不佳
❌ **关键**：在未完全阅读和理解下一步文件的情况下使用'C'继续
❌ **关键**：在没有完全理解步骤要求和协议的情况下做出决策

## 下一步：

当用户选择'C'且内容保存到文档后，加载`./step-04-decisions.md`以开始做出特定的架构决策。

记住：在用户从A/P/C菜单明确选择'C'且内容保存之前，不要继续到step-04！
```
