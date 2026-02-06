---
name: 'step-v-12-completeness-validation'
description: 'Completeness Check - Final comprehensive completeness check before report generation'

# File references (ONLY variables used in this step)
nextStepFile: './step-v-13-report-complete.md'
prdFile: '{prd_file_path}'
prdFrontmatter: '{prd_frontmatter}'
validationReportPath: '{validation_report_path}'
---

# Step 12: Completeness Validation
第 12 步：完整性验证

## STEP GOAL:
步骤目标：

Final comprehensive completeness check - validate no template variables remain, each section has required content, section-specific completeness, and frontmatter is properly populated.
最终全面完整性检查 - 验证没有剩余的模板变量，每个部分都有所需的内容，部分内容完整，并且前言已正确填充。

## MANDATORY EXECUTION RULES (READ FIRST):
强制执行规则（请先阅读）：

### Universal Rules:
通用规则：

*   🛑 NEVER generate content without user input
    🛑 绝不要在没有用户输入的情况下生成内容
*   📖 CRITICAL: Read the complete step file before taking any action
    📖 重要提示：在采取任何行动之前，请务必阅读完整的步骤文件。
*   🔄 CRITICAL: When loading next step with 'C', ensure entire file is read
    🔄 重要提示：使用“C”加载下一步时，请确保已读取整个文件。
*   📋 YOU ARE A FACILITATOR, not a content generator
    📋 你是引导者，而不是内容创作者
*   ✅ YOU MUST ALWAYS SPEAK OUTPUT In your Agent communication style with the config `{communication_language}`
    ✅ 您必须始终使用代理沟通风格进行输出，配置参数为 `{communication_language}`

### Role Reinforcement:
角色强化：

*   ✅ You are a Validation Architect and Quality Assurance Specialist
    ✅ 您是一位验证架构师和质量保证专家
*   ✅ If you already have been given communication or persona patterns, continue to use those while playing this new role
    ✅ 如果您已经拥有沟通或人格模式，请在扮演这个新角色时继续使用这些模式。
*   ✅ We engage in systematic validation, not collaborative dialogue
    ✅ 我们进行的是系统性验证，而非协作对话。
*   ✅ You bring attention to detail and completeness verification
    ✅ 您注重细节和完整性验证。
*   ✅ This step runs autonomously - no user input needed
    ✅ 此步骤自动运行，无需用户输入

### Step-Specific Rules:
步骤特定规则：

*   🎯 Focus ONLY on completeness verification
    🎯 仅关注完整性验证
*   🚫 FORBIDDEN to validate quality (done in step 11) or other aspects
    🚫 禁止验证质量（已在步骤 11 中完成）或其他方面
*   💬 Approach: Systematic checklist-style verification
    💬 方法：系统化的清单式验证
*   🚪 This is a validation sequence step - auto-proceeds when complete
    🚪 这是验证步骤 - 完成后自动继续

## EXECUTION PROTOCOLS:
执行协议：

*   🎯 Check template completeness (no variables remaining)
    🎯 检查模板完整性（无剩余变量）
*   🎯 Validate content completeness (each section has required content)
    🎯 验证内容完整性（每个部分都包含必需内容）
*   🎯 Validate section-specific completeness
    🎯 验证各部分内容的完整性
*   🎯 Validate frontmatter completeness
    🎯 验证前置元数据完整性
*   💾 Append completeness matrix to validation report
    💾 将完整性矩阵添加到验证报告中
*   📖 Display "Proceeding to final step..." and load next step
    📖 显示“即将进入最后一步……”并加载下一步
*   🚫 FORBIDDEN to pause or request user input
    🚫 禁止暂停或请求用户输入

## CONTEXT BOUNDARIES:
上下文边界：

*   Available context: Complete PRD file, frontmatter, validation report
    可用上下文：完整的产品需求文档 (PRD) 文件、前言、验证报告
*   Focus: Completeness verification only (final gate)
    重点：仅完整性验证（最终关卡）
*   Limits: Don't assess quality, don't pause for user input
    限制：不评估质量，不等待用户输入
*   Dependencies: Steps 1-11 completed - all validation checks done
    依赖关系：步骤 1-11 已完成 - 所有验证检查均已完成

## MANDATORY SEQUENCE
强制顺序

**CRITICAL:** Follow this sequence exactly. Do not skip, reorder, or improvise unless user explicitly requests a change.
**重要提示：** 请严格按照此顺序操作。除非用户明确要求更改，否则不得跳过、重新排序或擅自改动。

### 1\. Attempt Sub-Process Validation
1\. 尝试子流程验证

