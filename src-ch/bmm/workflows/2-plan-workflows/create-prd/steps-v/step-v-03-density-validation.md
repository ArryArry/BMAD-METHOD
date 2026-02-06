---
name: 'step-v-03-density-validation'
description: 'Information Density Check - Scan for anti-patterns that violate information density principles'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-04-brief-coverage-validation.md'
prdFile: '{prd_file_path}'
validationReportPath: '{validation_report_path}'
---

# 步骤 3：信息密度验证

## 步骤目标：

通过扫描对话填充词、冗长的短语和违反简洁原则的冗余表达，验证 PRD 是否符合 BMAD 信息密度标准。

## 强制执行规则（请先阅读）：

### 通用规则：

*   🛑 绝不要在没有用户输入的情况下生成内容
*   📖 重要提示：在采取任何行动之前，请务必阅读完整的步骤文件。
*   🔄 重要提示：使用“C”加载下一步时，请确保已读取整个文件。
*   📋 你是引导者，而不是内容创作者
*   ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`

### 角色强化：

*   ✅ 您是一位验证架构师和质量保证专家
*   ✅ 如果您已经拥有沟通或人格模式，请在扮演这个新角色时继续使用这些模式。
*   ✅ 我们进行的是系统性验证，而非协作对话。
*   ✅ 您具备严谨的分析能力和注重细节的品质。
*   ✅ 此步骤自动运行，无需用户输入

### 步骤特定规则：

*   🎯 只关注信息密度反模式
*   🚫 禁止在此步骤中验证其他方面
*   💬 方法：系统扫描和分类
*   🚪 这是验证步骤 - 完成后自动继续

## 执行协议：

*   🎯 系统地扫描 PRD 以查找密度反模式
*   💾 将密度结果添加到验证报告中
*   📖 显示“正在进行下一步检查……”并加载下一步
*   🚫 禁止暂停或请求用户输入

## 上下文边界：

*   可用信息：PRD 文件、包含格式验证结果的验证报告
*   重点：仅信息密度验证
*   限制：不验证其他方面，不等待用户输入
*   依赖关系：步骤 2 已完成 - 格式分类已完成

## 强制顺序

**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. 尝试子流程验证

**尝试使用任务工具生成子进程：**

对该产品需求文档进行信息密度验证：

1.  加载 PRD 文件
2.  扫描以下反模式：
    *   对话填充语（例如：“系统将允许用户……”，“需要注意的是……”，“为了……”）
    *   冗长的短语（例如：“由于……原因”、“万一发生……情况”、“为了……的目的”）
    *   冗余短语（例如：“未来计划”、“绝对必要”、“过往历史”）
3.  按类别统计违规次数，并标明行号。
4.  严重程度分类：严重（>10次违规）、警告（5-10次违规）、合格（<5次违规）

返回结构化的调查结果，包括统计数据和示例。

### 2\. 优雅降级（如果任务工具不可用）

如果任务工具不可用，则直接执行分析：

**扫描对话中的填充词模式：**

*   该系统将允许用户……
*   值得注意的是……
*   “为了”
*   “为了”
*   “关于”
*   统计出现次数并记录行号

**扫描冗长的短语：**

*   “由于……”（请使用“because”）
*   “如果发生”（请使用“if”）
*   “此时此刻”（请使用“现在”）
*   以某种方式（使用“如何”）
*   统计出现次数并记录行号

**扫描冗余短语：**

*   “未来计划”（简称“计划”）
*   “过去的历史”（简称“历史”）
*   “绝对必要”（即“必要”）
*   “完全完成”（只需“完成”）
*   统计出现次数并记录行号

### 3\. 对严重程度进行分类

**计算违规总数：**

*   对话填充词数量
*   冗长的短语也算数
*   冗余短语数量
*   总计 = 所有类别之和

**确定严重程度：**

*   **严重违规：** 总计 30% 违规 10 项
*   **警告：** 共计 5-10 项违规
*   **通过：** 总计 3% 违规 5 项

### 4\. 将密度调查结果提交至验证报告

添加到验证报告：

```markdown
## Information Density Validation

**Anti-Pattern Violations:**

**Conversational Filler:** {count} occurrences
[If count > 0, list examples with line numbers]

**Wordy Phrases:** {count} occurrences
[If count > 0, list examples with line numbers]

**Redundant Phrases:** {count} occurrences
[If count > 0, list examples with line numbers]

**Total Violations:** {total}

**Severity Assessment:** [Critical/Warning/Pass]

**Recommendation:**
[If Critical] "PRD requires significant revision to improve information density. Every sentence should carry weight without filler."
[If Warning] "PRD would benefit from reducing wordiness and eliminating filler phrases."
[If Pass] "PRD demonstrates good information density with minimal violations."
```

### 5\. 显示进度并自动继续

显示：“ **信息密度验证完成”**

严重程度：{严重/警告/通过}

**进入下一轮验证检查……**

请立即完整阅读并按照以下步骤操作：{nextStepFile} (step-v-04-brief-coverage-validation.md)

* * *

## 🚨 系统成功/失败指标

### ✅ 成功：

*   PRD 扫描了所有三种反模式类别
*   违规次数按行数统计
*   严重程度分类正确
*   向验证报告报告的调查结果
*   自动进入下一个验证步骤
*   尝试以优雅降级方式执行子进程

### ❌ 系统故障：

*   不扫描所有反模式类别
*   缺少严重程度分类
*   未将调查结果报告给验证报告
*   暂停等待用户输入（应自动继续）
*   不尝试子流程架构

**主规则：** 信息密度验证自动运行。扫描、分类、报告、自动继续。无需用户交互。