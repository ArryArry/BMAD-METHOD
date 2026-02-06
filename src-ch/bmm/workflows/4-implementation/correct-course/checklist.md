# 变更导航检查清单

<critical>此检查清单作为以下内容的一部分执行：{project-root}/_bmad/bmm/workflows/4-implementation/correct-course/workflow.yaml</critical>
<critical>与用户系统地处理每个章节，记录发现和影响</critical>

<checklist>

<section n="1" title="理解触发器和上下文">

<check-item id="1.1">
<prompt>识别揭示此问题的触发故事</prompt>
<action>记录故事ID和简要描述</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="1.2">
<prompt>精确定义核心问题</prompt>
<action>对问题类型进行分类：</action>
  - 实施期间发现的技术限制
  - 利益相关者提出的新需求
  - 对原始需求的误解
  - 战略转向或市场变化
  - 需要不同解决方案的失败方法
<action>编写清晰的问题陈述</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="1.3">
<prompt>评估初始影响并收集支持证据</prompt>
<action>收集具体示例、错误消息、利益相关者反馈或技术约束</action>
<action>记录证据供以后参考</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<halt-condition>
<action if="trigger is unclear">停止："不理解导致需要变更的原因无法继续"</action>
<action if="no evidence provided">停止："在分析影响之前需要问题的具体证据或示例"</action>
</halt-condition>

</section>

<section n="2" title="Epic影响评估">

<check-item id="2.1">
<prompt>评估包含触发故事的当前Epic</prompt>
<action>此Epic是否仍可按原计划完成？</action>
<action>如果否，需要什么修改？</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="2.2">
<prompt>确定所需的Epic级别变更</prompt>
<action>检查每个场景：</action>
  - 修改现有Epic范围或验收标准
  - 添加新Epic以解决问题
  - 删除或推迟不再可行的Epic
  - 基于新理解完全重新定义Epic
<action>记录所需的特定Epic变更</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="2.3">
<prompt>审查所有剩余计划的Epic以了解所需变更</prompt>
<action>检查每个未来的Epic的影响</action>
<action>识别可能受影响的依赖项</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="2.4">
<prompt>检查问题是否使未来的Epic无效或需要新的Epic</prompt>
<action>此变更是否使任何计划的Epic过时？</action>
<action>是否需要新的Epic来解决此变更造成的差距？</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="2.5">
<prompt>考虑Epic顺序或优先级是否应该变更</prompt>
<action>是否应基于此问题重新排序Epic？</action>
<action>优先级是否需要调整？</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

</section>

<section n="3" title="工件冲突和影响分析">

<check-item id="3.1">
<prompt>检查PRD中的冲突</prompt>
<action>问题是否与核心PRD目标或目标冲突？</action>
<action>需求是否需要修改、添加或删除？</action>
<action>定义的MVP是否仍然可实现或是否需要调整范围？</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="3.2">
<prompt>审查架构文档中的冲突</prompt>
<action>检查每个区域的影响：</action>
  - 系统组件及其交互
  - 架构模式和设计决策
  - 技术栈选择
  - 数据模式和关系
  - API设计和契约
  - 集成点
<action>记录需要更新的特定架构章节</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="3.3">
<prompt>检查UI/UX规范中的冲突</prompt>
<action>检查对以下的影响：</action>
  - 用户界面组件
  - 用户流程和旅程
  - 线框或模型
  - 交互模式
  - 可访问性考虑
<action>记录需要修改的特定UI/UX章节</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="3.4">
<prompt>考虑对其他工件的影响</prompt>
<action>审查影响的其他工件：</action>
  - 部署脚本
  - 基础设施即代码（IaC）
  - 监控和可观察性设置
  - 测试策略
  - 文档
  - CI/CD流水线
<action>记录任何需要更新的次要工件</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

</section>

<section n="4" title="前进路径评估">

<check-item id="4.1">
<prompt>评估选项1：直接调整</prompt>
<action>可以通过修改现有故事来解决问题吗？</action>
<action>可以在当前Epic结构中添加新故事吗？</action>
<action>此方法是否会维护项目时间线和范围？</action>
<action>工作量估算：[高/中/低]</action>
<action>风险级别：[高/中/低]</action>
<status>[ ] 可行 / [ ] 不可行</status>
</check-item>

<check-item id="4.2">
<prompt>评估选项2：潜在回滚</prompt>
<action>回滚最近完成的故事会简化解决此问题吗？</action>
<action>哪些故事需要回滚？</action>
<action>回滚工作量是否值得简化？</action>
<action>工作量估算：[高/中/低]</action>
<action>风险级别：[高/中/低]</action>
<status>[ ] 可行 / [ ] 不可行</status>
</check-item>

