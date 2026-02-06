# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 提供在此代码库中工作的指导。

## 项目结构说明

本仓库包含**三个独立项目**，工作时需明确区分：

| 项目 | 路径 | 用途 | 技术栈 |
|------|------|------|--------|
| **前端 UI** | `prototypes/bmad-platform-ui/` | BMad Platform 前端原型 | React, TypeScript, Vite, Tailwind |
| **核心框架** | `src/` | BMad Method 框架源码（稳定版） | YAML, Node.js |
| **中文变体** | `src-ch/` | 框架中文/修改版本 | YAML, Node.js |

### 工作规则
- 前端项目独立运行，命令需在 `prototypes/bmad-platform-ui/` 目录下执行
- `src-ch/` 是 `src/` 的衍生版本，修改需同步
- 详见 [.project-rules.md](.project-rules.md)

### VSCode 工作区
推荐使用多根工作区：[BMAD-METHOD.code-workspace](BMAD-METHOD.code-workspace)

## 常用开发命令

```bash
# 运行完整测试套件（schema 验证、安装组件、lint、markdown lint、格式检查）
npm test

# 运行单个测试套件
npm run test:schemas      # 验证 Agent YAML schema
npm run test:install      # 测试安装组件
npm run validate:schemas  # 备用 schema 验证

# 代码质量
npm run lint              # ESLint 检查所有 JS/YAML 文件
npm run lint:fix          # 自动修复 ESLint 问题
npm run lint:md           # Markdown lint 检查
npm run format:check      # 检查 Prettier 格式
npm run format:fix        # 修复 Prettier 格式问题

# 文档
npm run docs:dev          # 启动 Astro 文档开发服务器
npm run docs:build        # 构建文档站点
npm run docs:validate-links  # 验证文档链接

# 验证
npm run validate:refs     # 验证工作流 YAML 中的文件引用
npm run validate:schemas  # 验证 Agent schema（Zod）
```

## 架构概览

BMad Method 是一个**AI 驱动的敏捷开发框架**，围绕专业化 Agents 和引导式工作流构建。系统设计用于人机协作，而非自动化替代。

### 核心组件

**1. Agents**（智能体）(`src/{core,bmm}/agents/`)
- 专业化 AI 角色设定（分析师、架构师、开发者、PM、QA、敏捷教练、UX、技术文档撰写者）
- 每个 Agent 在 `*.agent.yaml` 中定义，包含：metadata、persona、critical_actions、menu
- Agents 有特定的沟通风格，通过菜单命令触发工作流
- 示例：`dev.agent.yaml` 定义了 Amelia（开发者 Agent），运行 `dev-story` 和 `code-review` 工作流

**2. Workflows**（工作流）(`src/bmm/workflows/`)
- 按开发阶段组织的结构化流程：
  - `1-analysis/` - 调研、产品简报
  - `2-plan-workflows/` - PRD、UX 设计
  - `3-solutioning/` - 架构、Epic/Story
  - `4-implementation/` - 开发、评审、Sprint
- 每个工作流有一个 `workflow.yaml`，包含对配置文件的变量引用
- 采用步骤文件架构：顺序执行，在输出 frontmatter 中跟踪状态
- 核心工作流：`create-product-brief`、`create-prd`、`create-architecture`、`dev-story`、`code-review`

**3. Module System**（模块系统）
- **Core Module** (`src/core/`)：基础设置和共享工具
- **BMM Module** (`src/bmm/`)：主敏捷开发框架
- **External Modules**：在 `external-official-modules.yaml` 中注册（bmad-builder、creative-intelligence-suite、game-dev-studio、test-architect）

**4. Configuration**（配置）(`src/{core,bmm}/module.yaml`)
- 基于 YAML 的分层配置，支持变量替换
- 如 `{project-root}`、`{config-source}` 等变量引用路径
- Core 配置：user_name、communication_language、output_folder
- BMM 配置：project_name、user_skill_level、artifacts 目录

**5. Skills**（技能）(`.claude/skills/`)
- 在工作流中激活的专业能力
- 结构：`SKILL.md` + `prompts/` + `examples/`
- 示例：`draft-changelog`、`gh-triage`、`release-module`、`changelog-social`

**6. Teams**（团队）(`src/bmm/teams/`)
- 定义 Agent 组合的 YAML 文件，用于协作会话
- 示例：`team-fullstack` 包含 analyst、architect、pm、sm、ux-designer

**7. CLI Tools**（命令行工具）(`tools/cli/`)
- 主入口：`bmad-cli.js`（基于 Commander）
- 包装器：`bmad-npx-wrapper.js`，用于 npx 分发
- 命令：`install`、`status`
- 安装系统发现模块、设置项目结构、配置 IDE 集成

### 核心架构模式

- **YAML 原生配置**：所有 Agents、工作流和配置用 YAML 定义，支持变量替换
- **以工件为中心的设计**：所有工作在指定目录产生产物，按阶段组织
- **步骤文件工作流**：顺序执行，状态跟踪，仅追加的文档构建
- **Agent 编排流程**：Agents 通过菜单命令触发特定工作流
- **路径引用系统**：花括号变量（如 `{config-source}:output_folder`）引用嵌套 YAML 值

### 测试

框架有两种测试方法：
- **Quinn (QA)**：内置的简单测试自动化，通过 `QA - Automate` 工作流
- **Test Architect (TEA)**：可选的企业级模块，包含 8 个工作流

### 模块注册

外部模块在 `external-official-modules.yaml` 中注册，包含 npm 包信息和 GitHub URL。

### 重要文件位置

- Agent schema 验证器：`tools/schema/agent.js`
- Agent 文件：`src/{core,bmm}/agents/**/*.agent.yaml`
- 工作流定义：`src/bmm/workflows/*/workflow.yaml`
- 模块配置：`src/{core,bmm}/module.yaml`
- 技能：`.claude/skills/*/SKILL.md`

### 开发注意事项

- 所有提示和指令都是自然语言（markdown）- 核心框架中不包含代码
- 修改 Agent YAML 文件后运行 `npm run validate:schemas`
- 用户技能水平影响 Agent 的沟通风格
- 工作流变量通过 `:file:key` 语法支持嵌套 YAML 路径引用
- 文档使用 Astro（Starlight 主题）在 `website/` 目录中构建

### 前端项目命令

```bash
# 在 prototypes/bmad-platform-ui/ 目录下执行
cd prototypes/bmad-platform-ui
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run lint         # ESLint 检查
```
