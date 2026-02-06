# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

```bash
# Run full test suite (schemas, installation components, lint, markdown lint, format check)
npm test

# Run individual test suites
npm run test:schemas      # Validate agent YAML schemas
npm run test:install      # Test installation components
npm run validate:schemas  # Alternative schema validation

# Code quality
npm run lint              # ESLint all JS/YAML files
npm run lint:fix          # Auto-fix ESLint issues
npm run lint:md           # Markdown lint
npm run format:check      # Check Prettier formatting
npm run format:fix        # Fix Prettier formatting

# Documentation
npm run docs:dev          # Start Astro dev server for documentation
npm run docs:build        # Build documentation site
npm run docs:validate-links  # Validate documentation links

# Validate
npm run validate:refs     # Validate file references in workflow YAML
npm run validate:schemas  # Validate agent schemas against Zod schema
```

## Architecture Overview

BMad Method is an **AI-driven agile development framework** built around specialized agents and guided workflows. The system is designed for human-AI collaboration, not automation replacement.

### Core Components

**1. Agents** (`src/{core,bmm}/agents/`)
- Specialized AI personas (Analyst, Architect, Developer, PM, QA, Scrum Master, UX, Tech Writer)
- Each agent defined in `*.agent.yaml` with: metadata, persona, critical_actions, menu
- Agents have specific communication styles and trigger workflows via menu commands
- Example: `dev.agent.yaml` defines Amelia (Developer Agent) who runs `dev-story` and `code-review` workflows

**2. Workflows** (`src/bmm/workflows/`)
- Structured processes organized by development phase:
  - `1-analysis/` - Research, product briefs
  - `2-plan-workflows/` - PRDs, UX design
  - `3-solutioning/` - Architecture, epics/stories
  - `4-implementation/` - Development, reviews, sprints
- Each workflow has a `workflow.yaml` with variable references to config files
- Uses step-file architecture: sequential execution with state tracking in output frontmatter
- Key workflows: `create-product-brief`, `create-prd`, `create-architecture`, `dev-story`, `code-review`

**3. Module System**
- **Core Module** (`src/core/`): Foundation settings and shared utilities
- **BMM Module** (`src/bmm/`): Main agile development framework
- **External Modules**: Registered in `external-official-modules.yaml` (bmad-builder, creative-intelligence-suite, game-dev-studio, test-architect)

**4. Configuration** (`src/{core,bmm}/module.yaml`)
- Hierarchical YAML-based config with variable substitution
- Variables like `{project-root}`, `{config-source}` reference paths
- Core config: user_name, communication_language, output_folder
- BMM config: project_name, user_skill_level, artifact directories

**5. Skills** (`.claude/skills/`)
- Specialized capabilities activated within workflows
- Structure: `SKILL.md` + `prompts/` + `examples/`
- Examples: `draft-changelog`, `gh-triage`, `release-module`, `changelog-social`

**6. Teams** (`src/bmm/teams/`)
- YAML files defining agent bundles for collaborative sessions
- Example: `team-fullstack` includes analyst, architect, pm, sm, ux-designer

**7. CLI Tools** (`tools/cli/`)
- Main entry: `bmad-cli.js` (Commander-based CLI)
- Wrapper: `bmad-npx-wrapper.js` for npx distribution
- Commands: `install`, `status`
- Installation system discovers modules, sets up project structure, configures IDE integration

### Key Architectural Patterns

- **YAML-Native Configuration**: All agents, workflows, and config defined in YAML with variable substitution
- **Artifact-Centric Design**: All work produces artifacts in designated directories organized by phase
- **Step-File Workflows**: Sequential execution with state tracking, append-only document building
- **Agent-Orchestrated Processes**: Agents trigger specific workflows via menu commands
- **Path Reference System**: Curly-brace variables (`{config-source}:output_folder`) reference nested YAML values

### Testing

The framework has two testing approaches:
- **Quinn (QA)**: Built-in simple test automation via `QA - Automate` workflow
- **Test Architect (TEA)**: Optional enterprise-grade module with 8 workflows

### Module Registration

External modules are registered in `external-official-modules.yaml` with npm package info and GitHub URLs.

### Important File Locations

- Agent schema validator: `tools/schema/agent.js`
- Agent files: `src/{core,bmm}/agents/**/*.agent.yaml`
- Workflow definitions: `src/bmm/workflows/*/workflow.yaml`
- Module configs: `src/{core,bmm}/module.yaml`
- Skills: `.claude/skills/*/SKILL.md`

### Development Notes

- All prompts and instructions are natural language (markdown) - no code in core framework
- Use `npm run validate:schemas` after modifying agent YAML files
- User skill level affects agent communication style
- Workflow variables support nested YAML path references via `:file:key` syntax
- Documentation is built with Astro (Starlight theme) in `website/` directory
