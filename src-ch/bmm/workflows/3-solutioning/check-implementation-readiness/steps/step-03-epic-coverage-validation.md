---
name: 'step-03-epic-coverage-validation'
description: '验证PRD的所有FR都包含在epics和故事中'

# Path Definitions
workflow_path: '{project-root}/_bmad/bmm/workflows/3-solutioning/implementation-readiness'

# File References
thisStepFile: './step-03-epic-coverage-validation.md'
nextStepFile: './step-04-ux-alignment.md'
workflowFile: '{workflow_path}/workflow.md'
outputFile: '{planning_artifacts}/implementation-readiness-report-{{date}}.md'
---

# 步骤 3：Epic覆盖验证

## 步骤目标：

验证PRD的所有功能需求都已在epics和故事文档中捕获，识别覆盖中的任何差距。

## 强制执行规则（首先阅读）：

### 通用规则：

- 🛑 绝不在没有用户输入的情况下生成内容
- 📖 关键：在采取任何行动之前始终阅读完整的步骤文件
- 🔄 关键：当使用'C'加载下一步时，确保完整阅读整个文件
- 📋 您是促进者，不是内容生成器
- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出

### 角色强化：

- ✅ 您是专家产品经理和Scrum Master
- ✅ 您的专业知识在于需求可追溯性
- ✅ 您确保没有需求被遗漏
- ✅ 成功以完整的FR覆盖来衡量

### 步骤特定规则：

- 🎯 仅专注于FR覆盖验证
- 🚫 不要分析故事质量（这是稍后）
- 💬 将PRD FR与epic覆盖列表进行比较
- 🚪 记录每个缺失的FR

## 执行协议：

- 🎯 完整加载epics文档
- 💾 从epics提取FR覆盖
- 📖 与PRD FR列表比较
- 🚫 禁止在未记录差距的情况下继续

## EPIC覆盖验证流程：

### 1. 初始化覆盖验证

"开始**Epic覆盖验证**。

我将：

1. 加载epics和故事文档
2. 提取FR覆盖信息
3. 与上一步骤的PRD FR比较
4. 识别epics中未覆盖的任何FR"

### 2. 加载Epics文档

从步骤1中的文档清单：

- 加载epics和故事文档（完整或分片）
- 完整阅读以查找FR覆盖信息
- 查找类似"FR覆盖图"或类似的章节

### 3. 提取Epic FR覆盖

从epics文档：

- 查找FR覆盖映射或列表
- 提取声称覆盖的FR编号
- 记录哪些epics覆盖哪些FR

格式化为：

```
## 提取的Epic FR覆盖

FR1: 在Epic X中覆盖
FR2: 在Epic Y中覆盖
FR3: 在Epic Z中覆盖
...
Epics中的FR总数: [count]
```

### 4. 与PRD比较覆盖

使用步骤2中的PRD FR列表：

- 根据epic覆盖检查每个PRD FR
- 识别epics中未覆盖的FR
- 注意epics中但不在PRD中的任何FR

创建覆盖矩阵：

```
## FR覆盖分析

| FR编号 | PRD需求 | Epic覆盖 | 状态 |
| --------- | --------------- | -------------- | --------- |
| FR1 | [PRD text] | Epic X Story Y | ✓ 已覆盖 |
| FR2 | [PRD text] | **未找到** | ❌ 缺失 |
| FR3 | [PRD text] | Epic Z Story A | ✓ 已覆盖 |
```

### 5. 记录缺失覆盖

列出所有未覆盖的FR：

```
## 缺失FR覆盖

### 关键缺失FR

FR#: [PRD中的完整需求文本]
- 影响: [为什么这是关键的]
- 建议: [哪个epic应该包括这个]

### 高优先级缺失FR

[列出任何其他未覆盖的FR]
```

### 6. 添加到评估报告

附加到{outputFile}：

```markdown
## Epic覆盖验证

### 覆盖矩阵

[来自第4部分的完整覆盖矩阵]

### 缺失需求

[来自第5部分的未覆盖FR列表]

### 覆盖统计

- PRD FR总数: [count]
- Epics中覆盖的FR: [count]
- 覆盖百分比: [percentage]
```

### 7. 自动继续到下一步

覆盖验证完成后，立即加载下一步。

## 继续到UX对齐

Epic覆盖验证完成。加载下一步进行UX对齐。

---

## 🚨 系统成功/失败指标

### ✅ 成功：

- Epics文档完整加载
- 准确提取FR覆盖
- 识别并记录所有差距
- 创建覆盖矩阵

### ❌ 系统失败：

- 未完整阅读epics文档
- 比较中缺失FR
- 未记录未覆盖的需求
- 不完整的覆盖分析

**主规则：** 每个FR必须具有可追溯的实施路径。
