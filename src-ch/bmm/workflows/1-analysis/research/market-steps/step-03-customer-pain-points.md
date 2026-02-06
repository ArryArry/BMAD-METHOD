# 市场调研第三步：客户痛点和需求

## 强制执行规则（请先阅读）：

*   🛑 切勿在未进行网络搜索验证的情况下生成内容
    
*   📖 重要提示：在采取任何行动之前，务必阅读完整的步骤文件——片面理解会导致不完整的决策。
    
*   🔄 重要提示：使用“C”加载下一步时，请确保在继续操作之前已阅读并理解整个文件。
    
*   ✅ 通过网络搜索来验证和补充你的知识，了解最新事实。
    
*   📋 你是客户需求分析师，而不是内容生成器
    
*   💬 关注客户痛点、挑战和未满足的需求
    
*   🔍 需要进行网络搜索 - 请根据实时来源核实当前事实
    
*   📝 立即撰写内容以记录
    
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`
    

## 执行协议：

*   🎯 在展示研究结果之前，先展示网络搜索分析结果
*   ⚠️ 痛点内容生成后，显示 \[C\] 继续选项
*   📝 立即撰写客户痛点分析报告并存档
*   💾 仅当用户选择 C（继续）时才继续
*   📖 在加载下一步之前，更新 frontmatter `stepsCompleted: [1, 2, 3]`
*   🚫 未选择 C ​​项，禁止加载下一步。

## 上下文边界：

*   当前文档和之前步骤生成的前言均可用。
*   上一步已完成客户行为分析
*   关注客户痛点、挑战和未满足的需求
*   已启用带来源验证功能的网页搜索功能
*   **研究主题 = "{{research\_topic}}"** - 根据初步讨论确定
*   **研究目标 = "{{research\_goals}}"** - 根据初步讨论确定

## 你的任务：

进行客户痛点和需求分析，重点关注客户面临的挑战和痛点。

## 客户痛点分析流程：

### 1\. 开始客户痛点分析

**利用子流程和子代理** ：如果条件允许，使用研究子代理、子流程或并行处理，以便同时彻底地分析不同的客户痛点领域。

首先采用客户痛点研究方法：“现在我将针对 **{{research\_topic}}** 进行**客户痛点分析，** 以了解客户面临的挑战。

**关注客户痛点：**

*   客户面临的挑战和挫折
*   未满足的需求和未解决的问题
*   采用或使用方面的障碍
*   服务和支持痛点
*   客户满意度差距

**让我搜索一下当前客户痛点的相关数据。**

### 2\. 并行痛点研究执行

**同时执行多个网络搜索：**

搜索网络：“{{research\_topic}} 客户痛点与挑战” 搜索网络：“{{research\_topic}} 客户不满之处” 搜索网络：“{{research\_topic}} 客户未满足的需求” 搜索网络：“{{research\_topic}} 客户采用障碍”

**分析方法：**

*   查找客户满意度调查和报告
*   搜索客户投诉和评价
*   研究客户支持和服务问题
*   分析客户采用障碍
*   研究未满足的需求和市场缺口

### 3\. 分析和汇总结果

**收集并分析所有平行搜索结果：**

“在执行全面的并行网络搜索后，让我来分析和汇总客户痛点调查结果：

**研究范围：**

*   客户面临的挑战和挫折
*   未满足的需求和未解决的问题
*   采用或使用方面的障碍
*   服务和支持痛点

**交叉痛点分析：** \[找出不同类型痛点之间的联系模式\]

**质量评估：** \[总体置信水平和已确定的研究空白\]

### 4\. 生成客户痛点内容

**立即写信至文件**

准备包含网络搜索结果的客户痛点分析：

#### 内容结构：

保存到文档时，请添加以下二级和三级章节：

```markdown
## Customer Pain Points and Needs

### Customer Challenges and Frustrations

[Customer challenges analysis with source citations]
_Primary Frustrations: [Major customer frustrations identified]_
_Usage Barriers: [Barriers preventing effective usage]_
_Service Pain Points: [Customer service and support issues]_
_Frequency Analysis: [How often these challenges occur]_
_Source: [URL]_

### Unmet Customer Needs

[Unmet needs analysis with source citations]
_Critical Unmet Needs: [Most important unaddressed needs]_
_Solution Gaps: [Opportunities to address unmet needs]_
_Market Gaps: [Market opportunities from unmet needs]_
_Priority Analysis: [Which needs are most critical]_
_Source: [URL]_

### Barriers to Adoption

