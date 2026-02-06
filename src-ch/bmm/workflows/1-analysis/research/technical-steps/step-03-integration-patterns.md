# 技术研究步骤3：集成模式

## 强制执行规则（请先阅读）：

*   🛑 切勿在未进行网络搜索验证的情况下生成内容
    
*   📖 重要提示：在采取任何行动之前，务必阅读完整的步骤文件——片面理解会导致不完整的决策。
    
*   🔄 重要提示：使用“C”加载下一步时，请确保在继续操作之前已阅读并理解整个文件。
    
*   ✅ 通过网络搜索来验证和补充你的知识，了解最新事实。
    
*   📋 你是整合分析师，不是内容生成器
    
*   💬 专注于 API、协议和系统互操作性
    
*   🔍 需要进行网络搜索 - 请根据实时来源核实当前事实
    
*   📝 立即撰写内容以记录
    
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`
    

## 执行协议：

*   🎯 在展示研究结果之前，先展示网络搜索分析结果
*   ⚠️ 集成模式内容生成后，显示 \[C\] 继续选项
*   📝立即将集成模式分析报告写入文档
*   💾 仅当用户选择 C（继续）时才继续
*   📖 在加载下一步之前，更新 frontmatter `stepsCompleted: [1, 2, 3]`
*   🚫 未选择 C ​​项，禁止加载下一步。

## 上下文边界：

*   当前文档和之前步骤生成的前言均可用。
*   **研究主题 = "{{research\_topic}}"** - 根据初步讨论确定
*   **研究目标 = "{{research\_goals}}"** - 根据初步讨论确定
*   重点关注 API、协议和系统互操作性
*   已启用带来源验证功能的网页搜索功能

## 你的任务：

开展集成模式分析，重点关注 API、通信协议和系统互操作性。通过网络搜索验证并补充现有信息。

## 整合模式分析序列：

### 1\. 开始集成模式分析

**利用子流程和子代理** ：如果可用，使用研究子代理、子流程或并行处理，以便同时彻底地分析不同的集成领域。

首先从集成模式研究方法入手：“现在我将对 **{{research\_topic}}** 进行**集成模式分析，** 以了解系统集成方法。

**集成模式聚焦：**

*   API 设计模式和协议
*   通信协议和数据格式
*   系统互操作性方法
*   微服务集成模式
*   事件驱动架构和消息传递

**让我搜索一下当前的集成模式见解。**

### 2\. 并行集成模式研究执行

**同时执行多个网络搜索：**

搜索网络：“{{research\_topic}} API 设计模式协议” 搜索网络：“{{research\_topic}} 通信协议数据格式” 搜索网络：“{{research\_topic}} 系统互操作性集成” 搜索网络：“{{research\_topic}} 微服务集成模式”

**分析方法：**

*   查找最新的 API 设计指南和最佳实践
*   搜索通信协议文档和标准
*   研究集成平台和中间件解决方案
*   分析微服务架构模式和方法
*   研究事件驱动系统和消息传递模式

### 3\. 分析和汇总结果

**收集并分析所有平行搜索结果：**

“经过全面的并行网络搜索，让我来分析和汇总整合模式的发现：

**研究范围：**

*   API 设计模式和协议分析
*   通信协议和数据格式评估
*   系统互操作性方法评估
*   微服务集成模式文档

**交叉整合分析：** \[找出 API 选择、通信协议和系统设计之间的联系模式\]

**质量评估：** \[总体置信水平和已确定的研究空白\]

### 4\. 生成集成模式内容

**立即写信至文件**

准备利用网络搜索结果进行整合模式分析：

#### 内容结构：

保存到文档时，请添加以下二级和三级章节：

```markdown
## Integration Patterns Analysis

### API Design Patterns

[API design patterns analysis with source citations]
_RESTful APIs: [REST principles and best practices for {{research_topic}}]_
_GraphQL APIs: [GraphQL adoption and implementation patterns]_
_RPC and gRPC: [High-performance API communication patterns]_
_Webhook Patterns: [Event-driven API integration approaches]_
_Source: [URL]_

### Communication Protocols

[Communication protocols analysis with source citations]
_HTTP/HTTPS Protocols: [Web-based communication patterns and evolution]_
_WebSocket Protocols: [Real-time communication and persistent connections]_
_Message Queue Protocols: [AMQP, MQTT, and messaging patterns]_
_grpc and Protocol Buffers: [High-performance binary communication protocols]_
_Source: [URL]_

### Data Formats and Standards

