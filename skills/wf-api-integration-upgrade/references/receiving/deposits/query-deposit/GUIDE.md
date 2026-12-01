# Query a Deposit 接口接入指引

## 接口说明

根据存款 ID 查询单笔存款的完整详情，包括来源金额、入账金额、手续费、汇率信息、付款方支付方式等。

## 官方文档

- [query_a_deposit 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_deposit)

## 请求地址

`POST /api/open/v1/deposits/query`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-05-22T10:15:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 存款唯一标识，使用 List Deposits 返回的 ID 或存款 webhook 通知中的 ID |

### 请求示例

```json
{
  "id": "dep_2026051901HJK7N"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 存款唯一标识 |
| `accountId` | string | 收款商户的 WorldFirst 账户 ID |
| `type` | string | 存款业务类型（DepositType 枚举） |
| `status` | string | 存款生命周期状态（DepositStatus 枚举） |
| `sourceAmount` | Amount | 付款方发送的原始金额（货币转换和手续费扣除前） |
| `amount` | Amount | 实际入账金额（货币转换和手续费扣除后），status 为 SUCCESS/PARTIAL_REFUNDED/REFUNDED 时返回 |
| `refundedAmount` | Amount | 累计退款金额，status 为 PARTIAL_REFUNDED/REFUNDED 时返回 |
| `feeAmount` | Amount | 手续费金额，币种与 sourceAmount.currency 一致，status 为 SUCCESS/PARTIAL_REFUNDED/REFUNDED 时返回 |
| `quote` | Quote | 跨币种汇率详情，仅跨币种转换完成后返回，同币种存款不返回 |
| `initiatingPaymentMethod` | InitiatingPaymentMethod | 付款方支付方式详情，当付款方信息可识别时返回 |
| `receiveMethod` | ReceiveMethod | 收款方式，表示资金如何接收 |
| `reference` | string | 付款方转账备注/附言，当付款方提供了备注时返回 |
| `createdAt` | datetime | 存款记录创建时间（ISO 8601 格式） |
| `succeededAt` | datetime | 资金入账时间（ISO 8601 格式），status 为 SUCCESS/PARTIAL_REFUNDED 时返回 |
| `refundedAllAt` | datetime | 全额退款时间（ISO 8601 格式），status 为 REFUNDED 时返回 |

### Quote Object

| Field | Type | Description |
|-------|------|-------------|
| `currencyPair` | string | 汇率货币对，由两个 ISO 4217 三字母代码以斜杠分隔（如 EUR/USD） |
| `clientRate` | string | 应用于此存款的汇率 |

### InitiatingPaymentMethod Object

| Field | Type | Description |
|-------|------|-------------|
| `paymentAccountType` | string | 付款方账户类型：BANK_ACCOUNT 或 DIGITAL_WALLET |
| `bankDetails` | BankDetail | 银行账户详情，当 paymentAccountType 为 BANK_ACCOUNT 时返回 |
| `walletDetails` | WalletDetail | 数字钱包详情，当 paymentAccountType 为 DIGITAL_WALLET 时返回 |

### BankDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `accountHolderName` | UserName | 账户持有人姓名 |
| `accountNumber` | string | 银行账号（脱敏） |
| `bankBIC` | string | SWIFT/BIC 代码 |
| `bankName` | string | 银行名称 |

### WalletDetail Object

| Field | Type | Description |
|-------|------|-------------|
| `accountHolderName` | UserName | 账户持有人姓名 |
| `walletBrandName` | string | 数字钱包品牌（WalletBrandName 枚举） |
| `accountNumber` | string | 钱包账号（脱敏） |

### UserName Object

| Field | Type | Description |
|-------|------|-------------|
| `firstName` | string | 名（given name） |
| `middleName` | string | 中间名 |
| `lastName` | string | 姓（family name） |
| `fullName` | string | 全名 |

### ReceiveMethod Object

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | 收款账户类型：VA（Global Account）或 RA（Receiving Account） |
| `accountNumber` | string | 收款账号（脱敏） |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | 币种代码（ISO-4217） |
| `value` | integer | 金额值，最小货币单位（如 USD 100.00 → value = 10000） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "Query succeeded."
  },
  "id": "dep_2026051901HJK7N",
  "accountId": "acct_50045123",
  "type": "THIRD_PARTY",
  "status": "SUCCESS",
  "sourceAmount": { "value": 98000, "currency": "USD" },
  "amount": { "value": 96000, "currency": "USD" },
  "feeAmount": { "value": 2000, "currency": "USD" },
  "initiatingPaymentMethod": {
    "paymentAccountType": "BANK_ACCOUNT",
    "bankDetails": {
      "accountHolderName": { "fullName": "Wei Zhang", "firstName": "Wei", "lastName": "Zhang" },
      "accountNumber": "6225********1234",
      "bankBIC": "BKCHCNBJ"
    }
  },
  "receiveMethod": {
    "type": "VA",
    "accountNumber": "8400********5678"
  },
  "reference": "Invoice INV-2026-001",
  "createdAt": "2026-05-22T10:15:30+08:00",
  "succeededAt": "2026-05-22T14:20:00+08:00"
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 查询成功 |
| `DEPOSIT_NOT_FOUND` | F | 存款不存在或无权访问，不可重试 |
| `INVALID_PARAMETER` | F | 参数非法，不可重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/receiving/deposits/query-deposit", request)`。请求字段与业务结果以本页定义为准。