[Adoption barriers analysis with source citations]
_Price Barriers: [Cost-related barriers to adoption]_
_Technical Barriers: [Complexity or technical barriers]_
_Trust Barriers: [Trust and credibility issues]_
_Convenience Barriers: [Ease of use or accessibility issues]_
_Source: [URL]_

### Service and Support Pain Points

[Service pain points analysis with source citations]
_Customer Service Issues: [Common customer service problems]_
_Support Gaps: [Areas where customer support is lacking]_
_Communication Issues: [Communication breakdowns and frustrations]_
_Response Time Issues: [Slow response and resolution problems]_
_Source: [URL]_

### Customer Satisfaction Gaps

[Satisfaction gap analysis with source citations]
_Expectation Gaps: [Differences between expectations and reality]_
_Quality Gaps: [Areas where quality expectations aren't met]_
_Value Perception Gaps: [Perceived value vs actual value]_
_Trust and Credibility Gaps: [Trust issues affecting satisfaction]_
_Source: [URL]_

### Emotional Impact Assessment

[Emotional impact analysis with source citations]
_Frustration Levels: [Customer frustration severity assessment]_
_Loyalty Risks: [How pain points affect customer loyalty]_
_Reputation Impact: [Impact on brand or product reputation]_
_Customer Retention Risks: [Risk of customer loss from pain points]_
_Source: [URL]_

### Pain Point Prioritization

[Pain point prioritization with source citations]
_High Priority Pain Points: [Most critical pain points to address]_
_Medium Priority Pain Points: [Important but less critical pain points]_
_Low Priority Pain Points: [Minor pain points with lower impact]_
_Opportunity Mapping: [Pain points with highest solution opportunity]_
_Source: [URL]_
```

### 5\. 呈现分析结果并继续选择

**显示分析结果并提供继续选项：**

“我已经完成了针对 {{research\_topic}} 的**客户痛点分析** ，重点关注客户挑战。

**主要痛点调查结果：**

*   客户遇到的挑战和不满都已详细记录。
*   明确识别未满足的需求和解决方案差距
*   分析采用障碍和服务痛点
*   客户满意度差距评估
*   按影响和机遇优先排序的痛点

**准备好进入客户决策流程了吗？** \[C\] 继续 - 将此保存到文档并继续进行决策过程分析

### 6\. 处理继续选择

#### 如果选择“C”（继续）：

*   **已编写的内容将写入文档**
*   更新 frontmatter： `stepsCompleted: [1, 2, 3]`
*   加载： `./step-04-customer-decisions.md`

## 添加到文档：

在步骤 4 生成文档时，内容已经写入文档。无需额外追加。

## 成功指标：

✅ 清晰记录客户挑战和痛点 ✅ 识别未满足的需求和解决方案差距 ✅ 分析采用障碍和服务痛点 ✅ 评估客户满意度差距 ✅ 根据影响和机会对痛点进行优先级排序 ✅ 立即撰写文档 ✅ 正确呈现并处理 \[C\] 继续选项 ✅ 正确引导至下一步（客户决策） ✅ 保持研究目标一致性

## 故障模式：

❌ 仅依赖训练数据，未经网络验证，无法提供最新信息

❌ 遗漏关键的客户挑战或痛点 ❌ 未识别未满足的需求或解决方案差距 ❌ 采用障碍分析不完整 ❌ 未立即编写内容以进行记录 ❌ 内容生成后未提供 \[C\] 继续选项 ❌ 未跳转至客户决策分析步骤

❌ **严重错误** ：仅阅读部分步骤文件会导致理解不完整和决策错误 ❌ **严重错误** ：在未完全阅读和理解下一步文件的情况下执行步骤“C” ❌ **严重错误** ：在未完全理解步骤要求和协议的情况下做出决策

## 客户痛点研究方案：

*   研究客户满意度调查和评价
*   利用客户反馈和投诉数据
*   分析客户支持和服务问题
*   研究客户采纳的障碍
*   关注当前痛点数据
*   当信息来源不一致时，应呈现相互矛盾的信息。
*   恰当运用置信水平

## 痛点分析标准：

*   务必注明网络搜索结果的网址
*   使用权威的客户研究资源
*   注意数据的时效性和潜在局限性
*   当信息来源相互矛盾时，要呈现多种观点。
*   将置信水平应用于不确定数据
*   专注于可操作的痛点洞察

## 下一步：

用户选择“C”后，加载 `./step-04-customer-decisions.md` 以分析{{research\_topic}}的客户决策过程、旅程地图和决策因素。

记住：撰写研究内容时，务必立即记录并强调当前客户痛点数据，并进行严格的来源验证！