# Query a Deal 接口接入指引

## 接口说明

通过交易 ID 检索特定交易的完整详情。响应包含所有可用的交易信息，部分字段根据交易类型和当前状态有条件返回。用于跟踪交易进度、检查结算状态或获取远期交易的保证金详情。

## 官方文档

- [query_a_deal 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_deal)

## 请求地址

`POST /api/open/v1/fx/deals/query`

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
| `id` | string | Yes | 要查询的交易 ID，必须是当前账户创建的有效交易 |

### 请求示例

```json
{
  "id": "DEAL20260402001"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果（`resultStatus` S/F/U、`resultCode`、`resultMessage`） |
| `id` | string | 交易唯一标识符 |
| `dealType` | string | 交易类型：SPOT、UNFUNDED_SPOT、FORWARD |
| `quote` | DealQuote | 报价信息 |
| `sellAmount` | Amount | 卖出金额 |
| `buyAmount` | Amount | 买入金额 |
| `creditSupport` | CreditSupport | 信用支持信息，仅当 `dealType` 为 FORWARD 时返回 |
| `settlementPeriod` | SettlementPeriod | 结算周期信息，当 `dealType` 为 UNFUNDED_SPOT 或 FORWARD 时返回 |
| `unSettleBuyAmount` | Amount | 未结算买入金额，当 `dealType` 为 UNFUNDED_SPOT/FORWARD 且 `status` 为 PROCESSING/CANCELLED 时返回 |
| `unSettleSellAmount` | Amount | 未结算卖出金额，当 `dealType` 为 UNFUNDED_SPOT/FORWARD 且 `status` 为 PROCESSING/CANCELLED 时返回 |
| `cancelFeeAmount` | Amount | 取消费用金额，当 `status` 为 CANCELLED 时返回 |
| `status` | string | 当前交易状态 |
| `createdAt` | datetime | 交易创建时间（ISO 8601 格式） |
| `settledAt` | datetime | 交易结算时间（ISO 8601 格式），仅结算后返回 |
| `cancelledAt` | datetime | 交易取消时间（ISO 8601 格式），仅取消后返回 |
| `failedAt` | datetime | 交易失败时间（ISO 8601 格式），仅 `status` 为 FAILED 时返回 |
| `failureCode` | string | 失败代码，仅 `status` 为 FAILED 时返回 |
| `failureMessage` | string | 失败描述信息，仅 `status` 为 FAILED 时返回 |

### DealQuote Object

| Field | Type | Description |
|-------|------|-------------|
| `quoteId` | string | 报价唯一标识符 |
| `currencyPair` | string | 货币对，格式为 BASE/QUOTE（如 GBP/EUR） |
| `clientRate` | decimal | 客户端汇率，8 位小数 |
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
  "id": "DEAL20260402001",
  "dealType": "UNFUNDED_SPOT",
  "quote": {
    "quoteId": "QT202604021208001",
    "currencyPair": "GBP/EUR",
    "clientRate": "1.16200000",
    "effectiveAt": "2026-04-02T04:09:30Z",
    "expiresAt": "2026-04-02T04:10:30Z"
  },
  "sellAmount": {
    "currency": "GBP",
    "value": 5000
  },
  "buyAmount": {
    "currency": "EUR",
    "value": 5810
  },
  "settlementPeriod": {
    "endDate": "2026-04-04"
  },
  "status": "SUCCESS",
  "createdAt": "2026-04-02T04:09:35Z",
  "settledAt": "2026-04-02T06:09:35Z"
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 查询成功 | — |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 携带交易 ID 联系技术支持 |
| `PARAM_ILLEGAL` | F | 参数非法 | 检查 `id` 字段是否有效且格式正确 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证 API 凭据和商户账户 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 确保 API Key 具有 FX 交易权限 |
| `FUND_ORDER_NOT_EXIST` | F | 交易不存在 | 验证交易 ID 是否正确且属于当前账户 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/deal/query-deal", request)`。请求字段与业务结果以本页定义为准。
