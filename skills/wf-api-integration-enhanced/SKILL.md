---
name: wf-api-integration-enhanced
description: >-
  查询或通过 HTTPS 接入指定的 WorldFirst（万里汇）Enhanced API（/api/open/v1/），适用于任意语言。
  覆盖全球收款账户、二级商户管理、单笔付款、批量付款、额度管理、发卡及账单管理、账务账单、外汇、OAuth 2.0、报表下载和补充资料。
  提供接口指引、JSON Schema、RSA256 签名验签、API Key 认证与 Webhook 处理流程。按用户选择或目标工程确定实现语言。
---

# WorldFirst Enhanced API Skill

通过 HTTPS 接入 WorldFirst (万里汇) Enhanced API，基于 `/api/open/v1/` 前缀。需要创建沙箱应用、执行验收和申请上线时，使用 `wf-api-integration-pipeline`。

## 选择接口

1. 从 [快速决策树、场景匹配和模块索引](references/routing.md) 识别目标模块。
2. 读取模块 README 的接口列表，再打开对应的 `GUIDE.md` 和同目录的 `payloads.schema.json`。从 [WorldFirst 官方文档索引](https://docs.worldfirst.com/llms.txt) 按模块、方法和路径定位接口页，核对字段、条件必填、枚举和错误码。
3. OAuth 授权页使用浏览器重定向。按 [OAuth 授权指引](references/authorization/oauth2/authorize/GUIDE.md) 构造 URL 并验证回调。

## 选择语言

查询接口信息时，直接提供契约和认证规则。需要编写代码时，优先使用用户指定的语言。用户未指定时，根据目标模块的源码、依赖清单和构建工具判断，并沿用其 HTTP、JSON 和密码学库。没有目标工程，或多语言工程有多个同样合适的模块时，请用户选择语言或模块。

## 接入流程

1. 确认网关环境、应用认证方式与安全凭证来源。沙箱和生产使用各自的网关和凭证。
2. 按 [通用接入指南](references/common/README.md) 使用所选语言的 HTTP 和认证实现，按端点规则附加代理账户请求头。随 Skill 安装的 RSA 示例可用于核对原文签名流程。
3. 生成工程所需的请求映射和结果处理，按 `GUIDE.md` 核对字段、条件和业务状态。项目已有同类封装时复用。
4. 运行目标项目已有的构建、静态检查或相关测试，并核对导入路径。

## 安全规则

- 始终通过 HTTPS 发送请求。RSA 响应必须验签，通知需按所选认证方式在处理业务前验签。
- 从环境变量、部署侧配置或密钥管理服务加载凭证。避免记录凭证、签名和完整业务载荷。
- 创建类接口应使用唯一幂等键，重试时保持请求内容一致。资金最终状态通过查询或异步通知确认。
