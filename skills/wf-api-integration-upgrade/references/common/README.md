# Enhanced API TypeScript 接入指南

在 TypeScript 工程中安装 `wf-ai-tools`。同一应用和环境共用一个 `WorldFirstClient`。

```ts
import { WorldFirstClient } from "wf-ai-tools";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing configuration: ${name}`);
  return value;
}

const client = new WorldFirstClient({
  version: "enhanced",
  baseUrl: required("WF_BASE_URL"),
  authentication: { mode: "api-key", apiKey: required("WF_API_KEY") },
});

const response = await client.post("enhanced/accounts/balance/query-balance", { currencies: ["USD"] });
if (response.result.resultStatus !== "S") {
  throw new Error(`WorldFirst balance inquiry failed: ${response.result.resultCode}`);
}
```

RSA 应用使用 `authentication: { mode: "rsa", clientId, privateKey, worldFirstPublicKey }` 并从部署配置加载凭证。客户端强制验签成功的 RSA HTTP 响应。HTTP、网络和验签错误使用 `WorldFirstError`，业务状态查阅 `result` 与具体接口的错误表。

需要使用代理账户时，在 `client.post` 的第三个参数按本次调用传 `{ accountId }` 或 `{ accessToken }`。两项互斥，凭证仍由原有认证配置提供。

在 [OAuth 授权入口](../authorization/oauth2/authorize/GUIDE.md) 使用 `buildAuthorizationUrl` 构造浏览器重定向地址。应用应生成随机 `state`，保存并在回调时验证。

## 公共数据类型

参考 [WF API Data Types 文档](https://docs.worldfirst.com/wfdocs/api-sdk/data_types)，本模块提供以下跨模块复用的公共数据结构：

### Amount

通用金额对象，值以最小货币单位（minor units）存储以避免浮点精度问题。

| 字段 | 类型 | 说明 |
|------|------|------|
| `currency` | String | ISO 4217 三字母货币代码（使用 CNH 表示离岸人民币），如 "USD" |
| `value` | Integer | 最小货币单位的整数金额。如 10.00 USD → value = 1000；1000 JPY → value = 1000 |

```ts
const amount = { currency: "USD", value: 10_000 };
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

2. **签名**：使用 RSA 私钥进行 `SHA256withRSA` 签名

3. **编码**：签名结果 → Base64 编码 → URL 编码（UTF-8）

4. **设置请求头**：
   ```
   Signature: algorithm=RSA256, keyVersion=2, signature={urlEncodedBase64}
   ```

### 验签流程

1. 从响应 `Signature` header 提取 `signature=` 参数值
2. URL 解码 → Base64 解码 → 得到原始签名字节
3. 构建验签字符串（格式同签名字符串，使用 `Response-Time` 和响应体）
4. 使用 WorldFirst 公钥进行 `SHA256withRSA` 验签

### Request-Time 格式

ISO 8601 格式：`2026-07-07T10:00:00+08:00`

### 密钥格式

- **私钥**：PKCS#8 格式（`-----BEGIN PRIVATE KEY-----`）
- **公钥**：X.509 格式（`-----BEGIN PUBLIC KEY-----`）
- 客户端接受 PEM 内容或 Node.js `KeyObject`

## 接入检查

- 逐项核对 `GUIDE.md` 的字段、条件、枚举和错误码。按业务使用最小货币单位的整数金额，超出安全整数范围的金额使用 `bigint`。
- 每次资金写入生成唯一幂等 ID，并通过查询或通知确认最终状态。
- 验证项目的 TypeScript 构建，保持沙箱与生产凭证隔离并避免记录敏感响应。