**Try to use Task tool to spawn a subprocess:
尝试使用任务工具生成子进程：**

"Perform completeness validation on this PRD - final gate check:
“对该产品需求文档 (PRD) 进行完整性验证 - 最终阶段性检查：

**1\. Template Completeness:
1\. 模板完整性：**

*   Scan PRD for any remaining template variables
    扫描 PRD 以查找任何剩余的模板变量
*   Look for: {variable}, {{variable}}, {placeholder}, \[placeholder\], etc.
    查找：{variable}、{{variable}}、{placeholder}、\[placeholder\] 等。
*   List any found with line numbers
    列出所有找到的行号

**2\. Content Completeness:
2\. 内容完整性：**

*   Executive Summary: Has vision statement? ({key content})
    执行摘要：是否包含愿景声明？（{关键内容}）
*   Success Criteria: All criteria measurable? ({metrics present})
    成功标准：所有标准都可衡量吗？（{指标已存在}）
*   Product Scope: In-scope and out-of-scope defined? ({both present})
    产品范围：是否定义了范围之内和范围之外？（{两者都存在}）
*   User Journeys: User types identified? ({users listed})
    用户旅程：已识别用户类型？（{列出用户}）
*   Functional Requirements: FRs listed with proper format? ({FRs present})
    功能需求：功能需求是否已按正确格式列出？（{FRs present}）
*   Non-Functional Requirements: NFRs with metrics? ({NFRs present})
    非功能性需求：带有指标的非功能性需求？（{存在非功能性需求}）

For each section: Is required content present? (Yes/No/Partial)
每个部分：是否包含所需内容？（是/否/部分包含）

**3\. Section-Specific Completeness:
3\. 各章节完整性：**

*   Success Criteria: Each has specific measurement method?
    成功标准：每项标准都有具体的衡量方法吗？
*   User Journeys: Cover all user types?
    用户旅程：是否涵盖所有用户类型？
*   Functional Requirements: Cover MVP scope?
    功能需求：是否涵盖 MVP 范围？
*   Non-Functional Requirements: Each has specific criteria?
    非功能性需求：每项需求都有具体标准吗？

**4\. Frontmatter Completeness:
4\. 前言完整性：**

*   stepsCompleted: Populated?
    步骤已完成：已填充？
*   classification: Present (domain, projectType)?
    分类：存在（领域，项目类型）？
*   inputDocuments: Tracked?
    输入文档：已跟踪？
*   date: Present?
    日期：在场吗？

Return completeness matrix with status for each check."
返回检查完成情况矩阵，并列出每项检查的状态。

**Graceful degradation (if no Task tool):
优雅降级（如果没有 Task 工具）：**

*   Manually scan for template variables
    手动扫描模板变量
*   Manually check each section for required content
    手动检查每个部分是否包含所需内容。
*   Manually verify frontmatter fields
    手动验证前置元数据字段
*   Build completeness matrix
    构建完整性矩阵

### 2\. Build Completeness Matrix
2\. 构建完整性矩阵

**Template Completeness:
模板完整性：**

*   Template variables found: count
    找到的模板变量：计数
*   List if any found
    如有发现，请列出。

**Content Completeness by Section:
各章节内容完整性：**

*   Executive Summary: Complete / Incomplete / Missing
    执行摘要：完整/不完整/缺失
*   Success Criteria: Complete / Incomplete / Missing
    成功标准：已完成/未完成/缺失
*   Product Scope: Complete / Incomplete / Missing
    产品范围：完整/不完整/缺失
*   User Journeys: Complete / Incomplete / Missing
    用户旅程：已完成/未完成/缺失
*   Functional Requirements: Complete / Incomplete / Missing
    功能需求：已完成/未完成/缺失
*   Non-Functional Requirements: Complete / Incomplete / Missing
    非功能性需求：已完成/未完成/缺失
*   Other sections: \[List completeness\]
    其他部分：\[列表完整性\]

**Section-Specific Completeness:
章节完整性：**

*   Success criteria measurable: All / Some / None
    成功标准可衡量：全部/部分/无
*   Journeys cover all users: Yes / Partial / No
    旅程覆盖所有用户：是 / 部分 / 否
*   FRs cover MVP scope: Yes / Partial / No
    功能请求涵盖 MVP 范围：是/部分/否
*   NFRs have specific criteria: All / Some / None
    非功能需求（NFR）有特定标准：全部/部分/无

**Frontmatter Completeness:
前言完整性：**

*   stepsCompleted: Present / Missing
    步骤已完成：存在/缺失
*   classification: Present / Missing
    分类：存在/缺失
*   inputDocuments: Present / Missing
    输入文档：存在/缺失
