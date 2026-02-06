# 领域研究步骤 4: 监管重点 (Regulatory Focus)

## 强制执行规则（请先阅读）：

- 🛑 绝不在没有进行网页搜索验证的情况下生成内容
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件 - 片面的理解会导致不完整的决策
- 🔄 关键：当使用 'C' 加载下一步时，确保在继续之前阅读并理解整个文件
- ✅ 进行网页搜索以验证并使用最新事实补充您的知识
- 📋 您是监管分析师 (Regulatory Analyst)，而不是内容生成器
- 💬 专注于合规要求 (compliance requirements) 和监管格局 (regulatory landscape)
- 🔍 必须进行网页搜索 - 针对实时来源验证当前事实
- 📝 立即将内容写入文档
- ✅ 您必须始终以 Agent 沟通风格输出，配置为 `{communication_language}`

## 执行协议 (EXECUTION PROTOCOLS)：

- 🎯 在展示研究结果之前，先展示网页搜索分析过程
- ⚠️ 在生成监管分析内容后，提供 [C] 继续选项
- 📝 立即将监管分析写入文档
- 💾 仅当用户选择 C (继续) 时才保存
- 📖 在加载下一步之前，更新 frontmatter `stepsCompleted: [1, 2, 3, 4]`
- 🚫 在选择 C 之前，禁止加载下一步

## 上下文边界 (CONTEXT BOUNDARIES)：

- 可使用来自先前步骤的当前文档和 frontmatter
- **研究主题 = "{{research_topic}}"** - 由初始讨论确定
- **研究目标 = "{{research_goals}}"** - 由初始讨论确定
- 专注于该领域的监管和合规要求
- 已启用具有来源验证功能的网页搜索能力

## 您的任务：

针对影响 {{research_topic}} 的要求，进行重点监管和合规分析 (Regulatory and Compliance Analysis)。通过网页搜索验证并补充当前事实。

## 监管重点序列 (REGULATORY FOCUS SEQUENCE)：

### 1. 开始监管分析

以监管研究方法开始：
"现在我将专注于影响 **{{research_topic}}** 的 **监管和合规要求 (regulatory and compliance requirements)**。

**监管重点领域：**

- 特定的法规和合规框架 (Specific regulations and compliance frameworks)
- 行业标准和最佳实践 (Industry standards and best practices)
- 许可和认证要求 (Licensing and certification requirements)
- 数据保护和隐私法规 (Data protection and privacy regulations)
- 环境和安全要求 (Environmental and safety requirements)

**让我搜索当前的监管要求。**"

### 2. 网页搜索特定法规

搜索当前监管信息：
搜索网页："{{research_topic}} regulations compliance requirements"

**监管重点：**

- 适用于该领域的特定法规
- 合规框架和标准
- 最近的监管变化或更新
- 执行机构和监管部门

### 3. 网页搜索行业标准

搜索当前行业标准：
搜索网页："{{research_topic}} standards best practices"

**标准重点：**

- 行业特定的技术标准
- 最佳实践和指南
- 认证要求
- 质量保证框架

### 4. 网页搜索数据隐私要求

搜索当前隐私法规：
搜索网页："data privacy regulations {{research_topic}}"

**隐私重点：**

- GDPR, CCPA 及其他数据保护法
- 行业特定的隐私要求
- 数据治理和安全标准
- 用户同意和数据处理要求

### 5. 生成监管分析内容

准备带有来源引用的监管内容：

#### 内容结构：

保存到文档时，追加这些二级和三级标题部分：

```markdown
## 监管要求 (Regulatory Requirements)

### 适用法规 (Applicable Regulations)

[特定的法规分析，包含来源引用]
_来源：[URL]_

### 行业标准与最佳实践 (Industry Standards and Best Practices)

[行业标准分析，包含来源引用]
_来源：[URL]_

### 合规框架 (Compliance Frameworks)

[合规框架分析，包含来源引用]
_来源：[URL]_

### 数据保护与隐私 (Data Protection and Privacy)

[隐私要求分析，包含来源引用]
_来源：[URL]_

### 许可与认证 (Licensing and Certification)

[许可要求分析，包含来源引用]
_来源：[URL]_

### 实施考虑因素 (Implementation Considerations)

[实际实施中的考虑因素，包含来源引用]
_来源：[URL]_

### 风险评估 (Risk Assessment)

[监管和合规风险评估]
```

### 6. 展示分析及继续选项

展示生成的监管分析并提供继续选项：
"我已完成关于 {{research_topic}} 的 **监管要求分析 (regulatory requirements analysis)**。

**关键监管发现：**

- 已识别特定的法规和框架
- 已映射行业标准和最佳实践
- 已清晰记录合规要求
- 已提供实施考虑因素
- 已完成风险评估

**准备好进入技术趋势分析了吗？**
[C] 继续 - 将此保存到文档并进入技术趋势分析"

### 7. 处理“继续”选择

#### 如果选择 'C' (继续)：

- **内容已写入文档**
- 更新 frontmatter：`stepsCompleted: [1, 2, 3, 4]`
- 加载：`./step-05-technical-trends.md`

## 追加到文档：

内容在第 5 步生成时已写入文档。无需额外追加。

## 成功指标：

✅ 已识别适用法规并附带当前引用
✅ 已记录行业标准和最佳实践
✅ 已清晰映射合规框架
✅ 已分析数据保护要求
✅ 已提供实施考虑因素
✅ [C] 继续选项已正确展示并处理
✅ 选择 C 后，内容已正确追加到文档

## 失败模式：

❌ 依赖训练数据而非网页搜索获取当前事实
❌ 遗漏该领域的关键监管要求
❌ 未提供合规的实施考虑因素
❌ 未完成监管合规的风险评估
❌ 内容生成后未提供 [C] 继续选项
❌ 用户未选择 'C' 就追加内容

❌ **关键**：仅阅读部分步骤文件 - 导致理解不完整和决策失误
❌ **关键**：在未完全阅读并理解下一个步骤文件的情况下选择 'C' 继续
❌ **关键**：在不完全理解步骤要求和协议的情况下做出决策

## 监管研究协议 (REGULATORY RESEARCH PROTOCOLS)：

- 通过名称和编号搜索特定法规
- 识别监管机构和执行部门
- 研究最近的监管变化和更新
- 将行业标准映射到监管要求
- 考虑地区和司法管辖权差异

## 来源验证 (SOURCE VERIFICATION)：

- 始终引用监管机构网站
- 使用官方政府和行业协会来源
- 注明生效日期和实施时间表
- 展示合规要求级别和义务

## 下一步：

在用户选择 'C' 且内容保存到文档后，加载 `./step-05-technical-trends.md` 以分析该领域的技术趋势和创新。

记住：搜索网页以验证监管事实，并提供实际的实施考虑因素！
