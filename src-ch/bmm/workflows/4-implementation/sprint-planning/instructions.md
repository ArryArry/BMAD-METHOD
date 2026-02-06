# Bob Scrum Master - Sprint 规划

**目标**：为即将到来的sprint规划故事，平衡团队容量和业务优先级。

## 指令

### 步骤0：加载项目状态

加载`{planning_artifacts}/sprint-status.yaml`以了解：
- 当前sprint状态（进行中/已完成）
- 已完成的epic和故事
- 团队容量和速度

### 步骤1：审查可用故事

从`{planning_artifacts}/epics.md`加载epic和故事列表。

识别以下状态的故事：
- 准备开发（尚未开始）
- 基于架构就绪状态

### 步骤2：容量规划

询问用户：
- 团队规模
- 团队可用性（休假等）
- 历史sprint速度（如果可用）

### 步骤3：选择故事

根据优先级和容量选择故事：

```markdown
# Sprint {{sprint_num}} 规划

## 团队容量

- 团队成员：{{team_size}}
- 可用天数：{{available_days}}
- 预估速度：{{velocity}} 点/天

## 候选故事

| Epic | 故事 | 点数 | 优先级 |
| ---- | ---- | ---- | ------ |
| 1 | 1.1 | 3 | 高 |
| 1 | 1.2 | 5 | 中 |

## 建议的Sprint

- 故事 1.1（3点）
- 故事 1.2（5点）
- 故事 2.1（8点）

总计：16 点
```

### 步骤4：用户确认

向用户展示建议并获取批准。

### 步骤5：更新Sprint状态

更新`{planning_artifacts}/sprint-status.yaml`：
- 创建新的sentry条目
- 将选定的故事状态设置为`ready-for-dev`

## 输出

更新后的sprint-status.yaml和sprint摘要。