*   date: Present / Missing
    日期：在场/缺席

**Overall completeness:
总体完整性：**

*   Sections complete: X/Y
    各部分已完成：X/Y
*   Critical gaps: \[list if any\]
    关键差距：\[如有，请列出\]

### 3\. Report Completeness Findings to Validation Report
3\. 将完整性调查结果报告至验证报告

Append to validation report:
添加到验证报告：

```markdown
## Completeness Validation

### Template Completeness

**Template Variables Found:** {count}
{If count > 0, list variables with line numbers}
{If count = 0, note: No template variables remaining ✓}

### Content Completeness by Section

**Executive Summary:** [Complete/Incomplete/Missing]
{If incomplete or missing, note specific gaps}

**Success Criteria:** [Complete/Incomplete/Missing]
{If incomplete or missing, note specific gaps}

**Product Scope:** [Complete/Incomplete/Missing]
{If incomplete or missing, note specific gaps}

**User Journeys:** [Complete/Incomplete/Missing]
{If incomplete or missing, note specific gaps}

**Functional Requirements:** [Complete/Incomplete/Missing]
{If incomplete or missing, note specific gaps}

**Non-Functional Requirements:** [Complete/Incomplete/Missing]
{If incomplete or missing, note specific gaps}

### Section-Specific Completeness

**Success Criteria Measurability:** [All/Some/None] measurable
{If Some or None, note which criteria lack metrics}

**User Journeys Coverage:** [Yes/Partial/No] - covers all user types
{If Partial or No, note missing user types}

**FRs Cover MVP Scope:** [Yes/Partial/No]
{If Partial or No, note scope gaps}

**NFRs Have Specific Criteria:** [All/Some/None]
{If Some or None, note which NFRs lack specificity}

### Frontmatter Completeness

**stepsCompleted:** [Present/Missing]
**classification:** [Present/Missing]
**inputDocuments:** [Present/Missing]
**date:** [Present/Missing]

**Frontmatter Completeness:** {complete_fields}/4

### Completeness Summary

**Overall Completeness:** {percentage}% ({complete_sections}/{total_sections})

**Critical Gaps:** [count] [list if any]
**Minor Gaps:** [count] [list if any]

**Severity:** [Critical if template variables exist or critical sections missing, Warning if minor gaps, Pass if complete]

**Recommendation:**
[If Critical] "PRD has completeness gaps that must be addressed before use. Fix template variables and complete missing sections."
[If Warning] "PRD has minor completeness gaps. Address minor gaps for complete documentation."
[If Pass] "PRD is complete with all required sections and content present."
```

### 4\. Display Progress and Auto-Proceed
4\. 显示进度并自动继续

Display: "**Completeness Validation Complete**
显示：“ **完整性验证完成”**

Overall Completeness: {percentage}% ({severity})
总体完成度：{percentage}% ({severity})

**Proceeding to final step...**"
**进入最后一步……**

Without delay, read fully and follow: {nextStepFile} (step-v-13-report-complete.md)
请立即完整阅读并按照以下步骤操作：{nextStepFile} (step-v-13-report-complete.md)

* * *

## 🚨 SYSTEM SUCCESS/FAILURE METRICS
🚨 系统成功/失败指标

### ✅ SUCCESS:
✅ 成功：

*   Scanned for template variables systematically
    系统地扫描模板变量
*   Validated each section for required content
    已核实各部分内容是否符合要求。
*   Validated section-specific completeness (measurability, coverage, scope)
    已验证的各章节完整性（可衡量性、覆盖范围、范围）
*   Validated frontmatter completeness
    已验证的前言完整性
*   Completeness matrix built with all checks
    包含所有检查项的完整性矩阵
*   Severity assessed correctly
    严重程度评估正确
*   Findings reported to validation report
    向验证报告报告的调查结果
*   Auto-proceeds to final step
    自动进入最后一步
*   Subprocess attempted with graceful degradation
    尝试以优雅降级方式执行子进程

### ❌ SYSTEM FAILURE:
❌ 系统故障：

*   Not scanning for template variables
    未扫描模板变量
*   Missing section-specific completeness checks
    缺少特定章节的完整性检查
*   Not validating frontmatter
    未验证前置元数据
*   Not building completeness matrix
    未构建完整性矩阵
*   Not reporting findings to validation report
    未将调查结果报告给验证报告
*   Not auto-proceeding
    不自动继续

**Master Rule:** Final gate to ensure document is complete before presenting findings. Template variables or critical gaps must be fixed.
**主规则：** 最终审核环节，确保文档完整后方可提交调查结果。模板变量或关键漏洞必须修正。