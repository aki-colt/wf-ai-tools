# notifyVostro 接口接入指引

## 接口说明

当集成商的万里汇账户发生充值后，万里汇会调用本接口通知集成商关于资金变化的信息。

**注意：本接口为回调通知接口（WF → 集成商），集成商需实现 HTTP 端点接收通知并返回响应。**

## 官方文档

- [notifyVostro 官方文档](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_vostro)

## 请求地址

`POST {集成商提供的回调地址}`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601 |

## 请求参数（WF 发送给集成商）

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fundingId` | String | Yes | 由万里汇定义、用于唯一标识某次垫付请求。幂等字段，最大 128 字符 |
| `balanceResult` | Result | Yes | 代表本次垫付是否成功 |
| `payerBankAccount` | PayerBankAccount | Yes | 付款人银行账户信息 |
| `beneficiaryAccount` | BeneficiaryBankAccount | Yes | 收款人万里汇 VA 账户信息 |
| `balanceChangeAmount` | Amount | Yes | 账户余额变动的金额 |
| `balanceChangeTime` | String | No | 账户余额变动的时间，ISO 8601 格式 |
| `remitInfo` | String | No | 垫付请求附加信息，最大 530 字符 |

### PayerBankAccount Object

| Field | Type | Description |
|-------|------|-------------|
| `payerBankAccountNo` | String | 付款人银行账号 |
| `payerBankName` | String | 付款人银行名称 |

### BeneficiaryBankAccount Object

| Field | Type | Description |
|-------|------|-------------|
| `beneficiaryBankAccountNo` | String | 收款人万里汇 VA 账号 |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | String | ISO-4217 货币代码 |
| `value` | Long | 以最小货币单位表示的整数金额 |

### Result Object (balanceResult)

| Field | Type | Description |
|-------|------|-------------|
| `resultCode` | String | 结果码 |
| `resultStatus` | String | S/F/U |
| `resultMessage` | String | 结果描述 |

## 响应参数（集成商返回给 WF）

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `result` | Result | Yes | 代表接口调用结果 |

## balanceResult.resultCode

| 结果码 | 值 | 结果码信息 | 行动建议 |
|--------|-----|-----------|---------|
| SUCCESS | S | Success | 垫付成功 |
| REFUND | S | Refund Success | 退款成功 |

## result.resultCode（集成商响应）

| 结果码 | 值 | 结果码信息 | 行动建议 |
|--------|-----|-----------|---------|
| SUCCESS | S | Success | 确认收到通知 |
| UNKNOWN_EXCEPTION | U | API failed due to an unknown reason | 万里汇将重试 |

## 重试机制

如果集成商不向万里汇发送响应信息，万里汇会重新发送请求通知：

- 重试总数：7 次
- 两次重发请求之间的间隔：2分钟、10分钟、10分钟、1小时、2小时、6小时、15小时

## 处理流程

1. 提取 `Signature`，用 WorldFirst 公钥验证原始回调请求
2. 验签失败 → 返回 HTTP 400，不返回 SUCCESS
3. 解析 NotifyVostroRequest
4. 以 fundingId 做**幂等判断**，已处理则直接返回 SUCCESS
5. 根据 balanceResult 处理**垫付成功/退款成功**业务逻辑
6. 构建 NotifyVostroResponse（resultCode=SUCCESS）
7. 用商户私钥对原始应答字节签名，写入 `Response-Time` 和 `Signature` 响应头
8. 返回响应

> 签名验证完成后立即返回 SUCCESS，业务逻辑异步处理，避免超时触发重试。

## 接入方式

用目标语言的 HTTP 服务接收已注册回调路径。按[通用接入指南](../../common/README.md)验证原始请求并签署应答，按本页要求实现幂等。载荷见同目录的 [JSON Schema](payloads.schema.json)。
