# Cancel a Deal 接口接入指引

## 接口说明

取消尚未结算的交易。仅处于 PROCESSING 状态的交易可被取消。取消成功后交易状态变为 CANCELLED，根据交易类型可能收取取消费用。响应返回更新后的交易详情，包括取消时间戳和适用费用。

## 官方文档

- [cancel_a_deal 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/cancel_a_deal)

## 请求地址

`POST /api/open/v1/fx/deals/cancel`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T04:20:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 要取消的交易 ID，交易必须处于 PROCESSING 状态且属于当前账户 |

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
| `creditSupport` | CreditSupport | 信用支持信息，仅 FORWARD 交易返回 |
| `settlementPeriod` | SettlementPeriod | 结算周期信息，UNFUNDED_SPOT 和 FORWARD 交易返回 |
| `unSettleBuyAmount` | Amount | 未结算买入金额，取消后填充（UNFUNDED_SPOT 和 FORWARD） |
| `unSettleSellAmount` | Amount | 未结算卖出金额，取消后填充（UNFUNDED_SPOT 和 FORWARD） |
| `cancelFeeAmount` | Amount | 取消费用金额，当 `status` 为 CANCELLED 时返回 |
| `status` | string | 当前交易状态，取消成功后为 CANCELLED |
| `createdAt` | datetime | 交易创建时间（ISO 8601 格式） |
| `settledAt` | datetime | 交易结算时间（ISO 8601 格式），仅结算后返回 |
| `cancelledAt` | datetime | 交易取消时间（ISO 8601 格式），取消成功后填充 |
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
  "unSettleSellAmount": {
    "currency": "GBP",
    "value": 5000
  },
  "unSettleBuyAmount": {
    "currency": "EUR",
    "value": 5810
  },
  "cancelFeeAmount": {
    "currency": "GBP",
    "value": 50
  },
  "status": "CANCELLED",
  "createdAt": "2026-04-02T04:09:35Z",
  "cancelledAt": "2026-04-02T04:20:00Z"
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 取消成功 | — |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 携带交易 ID 联系技术支持 |
| `PARAM_ILLEGAL` | F | 参数非法 | 检查 `id` 字段是否有效且格式正确 |
| `PROCESS_FAIL` | F | 处理失败 | 重试请求，若问题持续请确认交易是否仍为 PROCESSING 状态 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证 API 凭据和商户账户 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 确保 API Key 具有 FX 交易权限 |
| `FUND_ORDER_NOT_EXIST` | F | 交易不存在 | 验证交易 ID 是否正确且属于当前账户 |
| `FX_DEAL_CANCEL_FEE_NOT_ENOUGH` | F | 取消费用余额不足 | 确保账户有足够资金支付取消费用后重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/deal/cancel-deal", request)`。请求字段与业务结果以本页定义为准。
