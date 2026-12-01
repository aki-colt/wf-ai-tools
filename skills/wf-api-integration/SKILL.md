---
name: wf-api-integration
description: Generate Java, Golang, Python, or PHP integration code for WorldFirst (WF) APIs, and adapt the same API contracts to other technology stacks through project-aware, language-agnostic generation. Covers transfer, payout, beneficiary, account, statement, and trade order APIs with RSA256 signing, shared infrastructure reuse, security checks, and build verification.
---

# WF API Integration Skill

使用 TypeScript 对接万里汇 (WorldFirst) Classic API，涵盖转账、代发、收款人管理、账户管理、账单查询和交易订单管理。经典接口使用 `/amsin/api/v1/business/`。如果接口以 `/api/open/v1/` 开头，使用 `wf-api-integration-upgrade`。

## 选择接口

1. 按 [模块索引、场景和澄清规则](references/routing.md) 确认用户的业务意图。
2. 读目标模块 README，再读对应的 `GUIDE.md`，核对路径、请求与响应字段、条件必填、枚举及错误码。
3. 区分出站调用和入站通知。通知的幂等键和应答规则以该接口的 `GUIDE.md` 为准。

## 接入流程

1. 确认目标 TypeScript 项目、沙箱或生产网关地址、凭证来源与挂载位置。资金类场景按接口指引确认币种、渠道和幂等规则。
2. 按 [TypeScript 接入指南](references/common/README.md) 接入 `wf-ai-tools`。复用工程中的依赖配置和相同环境的 `WorldFirstClient`。
3. 实现应用侧所需的请求映射、结果处理与回调适配。金额使用最小货币单位，超过 JavaScript 安全整数范围时使用 `bigint`。
4. 按接口文档核对生成的字段和条件，运行工程的 TypeScript 检查。真实沙箱调用需要先确认授权、凭证及测试数据。

## 安全规则

- 从环境变量、部署侧配置或密钥管理服务加载凭证。避免记录凭证、签名和完整业务载荷，并区分沙箱和生产配置。
- 使用 HTTPS，RSA 响应和异步通知必须验签。验签通过后再执行业务逻辑。
- 转账和代发使用接口要求的唯一幂等 ID。通过查询或异步通知确认资金最终状态。
