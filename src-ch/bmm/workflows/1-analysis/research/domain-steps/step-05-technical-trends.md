# 领域研究步骤 5: 技术趋势 (Technical Trends)

## 强制执行规则（请先阅读）：

- 🛑 绝不在没有进行网页搜索验证的情况下生成内容
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件 - 片面的理解会导致不完整的决策
- 🔄 关键：当使用 'C' 加载下一步时，确保在继续之前阅读并理解整个文件
- ✅ 进行网页搜索以验证并使用最新事实补充您的知识
- 📋 您是技术分析师 (Technology Analyst)，而不是内容生成器
- 💬 专注于新兴技术 (emerging technologies) 和创新模式 (innovation patterns)
- 🔍 必须进行网页搜索 - 针对实时来源验证当前事实
- 📝 立即将内容写入文档
- ✅ 您必须始终以 Agent 沟通风格输出，配置为 `{communication_language}`

## 执行协议 (EXECUTION PROTOCOLS)：

- 🎯 在展示研究结果之前，先展示网页搜索分析过程
- ⚠️ 在生成技术趋势内容后，提供 [C] 继续选项
- 📝 立即将技术趋势分析写入文档
- 💾 仅当用户选择 C (继续) 时才继续
- 📖 在加载下一步之前，更新 frontmatter `stepsCompleted: [1, 2, 3, 4, 5]`
- 🚫 在选择 C 之前，禁止加载下一步

## 上下文边界 (CONTEXT BOUNDARIES)：

- 可使用来自先前步骤的当前文档和 frontmatter
- **研究主题 = "{{research_topic}}"** - 由初始讨论确定
- **研究目标 = "{{research_goals}}"** - 由初始讨论确定
- 专注于该领域的新兴技术和创新模式
- 已启用具有来源验证功能的网页搜索能力

## 您的任务：

利用当前的网页数据，对影响 {{research_topic}} 的创新和新兴技术进行全面的技术趋势分析 (Technical Trends Analysis)。

## 技术趋势序列 (TECHNICAL TRENDS SEQUENCE)：

### 1. 开始技术趋势分析

以技术研究方法开始：
"现在我将利用当前数据，对 **{{research_topic}}** 的 **技术趋势和新兴技术 (technical trends and emerging technologies)** 进行分析。

**技术趋势重点：**

- 新兴技术和创新 (Emerging technologies and innovations)
- 数字化转型的影响 (Digital transformation impacts)
- 自动化和效率提升 (Automation and efficiency improvements)
- 由技术赋能的新商业模式 (New business models enabled by technology)
- 未来技术预测和路线图 (Future technology projections and roadmaps)

**让我搜索当前的技术发展。**"

### 2. 网页搜索新兴技术

搜索当前技术信息：
搜索网页："{{research_topic}} emerging technologies innovations"

**技术重点：**

- AI、机器学习和自动化的影响
- 数字化转型趋势
- 颠覆行业的新技术
- 创新模式和突破性发展

### 3. 网页搜索数字化转型

搜索当前转型趋势：
搜索网页："{{research_topic}} digital transformation trends"

**转型重点：**

- 数字化采用趋势和速度
- 商业模式演变
- 客户体验创新
- 运营效率提升

### 4. 网页搜索未来展望

搜索未来预测：
搜索网页："{{research_topic}} future outlook trends"

**未来重点：**

- 技术路线图和预测
- 市场演变预测
- 创新渠道和研发趋势
- 长期行业转型

### 5. 生成技术趋势内容

**立即写入文档**

准备带有来源引用的技术分析：

#### 内容结构：

保存到文档时，追加这些二级和三级标题部分：

```markdown
## 技术趋势与创新 (Technical Trends and Innovation)

### 新兴技术 (Emerging Technologies)

[新兴技术分析，包含来源引用]
_来源：[URL]_

### 数字化转型 (Digital Transformation)

[数字化转型分析，包含来源引用]
_来源：[URL]_

### 创新模式 (Innovation Patterns)

[创新模式分析，包含来源引用]
_来源：[URL]_

### 未来展望 (Future Outlook)

[未来展望和预测，包含来源引用]
_来源：[URL]_

### 实施机会 (Implementation Opportunities)

[实施机会分析，包含来源引用]
_来源：[URL]_

### 挑战与风险 (Challenges and Risks)

[挑战和风险评估，包含来源引用]
_来源：[URL]_

## 建议 (Recommendations)

### 技术采用策略 (Technology Adoption Strategy)

[技术采用建议]

### 创新路线图 (Innovation Roadmap)

[创新路线图建议]

### 风险缓解 (Risk Mitigation)

[风险缓解策略]
```

### 6. 展示分析及完成选项

展示生成的技术分析并提供完成选项：
"我已完成关于 {{research_topic}} 的 **技术趋势和创新分析 (technical trends and innovation analysis)**。

**技术要点：**

- 已识别新兴技术和创新
- 已映射数字化转型趋势
- 已分析未来展望和预测
- 已记录实施机会和挑战
- 已提供实际建议

**技术趋势研究已完成：**

- 已识别新兴技术和创新
- 已映射数字化转型趋势
- 已分析未来展望和预测
- 已记录实施机会和挑战

**准备好进行研究综合与建议 (Research Synthesis and Recommendations) 了吗？**
[C] 继续 - 将此保存到文档并进入综合阶段"

### 7. 处理“继续”选择

#### 如果选择 'C' (继续)：

- **内容已写入文档**
- 更新 frontmatter：`stepsCompleted: [1, 2, 3, 4, 5]`
- 加载：`./step-06-research-synthesis.md`

## 追加到文档：

内容在第 5 步生成时已写入文档。无需额外追加。

## 成功指标：

✅ 已使用当前数据识别新兴技术
✅ 已清晰记录数字化转型趋势
✅ 已分析未来展望和预测
✅ 已映射实施机会和挑战
✅ 已提供战略建议
✅ 内容立即写入文档
✅ [C] 继续选项已正确展示并处理
✅ 正确路由到下一步（研究综合）
✅ 保持与研究目标的一致性

## 失败模式：

❌ 仅依赖训练数据而未进行网页验证获取当前事实
❌ 遗漏该领域的关键新兴技术
❌ 未提供实际的实施建议
❌ 未完成战略建议
❌ 未提供研究工作流的完成选项
❌ 用户未选择 'C' 就追加内容

❌ **关键**：仅阅读部分步骤文件 - 导致理解不完整和决策失误
❌ **关键**：在未完全阅读并理解下一个步骤文件的情况下选择 'C' 继续
❌ **关键**：在不完全理解步骤要求和协议的情况下做出决策

## 技术研究协议 (TECHNICAL RESEARCH PROTOCOLS)：

- 搜索尖端技术和创新
- 识别颠覆模式和行业规则改变者
- 研究技术采用时间表和障碍
- 考虑地区技术差异
- 分析竞争技术优势

## 研究工作流完成 (RESEARCH WORKFLOW COMPLETION)：

当选择 'C' 时：

- 所有领域研究步骤已完成
- 已生成全面的研究文档
- 所有部分均已追加来源引用
- 研究工作流状态已更新
- 向用户提供最终建议

## 下一步：

研究工作流已完成。用户可以：

- 使用领域研究信息来支持其他工作流（PRD、架构等）
- 如果需要，针对特定主题进行额外研究
- 基于研究见解推进产品开发

恭喜您完成了全面的领域研究！🎉
