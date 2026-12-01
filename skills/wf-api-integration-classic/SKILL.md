---
name: wf-api-integration-classic
description: Integrate or look up WorldFirst Classic HTTPS APIs (/amsin/api/v1/business/) in any language. Provides endpoint documentation, JSON Schema, and RSA256 signing, response verification, and webhook acknowledgment guidance for transfers, payouts, beneficiaries, accounts, statements, and trade orders. Use the language requested by the user or infer it from the target project.
---

# WorldFirst Classic API Skill

通过 HTTPS 对接万里汇 (WorldFirst) Classic API，涵盖转账、代发、收款人管理、账户管理、账单查询和交易订单管理。经典接口使用 `/amsin/api/v1/business/`。如果接口以 `/api/open/v1/` 开头，使用 `wf-api-integration-enhanced`。

## 选择接口

1. 按 [模块索引、场景和澄清规则](references/routing.md) 确认用户的业务意图。
2. 读目标模块 README，再读对应的 `GUIDE.md` 和同目录的 `payloads.schema.json`。用 Schema 核对请求和响应结构，用指引所链接的 Classic 官方文档核对场景条件、接口路径和错误码。
3. 区分出站调用和入站通知。通知的幂等键和应答规则以该接口的 `GUIDE.md` 为准。

## 选择语言

查询接口信息时，直接提供契约和认证规则。需要编写代码时，优先使用用户指定的语言。用户未指定时，根据目标模块的源码、依赖清单和构建工具判断，并沿用其 HTTP、JSON 和密码学库。没有目标工程，或多语言工程有多个同样合适的模块时，请用户选择语言或模块。

## 接入流程

1. 确认沙箱或生产网关地址和安全凭证来源。资金类场景按接口指引确认币种、渠道和幂等规则。
2. 按 [通用接入指南](references/common/README.md) 实现 HTTPS 调用、RSA 签名与验签，复用工程已有封装。随 Skill 安装的 RSA 示例可用于核对原文签名流程。
3. 实现请求映射、结果处理和回调。金额用最小货币单位表示，保留整数精度。
4. 对照接口契约检查字段与条件，运行目标项目已有的构建、静态检查或相关测试。真实沙箱调用需要先确认授权、凭证及测试数据。

## 安全规则

- 从环境变量、部署侧配置或密钥管理服务加载凭证。避免记录凭证、签名和完整业务载荷，并区分沙箱和生产配置。
- 使用 HTTPS，RSA 响应和异步通知必须验签。验签通过后再执行业务逻辑。
- 转账和代发使用接口要求的唯一幂等 ID。通过查询或异步通知确认资金最终状态。
