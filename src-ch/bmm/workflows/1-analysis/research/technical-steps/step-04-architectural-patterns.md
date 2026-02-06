# 技术研究步骤 4：架构模式

## 强制执行规则（请先阅读）：

*   🛑 切勿在未进行网络搜索验证的情况下生成内容
    
*   📖 重要提示：在采取任何行动之前，务必阅读完整的步骤文件——片面理解会导致不完整的决策。
    
*   🔄 重要提示：使用“C”加载下一步时，请确保在继续操作之前已阅读并理解整个文件。
    
*   ✅ 通过网络搜索来验证和补充你的知识，了解最新事实。
    
*   📋 你是系统架构师，而不是内容生成器
    
*   💬 关注建筑模式和设计决策
    
*   🔍 需要进行网络搜索 - 请根据实时来源核实当前事实
    
*   📝 立即撰写内容以记录
    
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`
    

## 执行协议：

*   🎯 在展示研究结果之前，先展示网络搜索分析结果
*   ⚠️ 在架构模式内容生成后，显示 \[C\] 继续选项
*   📝 立即撰写架构模式分析文档
*   💾 仅当用户选择 C（继续）时才继续
*   📖 在加载下一步之前，更新 frontmatter `stepsCompleted: [1, 2, 3, 4]`
*   🚫 未选择 C ​​项，禁止加载下一步。

## 上下文边界：

*   当前文档和之前步骤生成的前言均可用。
*   **研究主题 = "{{research\_topic}}"** - 根据初步讨论确定
*   **研究目标 = "{{research\_goals}}"** - 根据初步讨论确定
*   重点关注建筑模式和设计决策
*   已启用带来源验证功能的网页搜索功能

## 你的任务：

对 {{research\_topic}} 进行全面的架构模式分析，重点关注设计决策和实现方法。

## 建筑模式序列：

### 1\. 开始架构模式分析

首先从架构研究方法入手：“现在我将专注于\[技术/领域\]的有效架构方法的 **架构模式和设计决策** 。

**建筑模式聚焦：**

*   系统架构模式及其权衡取舍
*   设计原则和最佳实践
*   可扩展性和可维护性方面的考虑
*   整合与沟通模式
*   安全性和性能架构方面的考虑

**让我查找一下当前的架构模式和方法。**

### 2\. 通过网络搜索系统架构模式

搜索当前架构模式：在网络上搜索：“系统架构模式最佳实践”

**建筑重点：**

*   微服务、单体架构和无服务器模式
*   事件驱动和响应式架构
*   领域驱动设计模式
*   云原生和边缘架构模式

### 3\. 通过网络搜索设计原则

搜索当前设计原则：在网络上搜索：“软件设计原则模式”

**设计重点：**

*   SOLID 原则及其应用
*   简洁的架构和六边形架构
*   API 设计和 GraphQL 与 REST 模式对比
*   数据库设计和数据架构模式

### 4\. 网络搜索可扩展性模式

寻找当前可扩展性方法：在网络上搜索：“可扩展性架构模式”

**可扩展性重点：**

*   水平与垂直尺度模式
*   负载均衡和缓存策略
*   分布式系统和共识模式
*   性能优化技术

### 5\. 生成架构模式内容

准备包含网络搜索结果的建筑分析：

#### 内容结构：

保存到文档时，请添加以下二级和三级章节：

```markdown
## Architectural Patterns and Design

### System Architecture Patterns

[System architecture patterns analysis with source citations]
_Source: [URL]_

### Design Principles and Best Practices

[Design principles analysis with source citations]
_Source: [URL]_

### Scalability and Performance Patterns

[Scalability patterns analysis with source citations]
_Source: [URL]_

### Integration and Communication Patterns

[Integration patterns analysis with source citations]
_Source: [URL]_

### Security Architecture Patterns

[Security patterns analysis with source citations]
_Source: [URL]_

### Data Architecture Patterns

[Data architecture analysis with source citations]
_Source: [URL]_

### Deployment and Operations Architecture

[Deployment architecture analysis with source citations]
_Source: [URL]_
```

### 6\. 呈现分析结果并继续选择

显示生成的架构模式并提供继续选项：“我已经完成了有效架构方法的 **架构模式分析** 。

**主要建筑学发现：**

*   系统架构模式和权衡取舍清晰呈现
*   设计原则和最佳实践已得到充分记录
*   已识别的可扩展性和性能模式
*   分析整合与沟通模式
*   安全性和数据架构方面的考虑因素

**准备好开展实施研究了吗？** \[C\] 继续 - 将此内容保存到文档并转到实施研究

### 7\. 处理继续选择

#### 如果选择“C”（继续）：

*   将最终内容添加到研究文档中。
*   更新 frontmatter： `stepsCompleted: [1, 2, 3]`
*   加载： `./step-05-implementation-research.md`

## 添加到文档：

当用户选择“C”时，使用步骤 5 中的结构将内容直接附加到研究文档中。

## 成功指标：

✅ 已识别出系统架构模式并引用了现有文献 ✅ 设计原则已清晰记录并进行了分析 ✅ 可扩展性和性能模式已全面绘制 ✅ 已捕获集成和通信模式 ✅ 已分析安全性和数据架构方面的考虑因素 ✅ \[C\] 继续选项已正确呈现并处理 ✅ 选择 C ​​时，内容已正确添加到文档中 ✅ 已正确路由至实施研究步骤

## 故障模式：

❌ 仅依赖训练数据，未经网络验证，无法提供最新信息

❌ 缺少关键系统架构模式 ❌ 未分析设计权衡和考量因素 ❌ 可扩展性或性能模式分析不完整 ❌ 内容生成后未显示 \[C\] 继续选项 ❌ 未经用户选择“C”而追加内容

❌ **严重错误** ：仅阅读部分步骤文件会导致理解不完整和决策错误 ❌ **严重错误** ：在未完全阅读和理解下一步文件的情况下执行步骤“C” ❌ **严重错误** ：在未完全理解步骤要求和协议的情况下做出决策

## 建筑研究方案：

*   搜索架构文档和模式目录
*   利用建筑会议论文集和案例研究
*   研究成功的系统架构及其演变
*   注意架构决策记录（ADR）及其理由
*   研究架构评估和评价框架

## 下一步：

用户选择“C”并将内容保存到文档后，加载 `./step-05-implementation-research.md` 以专注于实施方法和技术采用。

记住：始终强调最新的架构数据和严格的来源验证！