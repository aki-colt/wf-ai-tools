# Create a Deal 接口接入指引

## 接口说明

使用从 Quote API 获取的有效报价执行 FX 交易。交易类型（SPOT、UNFUNDED_SPOT、FORWARD）由所使用的报价决定。SPOT 交易自动结算；UNFUNDED_SPOT 和 FORWARD 交易需要通过 Settlement API 显式结算。FORWARD 交易额外需要保证金管理。

## 官方文档

- [create_a_deal 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_deal)

## 请求地址

`POST /api/open/v1/fx/deals/create`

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
| `requestId` | string | Yes | 幂等 ID，用于防止重复提交，每次创建交易请求必须唯一 |
| `quoteId` | string | Yes | 报价 ID，从 Quote API 获取，报价必须在创建交易时有效且未过期 |

### 请求示例

```json
{
  "requestId": "REQ20260402001",
  "quoteId": "QT202604021208001"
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
| `unSettleBuyAmount` | Amount | 未结算买入金额，UNFUNDED_SPOT/FORWARD 且状态为 PROCESSING/CANCELLED 时返回 |
| `unSettleSellAmount` | Amount | 未结算卖出金额，UNFUNDED_SPOT/FORWARD 且状态为 PROCESSING/CANCELLED 时返回 |
| `cancelFeeAmount` | Amount | 取消费用金额，当 status 为 CANCELLED 时返回 |
| `status` | string | 当前交易状态 |
| `createdAt` | datetime | 交易创建时间（ISO 8601 格式） |
| `settledAt` | datetime | 交易结算时间（ISO 8601 格式），仅结算后返回 |
| `cancelledAt` | datetime | 交易取消时间（ISO 8601 格式），仅取消后返回 |
| `failedAt` | datetime | 交易失败时间（ISO 8601 格式），仅 status 为 FAILED 时返回 |
| `failureCode` | string | 失败代码，仅 status 为 FAILED 时返回 |
| `failureMessage` | string | 失败描述信息，仅 status 为 FAILED 时返回 |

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
  "status": "PROCESSING",
  "createdAt": "2026-04-02T04:09:35Z"
}
```

## 错误码

| resultCode | resultStatus | 说明 | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | 创建成功 | — |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 携带 `requestId` 联系技术支持 |
| `PROCESS_FAIL` | F | 处理失败 | 重试请求，若问题持续请确认报价是否仍然有效 |
| `PARAM_ILLEGAL` | F | 参数非法 | 检查 `requestId` 和 `quoteId` 是否有效且格式正确 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证 API 凭据和商户账户 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 确保 API Key 具有 FX 交易权限 |
| `FX_QUOTE_EXPIRED` | F | 报价已过期 | 从 Quote API 获取新报价后重试 |
| `FX_FORWARD_LEI_CHECK_FAILED` | F | 远期 LEI 检查失败 | 确保已注册有效的 Legal Entity Identifier (LEI) |
| `FX_DEAL_INITIAL_MARGIN_FREEZE_FAILED` | F | 初始保证金冻结失败 | 确保账户有足够资金用于保证金冻结后重试 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/deal/create-deal", request)`。请求字段与业务结果以本页定义为准。
