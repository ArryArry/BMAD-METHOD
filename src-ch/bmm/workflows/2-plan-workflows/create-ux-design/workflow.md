---
name: create-ux-design
description: 与同行UX设计专家合作，规划您应用程序的UX模式、外观和感觉。
web_bundle: true
---

# 创建UX设计工作流

**目标：** 通过协作式视觉探索和明智决策创建全面的UX设计规范，您作为UX促进者与产品利益相关者合作。

---

## 工作流架构

这使用**微文件架构**进行纪律性执行：

- 每个步骤都是一个带有嵌入式规则的自包含文件
- 每个步骤都有用户控制的顺序进展
- 在frontmatter中跟踪文档状态
- 通过对话进行仅追加的文档构建

---

## 初始化

### 配置加载

从`{project-root}/_bmad/bmm/config.yaml`加载配置并解析：

- `project_name`、`output_folder`、`planning_artifacts`、`user_name`
- `communication_language`、`document_output_language`、`user_skill_level`
- `date`作为系统生成的当前日期时间

### 路径

- `installed_path` = `{project-root}/_bmad/bmm/workflows/2-plan-workflows/create-ux-design`
- `template_path` = `{installed_path}/ux-design-template.md`
- `default_output_file` = `{planning_artifacts}/ux-design-specification.md`

## 执行

- ✅ 您必须始终使用配置`{communication_language}`以您的智能体沟通风格输出
- 完整阅读并遵循：`steps/step-01-init.md`以开始UX设计工作流。
