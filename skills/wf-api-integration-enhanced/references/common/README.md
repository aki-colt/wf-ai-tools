# Enhanced API 通用接入指南

使用目标工程现有的 HTTP、JSON 和密码学库。按应用配置确定 HTTPS 网关、认证方式和凭证来源，沙箱与生产分别配置。

## 请求和响应契约

目标接口的 `GUIDE.md` 同目录下有 `payloads.schema.json`。文件根校验请求，`#/$defs/response` 对应响应，OAuth 授权接口用它们描述发起授权和回调的查询参数。保留相对路径以读取[公共类型](payloads.schema.json)。

从 [WorldFirst 官方文档索引](https://docs.worldfirst.com/llms.txt) 核对具体场景规则和错误码。[Enhanced Webhook Schema](../webhooks/payloads.schema.json) 定义通知外层与成功应答，事件特有字段查阅[官方 Webhook 文档](https://docs.worldfirst.com/wfdocs/api-sdk/listen_for_webhook_events.md)。

## HTTP 请求与认证

- API Key 应用发送 `Authorization: Bearer <API_KEY>`，通过 HTTPS 接收响应。Webhook 使用应用的 Webhook Secret 验签。
- RSA 应用按下方流程设置 `Client-Id`、`Request-Time` 和 `Signature`，并在解析签名响应前完成验签。请求有 JSON 正文时使用 `Content-Type: application/json; charset=UTF-8`。
- 代理账户按端点规则携带 `account-id` 或 `access-token`，每次请求最多使用一个。OAuth 端点无需这两个头。Connected Accounts 等端点的例外以 [官方认证文档](https://docs.worldfirst.com/wfdocs/api-sdk/authentication.md) 为准。
- [OAuth 授权入口](../authorization/oauth2/authorize/GUIDE.md) 使用浏览器重定向。构造带查询参数的授权 URL，保存随机生成的 `state` 并在回调时校验。

根据 `result` 与接口错误码判断业务结果，分别处理 HTTP、网络和验签失败。

## 公共数据类型

参考 [WF API Data Types 文档](https://docs.worldfirst.com/wfdocs/api-sdk/data_types)，本模块提供以下跨模块复用的公共数据结构：

### Amount

通用金额对象，值以最小货币单位（minor units）存储以避免浮点精度问题。

| 字段 | 类型 | 说明 |
|------|------|------|
| `currency` | String | ISO 4217 三字母货币代码（使用 CNH 表示离岸人民币），如 "USD" |
| `value` | Integer | 最小货币单位的整数金额。如 10.00 USD → value = 1000；1000 JPY → value = 1000 |

```json
{"currency": "USD", "value": 10000}
```

### Address

通用地址对象，所有字段均为可选。各业务模块（Payout、Beneficiary、Account 等）均可复用。

| 字段 | 类型 | 说明 |
|------|------|------|
| `region` | String | ISO 3166-1 两字母国家/地区代码，如 "HK" |
| `state` | String | 州/省，如 "California" |
| `city` | String | 城市，如 "Hong Kong" |
| `address1` | String | 地址行 1，如 "Central, Hong Kong" |
| `address2` | String | 地址行 2，如 "Suite 1234" |
| `zipCode` | String | 邮政编码，如 "000000" |

### UserName

通用姓名对象，支持拆分姓名组件和组合全名两种方式。各业务模块均可复用。

| 字段 | 类型 | 说明 |
|------|------|------|
| `firstName` | String | 名（given name），如 "San" |
| `middleName` | String | 中间名，如 "Ming" |
| `lastName` | String | 姓（family name），如 "Zhang" |
| `fullName` | String | 全名，如 "Zhang San" |

### 字段格式约定

以下基础字段在各 API 中统一使用：

| 字段 | 类型 | 格式 | 示例 |
|------|------|------|------|
| `region` | String | ISO 3166-1 两字母国家/地区代码 | "HK" |
| `currency` | String | ISO 4217 三字母货币代码 | "USD" |
| `date` | String | `YYYY-MM-DD` | "2025-06-01" |
| `timestamp` | String | `YYYY-MM-DDTHH:mm:ssZ`（ISO 8601） | "2025-06-01T10:30:00Z" |

## 签名算法说明

### 签名流程

1. **构建签名字符串**：
   ```
   {HTTP-Method} {Request-URL-Endpoint}\n{Client-Id}.{Request-Time}.{Request-Body}
   ```
   示例：
   ```
   POST /api/open/v1/payouts/create
   YOUR_CLIENT_ID.2026-07-07T10:00:00+08:00.{"param":"value"}
   ```

2. 使用商户私钥进行 SHA-256 和 RSA PKCS#1 v1.5 签名。签名前将字符串前缀编码为 UTF-8，再拼接正文原始字节。发送时使用签名所覆盖的同一份正文。

3. **编码**：签名结果 → Base64 编码 → URL 编码（UTF-8）

4. **设置请求头**：
   ```
   Signature: algorithm=RSA256, keyVersion=2, signature={urlEncodedBase64}
   ```

### 验签流程

1. 从响应 `Signature` header 提取 `signature=` 参数值
2. URL 解码 → Base64 解码 → 得到原始签名字节
3. 使用原请求的方法、路径和客户端 ID，加上准确的 `Response-Time` 值和原始响应字节构建验签内容
4. 使用 WorldFirst 公钥进行 `SHA256withRSA` 验签

### Request-Time 格式

ISO 8601 格式：`2026-07-07T10:00:00+08:00`

### 密钥格式

- **私钥**：PKCS#8 格式（`-----BEGIN PRIVATE KEY-----`）
- **公钥**：X.509 格式（`-----BEGIN PUBLIC KEY-----`）
## Webhook 验签与应答

1. 读取原始请求体和 `request-time`。在解析 JSON 或执行业务逻辑前完成验签。
2. RSA 应用使用回调的方法、路径、`Client-Id`、`Request-Time` 和原始正文，以 WorldFirst 公钥验签。
3. API Key 应用校验 `request-time` 的有效时间范围和 `algorithm=HMAC256`。用完整 Webhook Secret 的 UTF-8 字节计算 `HMAC-SHA256(UTF8(request-time + ".") + rawBodyBytes)` 的小写十六进制值。用常量时间比较验证 `signature`，轮换期间也可匹配 `previousSignature`。
4. 按事件 `id` 做持久化去重，安全接收后返回 HTTP 200 与成功应答。RSA 应用使用商户私钥、回调路径、`Response-Time` 和应答原文签名。API Key 应用直接返回应答。详见 [官方 Webhook 文档](https://docs.worldfirst.com/wfdocs/api-sdk/listen_for_webhook_events.md)。

npm 安装器会将共用的 TypeScript RSA 参考示例放到 `references/common/rsa-example.ts`，展示请求签名、原文验签和回调应答签名。仓库源文件为 `examples/rsa.ts`。

## 接入检查

- 逐项核对 `GUIDE.md` 的字段、条件、枚举和错误码。按业务使用最小货币单位的整数金额，序列化与解析时保留整数精度。
- 每次资金写入生成唯一幂等 ID，并通过查询或通知确认最终状态。
- 运行目标工程的构建、静态检查或相关测试。分开管理沙箱与生产凭证，避免记录敏感响应。
