# Query a Settlement 接口接入指引

## 接口说明

通过结算 ID 检索特定结算的完整详情。响应包含所有可用的结算信息，包括金额、报价详情、状态和时间戳。用于检查结算当前状态或在创建后检索完整详情。

## 官方文档

- [query_a_settlement 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_settlement)

## 请求地址

`POST /api/open/v1/fx/settlements/query`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T04:09:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 要查询的结算 ID，必须是当前账户创建的有效结算 |

### 请求示例

```json
{
  "id": "STL20260402001"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 结算唯一标识符 |
| `sellAmount` | Amount | 卖出金额 |
| `buyAmount` | Amount | 买入金额 |
| `quote` | SettlementQuote | 报价信息 |
| `dealId` | string | 交易 ID，FORWARD 和 UNFUNDED_SPOT 结算返回 |
| `settlementDate` | string | 期望结算日期，YYYY-MM-DD 格式（UTC） |
| `beneficiary` | Beneficiary | 收款人信息（如涉及） |
| `reference` | string | 业务参考号 |
| `memo` | string | 交易备注 |
| `feeAmount` | Amount | 结算手续费 |
| `status` | string | 当前结算状态：PROCESSING、SUCCESS、FAILED |
| `createdAt` | datetime | 结算创建时间（ISO 8601 格式） |
| `settledAt` | datetime | 结算完成时间（ISO 8601 格式），仅结算成功后返回 |
| `failedAt` | datetime | 结算失败时间（ISO 8601 格式），仅 status 为 FAILED 时返回 |
| `failureCode` | string | 失败代码，仅 status 为 FAILED 时返回 |
| `failureMessage` | string | 失败描述信息，仅 status 为 FAILED 时返回 |

### SettlementQuote Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | 报价唯一标识符 |
| `currencyPair` | string | 货币对，ISO 4217 格式（如 USD/HKD） |
| `clientRate` | decimal | 客户端汇率，最多 8 位小数 |
| `effectiveAt` | datetime | 报价生效时间（ISO 8601 格式） |
| `expiresAt` | datetime | 报价过期时间（ISO 8601 格式） |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "STL20260402001",
  "sellAmount": {
    "currency": "USD",
    "value": 10000
  },
  "buyAmount": {
    "currency": "HKD",
    "value": 77850
  },
  "quote": {
    "quoteId": "QT202604021208001",
    "currencyPair": "USD/HKD",
    "clientRate": "7.78500000",
    "effectiveAt": "2026-04-02T04:08:56Z",
    "expiresAt": "2026-04-02T04:09:56Z"
  },
  "status": "SUCCESS",
  "createdAt": "2026-04-02T04:08:58Z",
  "settledAt": "2026-04-02T04:08:58Z"
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | — |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 联系 WorldFirst 技术支持 |
| `PARAM_ILLEGAL` | F | 参数非法 | 验证结算 ID 是否提供且格式正确 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证 API 凭据和商户账户 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 确保 API Key 具有 FX 结算权限 |
| `FUND_ORDER_NOT_EXIST` | F | 结算不存在 | 验证结算 ID 是否正确且属于当前账户 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/settlement/query-settlement", request)`。请求字段与业务结果以本页定义为准。