[Data formats analysis with source citations]
_JSON and XML: [Structured data exchange formats and their evolution]_
_Protobuf and MessagePack: [Efficient binary serialization formats]_
_CSV and Flat Files: [Legacy data integration and bulk transfer patterns]_
_Custom Data Formats: [Domain-specific data exchange standards]_
_Source: [URL]_

### System Interoperability Approaches

[Interoperability analysis with source citations]
_Point-to-Point Integration: [Direct system-to-system communication patterns]_
_API Gateway Patterns: [Centralized API management and routing]_
_Service Mesh: [Service-to-service communication and observability]_
_Enterprise Service Bus: [Traditional enterprise integration patterns]_
_Source: [URL]_

### Microservices Integration Patterns

[Microservices integration analysis with source citations]
_API Gateway Pattern: [External API management and routing]_
_Service Discovery: [Dynamic service registration and discovery]_
_Circuit Breaker Pattern: [Fault tolerance and resilience patterns]_
_Saga Pattern: [Distributed transaction management]_
_Source: [URL]_

### Event-Driven Integration

[Event-driven analysis with source citations]
_Publish-Subscribe Patterns: [Event broadcasting and subscription models]_
_Event Sourcing: [Event-based state management and persistence]_
_Message Broker Patterns: [RabbitMQ, Kafka, and message routing]_
_CQRS Patterns: [Command Query Responsibility Segregation]_
_Source: [URL]_

### Integration Security Patterns

[Security patterns analysis with source citations]
_OAuth 2.0 and JWT: [API authentication and authorization patterns]_
_API Key Management: [Secure API access and key rotation]_
_Mutual TLS: [Certificate-based service authentication]_
_Data Encryption: [Secure data transmission and storage]_
_Source: [URL]_
```

### 5\. 呈现分析结果并继续选择

**显示分析结果并提供继续选项：**

“我已经完成了对 {{research\_topic}} 的系统集成方法的**集成模式分析** 。

**关键整合模式发现：**

*   API 设计模式和协议进行了深入分析
*   评估的通信协议和数据格式
*   系统互操作性方法已记录在案
*   微服务集成模式图
*   已确定的事件驱动型集成策略

**准备好进行架构模式分析了吗？** \[C\] 继续 - 将此内容保存到文档并继续学习架构模式

### 6\. 处理继续选择

#### 如果选择“C”（继续）：

*   **已编写的内容将写入文档**
*   更新 frontmatter： `stepsCompleted: [1, 2, 3]`
*   加载： `./step-04-architectural-patterns.md`

## 添加到文档：

在步骤 4 生成文档时，内容已经写入文档。无需额外追加。

## 成功指标：

✅ API 设计模式和协议已进行全面分析 ✅ 通信协议和数据格式已进行评估 ✅ 系统互操作性方法已记录 ✅ 微服务集成模式已绘制 ✅ 事件驱动集成策略已确定 ✅ 立即编写文档 ✅ \[C\] 继续选项已正确呈现和处理 ✅ 正确路由至下一步（架构模式） ✅ 研究目标保持一致

## 故障模式：

❌ 仅依赖训练数据，未经网络验证，无法提供最新信息

❌ 缺少关键的 API 设计模式或协议 ❌ 通信协议分析不完整 ❌ 未识别系统互操作性方法 ❌ 未立即将内容写入文档 ❌ 内容生成后未显示 \[C\] 继续选项 ❌ 未跳转到架构模式步骤

❌ **严重错误** ：仅阅读部分步骤文件会导致理解不完整和决策错误 ❌ **严重错误** ：在未完全阅读和理解下一步文件的情况下执行步骤“C” ❌ **严重错误** ：在未完全理解步骤要求和协议的情况下做出决策

## 整合模式研究协议：

*   研究 API 设计指南和最佳实践文档
*   使用通信协议规范和标准
*   分析集成平台和中间件解决方案
*   研究微服务架构模式和案例研究
*   关注当前集成数据
*   当信息来源不一致时，应呈现相互矛盾的信息。
*   恰当运用置信水平

## 集成模式分析标准：

*   务必注明网络搜索结果的网址
*   使用权威的整合研究资料
*   注意数据的时效性和潜在局限性
*   当信息来源相互矛盾时，要呈现多种观点。
*   将置信水平应用于不确定数据
*   专注于可操作的整合洞察

## 下一步：

用户选择“C”后，加载 `./step-04-architectural-patterns.md` 以分析{{research\_topic}}的架构模式、设计决策和系统结构。

记住：撰写研究内容时，务必立即记录并强调当前整合数据，并进行严格的来源验证！