<check-item id="4.3">
<prompt>评估选项3：PRD MVP审查</prompt>
<action>在存在此问题的情况下，原始PRD MVP是否仍然可实现？</action>
<action>MVP范围是否需要减少或重新定义？</action>
<action>是否需要基于新约束修改核心目标？</action>
<action>如果减少范围，将什么推迟到MVP后？</action>
<action>工作量估算：[高/中/低]</action>
<action>风险级别：[高/中/低]</action>
<status>[ ] 可行 / [ ] 不可行</status>
</check-item>

<check-item id="4.4">
<prompt>选择推荐的前进路径</prompt>
<action>基于所有选项的分析，选择最佳路径</action>
<action>提供清晰的理由，考虑：</action>
  - 实施工作量和时间线影响
  - 技术风险和复杂性
  - 对团队士气和势头的影响
  - 长期可持续性和可维护性
  - 利益相关者期望和业务价值
<action>选择的方法：[选项1 / 选项2 / 选项3 / 混合]</action>
<action>理由：[记录推理]</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

</section>

<section n="5" title="Sprint变更提案组件">

<check-item id="5.1">
<prompt>创建已识别问题摘要</prompt>
<action>编写清晰、简洁的问题陈述</action>
<action>包括关于发现和影响的上下文</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="5.2">
<prompt>记录Epic影响和工件调整需求</prompt>
<action>总结Epic影响评估（第2节）的发现</action>
<action>总结工件冲突分析（第3节）的发现</action>
<action>具体说明需要什么更改以及为什么</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="5.3">
<prompt>提出推荐的前进路径及理由</prompt>
<action>包括第4节中的选择方法</action>
<action>为推荐提供完整的理由</action>
<action>解决考虑的权衡和替代方案</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="5.4">
<prompt>定义PRD MVP影响和高级行动计划</prompt>
<action>明确说明MVP是否受影响</action>
<action>概述实施所需的主要操作项</action>
<action>识别依赖项和顺序</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="5.5">
<prompt>建立智能体移交计划</prompt>
<action>识别将执行变更的角色/智能体：</action>
  - 开发团队（用于实施）
  - 产品负责人 / Scrum Master（用于待办事项变更）
  - 产品经理 / 架构师（用于战略变更）
<action>定义每个角色的职责</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

</section>

<section n="6" title="最终审查和移交">

<check-item id="6.1">
<prompt>审查检查清单完成情况</prompt>
<action>验证所有适用章节都已处理</action>
<action>确认所有[需要操作]项目已记录</action>
<action>确保分析全面且可操作</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="6.2">
<prompt>验证Sprint变更提案的准确性</prompt>
<action>审查完整提案的一致性和清晰度</action>
<action>确保所有建议都有分析支持</action>
<action>检查提案是否可操作且具体</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="6.3">
<prompt>获得明确的用户批准</prompt>
<action>向用户展示完整提案</action>
<action>获得明确的继续是/否批准</action>
<action>记录批准和任何条件</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="6.4">
<prompt>更新sprint-status.yaml以反映批准的Epic变更</prompt>
<action>如果添加了Epic：添加状态为'backlog'的新Epic条目</action>
<action>如果删除了Epic：删除相应条目</action>
<action>如果重新编号了Epic：更新Epic ID和故事引用</action>
<action>如果添加/删除了故事：更新受影响Epic中的故事条目</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<check-item id="6.5">
<prompt>确认后续步骤和移交计划</prompt>
<action>与用户审查移交职责</action>
<action>确保所有利益相关者理解其角色</action>
<action>确认时间线和成功标准</action>
<status>[ ] 完成 / [ ] 不适用 / [ ] 需要操作</status>
</check-item>

<halt-condition>
<action if="any critical section cannot be completed">停止："没有完整的影响分析无法继续提案"</action>
<action if="user approval not obtained">停止："必须在实施变更之前获得明确批准"</action>
<action if="handoff responsibilities unclear">停止："必须明确定义谁将执行建议的变更"</action>
</halt-condition>

</section>

</checklist>

<execution-notes>
<note>此检查清单用于影响项目方向的重大变更</note>
<note>与用户互动 - 他们做出最终决策</note>
<note>在分析问题时实事求是，不要责备</note>
<note>专业地处理变更，作为改进项目的机会</note>
<note>在整个过程中保持对话上下文 - 这是协作工作</note>
</execution-notes>