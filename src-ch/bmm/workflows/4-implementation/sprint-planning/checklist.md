# Sprint 规划验证检查清单

## 核心验证

### 完整覆盖检查

- [ ] epic*.md文件中找到的每个Epic都出现在sprint-status.yaml中
- [ ] epic*.md文件中找到的每个故事都出现在sprint-status.yaml中
- [ ] 每个Epic都有对应的回顾条目
- [ ] sprint-status.yaml中没有不存在于epic文件中的项目

### 解析验证

将epic文件与生成的sprint-status.yaml进行比较：

```
Epic文件包含：                    Sprint状态包含：
✓ Epic 1                            ✓ epic-1: [status]
  ✓ 故事 1.1: 用户认证              ✓ 1-1-user-auth: [status]
  ✓ 故事 1.2: 账户管理           ✓ 1-2-account-mgmt: [status]
  ✓ 故事 1.3: 植物命名           ✓ 1-3-plant-naming: [status]
                                      ✓ epic-1-retrospective: [status]
✓ Epic 2                            ✓ epic-2: [status]
  ✓ 故事 2.1: 个性模型      ✓ 2-1-personality-model: [status]
  ✓ 故事 2.2: 聊天界面         ✓ 2-2-chat-interface: [status]
                                      ✓ epic-2-retrospective: [status]
```

### 最终检查

- [ ] Epic总数匹配
- [ ] 故事总数匹配
- [ ] 所有项目都按预期顺序（epic、故事、回顾）