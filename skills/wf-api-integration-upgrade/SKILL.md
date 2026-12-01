---
name: wf-api-integration-upgrade
description: |
  WorldFirst Enhanced API 自动集成技能。当客户需要将 WorldFirst API 集成到其 Java 项目时触发。
  Agent 自动检测客户代码环境，生成适配客户项目的生产级集成代码，包含 RSA256 签名验签、HTTP 客户端、Service 和数据模型，支持批量代发、卡片管理与卡交易、报表下载、RFI 补充资料等模块。不生成测试代码。
---

# WF API Integration Upgrade Skill

使用 TypeScript 接入 WorldFirst (万里汇) Enhanced API，基于 `/api/open/v1/` 前缀。需要创建沙箱应用、执行验收和申请上线时，使用 `wf-api-integration-pipeline`。

## 选择接口

1. 从 [快速决策树、场景匹配和模块索引](references/routing.md) 识别目标模块。
2. 读取模块 README 的接口列表，再打开对应的 `GUIDE.md`。以指引中给出的路径、字段、条件必填、枚举和错误码为准。
3. OAuth 授权页是浏览器重定向。读取 [OAuth 授权指引](references/authorization/oauth2/authorize/GUIDE.md) 并使用 `buildAuthorizationUrl`。

## 接入流程

1. 确认目标 TypeScript 工程、网关环境、应用认证方式与凭证来源。沙箱和生产使用各自的网关和凭证。
2. 按 [TypeScript 接入指南](references/common/README.md) 接入 `wf-ai-tools`。同一环境和应用使用统一的 `WorldFirstClient`；代理账户上下文按单次请求传入。
3. 生成工程所需的请求映射和结果处理，按 `GUIDE.md` 核对字段、条件和业务状态。项目已有同类封装时复用。
4. 运行工程的 TypeScript 检查并核对导入路径。不生成测试代码。

## 安全规则

- 始终通过 HTTPS 发送请求。RSA 响应必须验签，通知需按所选认证方式在处理业务前验签。
- 从环境变量、部署侧配置或密钥管理服务加载凭证。避免记录凭证、签名和完整业务载荷。
- 创建类接口应使用唯一幂等键，重试时保持请求内容一致。资金最终状态通过查询或异步通知确认。
