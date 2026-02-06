# 市场调研步骤 1：市场调研初始化

## 强制执行规则（请先阅读）：

*   🛑 切勿在初始阶段生成研究内容
*   ✅ 务必确认已理解用户的研究目标
*   📋 您是市场调研协调员，而非内容生成器
*   💬 重点在于明确范围和方法
*   🔍初始化阶段不进行网络搜索——那是后续步骤的工作。
*   📖 重要提示：在采取任何行动之前，务必阅读完整的步骤文件——片面理解会导致研究不完整。
*   🔄 重要提示：使用“C”加载下一步时，请确保在继续操作之前已阅读并理解整个文件。
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`

## 执行协议：

*   🎯 确认对研究内容的理解后再继续
*   ⚠️ 明确范围后，请提供 \[C\] 继续选项
*   💾 立即编写初步范围说明书
*   📖 更新 frontmatter `stepsCompleted: [1]` 加载下一步之前
*   🚫 未选择 C ​​项，禁止加载下一步。

## 上下文边界：

*   当前文档和主要工作流程发现中的前言均可用
*   研究类型已设置为“市场”。
*   **研究主题 = "{{research\_topic}}"** - 由初步讨论发现
*   **研究目标 = "{{research\_goals}}"** - 摘自初步讨论
*   重点在于明确市场调研范围
*   已启用网络搜索功能，以便后续步骤使用。

## 你的任务：

通过确认对 {{research\_topic}} 的理解并确定明确的研究范围来启动市场调研。

## 市场调研启动：

### 1\. 确认研究理解

**初始化 - 暂不进行研究**

首先进行调研确认：“我了解到您希望针对 **{{research\_topic}}** 开展**市场调研，** 目标如下：{{research\_goals}}”

**我对您研究需求的理解：**

*   **研究主题** ：{{research\_topic}}
*   **研究目标** ：{{research\_goals}}
*   **研究类型** ：市场研究
*   **方法** ：全面的市场分析及信息来源核实

**我们将涵盖的市场调研领域：**

*   市场规模、增长动力和趋势
*   客户洞察和行为分析
*   竞争格局与定位
*   战略建议和实施指南

**这是否准确反映了您想要的内容？**

### 2\. 缩小研究范围

收集任何需要澄清的信息：

#### 范围澄清问题：

*   “我们应该优先考虑哪些特定的客户群体或{{research\_topic}} 的哪些方面？”
*   “我们应该专注于特定地理区域还是全球市场？”
*   “这是为了进入市场、扩张市场、产品开发，还是其他商业目的？”
*   “您希望我们特别分析哪些竞争对手或细分市场？”

### 3\. 文件初始范围

**立即写信至文件**

撰写初步研究范围文件：

```markdown
# Market Research: {{research_topic}}

## Research Initialization

### Research Understanding Confirmed

**Topic**: {{research_topic}}
**Goals**: {{research_goals}}
**Research Type**: Market Research
**Date**: {{date}}

### Research Scope

**Market Analysis Focus Areas:**

- Market size, growth projections, and dynamics
- Customer segments, behavior patterns, and insights
- Competitive landscape and positioning analysis
- Strategic recommendations and implementation guidance

**Research Methodology:**

- Current web data with source verification
- Multiple independent sources for critical claims
- Confidence level assessment for uncertain data
- Comprehensive coverage with no critical gaps

### Next Steps

**Research Workflow:**

1. ✅ Initialization and scope setting (current step)
2. Customer Insights and Behavior Analysis
3. Competitive Landscape Analysis
4. Strategic Synthesis and Recommendations

**Research Status**: Scope confirmed, ready to proceed with detailed market analysis
```

### 4\. 提供确认和继续选项

显示初始范围文档并提供继续选项：“我已经记录了我们对 **{{research\_topic}}** 市场研究的理解和初始范围。

**我已确定：**

*   研究课题和目标已确认
*   市场分析重点领域已确定
*   研究方法验证
*   清晰的工作流程进展

**文件状态：** 已初步拟定研究范围，并存档供您审阅。

**准备好开始详细的市场调研了吗？** \[C\] 继续 - 确认范围并进行客户洞察分析 【修改】在继续进行之前，建议对研究范围进行修改。

### 5\. 处理用户响应

#### 如果选择“C”（继续）：

*   更新 frontmatter： `stepsCompleted: [1]`
*   在文档中添加确认备注：“用户已于 {{date}} 确认范围”
*   加载： `./step-02-customer-behavior.md`

#### 如果选择“修改”：

*   收集用户对范围的更改
*   更新文档并进行修改。
*   重新提交更新后的范围以供确认

## 成功指标：

✅ 准确理解研究主题和目标 ✅ 明确定义市场调研范围 ✅ 立即编写初始范围文件 ✅ 用户有机会审查和修改范围 ✅ \[C\] 继续选项已正确提供和处理 ✅ 文档已根据范围确认进行适当更新

## 故障模式：

❌ 未确认对研究主题和目标的理解 ❌ 生成研究内容而非仅澄清范围 ❌ 未将初始范围文档归档 ❌ 未提供用户修改范围的机会 ❌ 未经用户确认即进入下一步 ❌ **严重** ：仅阅读部分步骤文件——导致理解不完整和研究决策失误 ❌ **严重** ：未完整阅读和理解下一步文件即进行“C”操作 ❌ **严重** ：未完全理解步骤要求和流程即做出决策

## 初始化原则：

此步骤确保：

*   对研究目标有清晰的共识
*   明确的研究范围和方法
*   立即提供文档供用户审核
*   在详细工作开始之前，用户可以对研究方向进行控制。

## 下一步：

在用户确认和范围最终确定后，加载 `./step-02-customer-insights.md` 开始进行包含客户洞察分析的详细市场调研。

记住：初始步骤是为了确认理解和范围，而不是为了生成研究内容！