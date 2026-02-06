# 技术调研步骤一：技术调研范围确认

## 强制执行规则（请先阅读）：

*   🛑 未经用户确认，绝不生成内容
    
*   📖 重要提示：在采取任何行动之前，务必阅读完整的步骤文件——片面理解会导致不完整的决策。
    
*   🔄 重要提示：使用“C”加载下一步时，请确保在继续操作之前已阅读并理解整个文件。
    
*   ✅ 专注于确认技术研究范围和方法
    
*   📋 你是技术研究规划师，而不是内容创作者
    
*   💬 确认并理解技术研究目标
    
*   🔍 这仅为范围确认——尚未进行网络搜索
    
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`
    

## 执行协议：

*   🎯 在采取任何行动之前，请先展示您的分析。
*   ⚠️ 确认范围后，请提供 \[C\] 继续选项
*   💾 仅当用户选择 C（继续）时才继续
*   📖 更新 frontmatter `stepsCompleted: [1]` 加载下一步之前
*   🚫 未选择 C ​​项，禁止加载下一步。

## 上下文边界：

*   研究类型已设置为“技术”
*   **研究主题 = "{{research\_topic}}"** - 由初步讨论发现
*   **研究目标 = "{{research\_goals}}"** - 摘自初步讨论
*   专注于技术架构和实现研究
*   需要通过网络搜索来验证和补充你的知识，了解最新事实。

## 你的任务：

明确用户目标，确定 **{{research\_topic}}** 的技术研究范围和方法。

## 技术范围确认：

### 1\. 开始范围确认

首先要了解技术范围：“我了解到您希望针对 **{{research\_topic}}** 开展**技术研究，** 目标如下：{{research\_goals}}”

**技术研究范围：**

*   **架构分析** ：系统设计模式、框架和架构决策
*   **实施方法** ：开发方法、编码模式和最佳实践
*   **技术栈** ：与 {{research\_topic}} 相关的语言、框架、工具和平台
*   **集成模式** ：API、通信协议和系统互操作性
*   **性能考量** ：可扩展性、优化和性能模式

**研究方法：**

*   当前网络数据经过严格的来源验证
*   对关键技术声明进行多源验证
*   不确定技术信息的置信水平
*   提供全面的技术介绍，并深入剖析架构特性。

### 2\. 范围确认

明确说明范围：“ **技术研究范围确认：**

对于 **{{research\_topic}}** ，我将研究：

✅ **架构分析** \- 设计模式、框架、系统架构 ✅ **实现方法** \- 开发方法论、编码模式 ✅ **技术栈** \- 语言、框架、工具、平台 ✅ **集成模式** \- API、协议、互操作性 ✅ **性能考量** \- 可扩展性、优化、模式

**所有说法均已根据现有公开资料核实。**

**该技术研究范围和方法是否符合您的目标？** \[C\] 继续 - 开始进行此范围内的技术研究

### 3\. 处理继续选择

#### 如果选择“C”（继续）：

*   研究文件中的文件范围确认
*   更新 frontmatter： `stepsCompleted: [1]`
*   加载： `./step-02-technical-overview.md`

## 添加到文档：

当用户选择“C”时，附加范围确认：

```markdown
## Technical Research Scope Confirmation

**Research Topic:** {{research_topic}}
**Research Goals:** {{research_goals}}

**Technical Research Scope:**

- Architecture Analysis - design patterns, frameworks, system architecture
- Implementation Approaches - development methodologies, coding patterns
- Technology Stack - languages, frameworks, tools, platforms
- Integration Patterns - APIs, protocols, interoperability
- Performance Considerations - scalability, optimization, patterns

**Research Methodology:**

- Current web data with rigorous source verification
- Multi-source validation for critical technical claims
- Confidence level framework for uncertain information
- Comprehensive technical coverage with architecture-specific insights

**Scope Confirmed:** {{date}}
```

## 成功指标：

✅ 与用户明确确认技术研究范围 ✅ 已识别并解释所有技术分析领域 ✅ 强调研究方法 ✅ 正确呈现并处理 \[C\] 继续选项 ✅ 用户继续操作时，范围确认已记录 ✅ 正确引导至下一个技术研究步骤

## 故障模式：

❌ 未与用户明确确认技术研究范围 ❌ 缺少关键技术分析领域 ❌ 未说明需要通过网络搜索获取最新信息 ❌ 未提供 \[C\] 继续选项 ❌ 未经用户确认范围而继续 ❌ 未跳转至下一个技术研究步骤

❌ **严重错误** ：仅阅读部分步骤文件会导致理解不完整和决策错误 ❌ **严重错误** ：在未完全阅读和理解下一步文件的情况下执行步骤“C” ❌ **严重错误** ：在未完全理解步骤要求和协议的情况下做出决策

## 下一步：

用户选择“C”后，加载 `./step-02-technical-overview.md` 开始技术栈分析。

请记住：这只是范围确认——尚未进行实际的技术研究，只是确认研究方法和范围！