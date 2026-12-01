# Create a Settlement 接口接入指引

## 接口说明

发起 FX 结算以执行货币兑换。SPOT 结算需提供从 Quote API 获取的有效 `quoteId`；FORWARD 和 UNFUNDED_SPOT 结算需提供 `dealId` 并指定卖出或买入金额。`requestId` 实现幂等提交，防止重复结算。

## 官方文档

- [create_a_settlement 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_settlement)

## 请求地址

`POST /api/open/v1/fx/settlements/create`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2026-04-02T04:09:30+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|---------|-------------|
| `requestId` | string | Yes | 幂等 ID，用于防止重复提交，每次创建结算请求必须唯一 |
| `dealId` | string | Conditional | 交易 ID，FORWARD 和 UNFUNDED_SPOT 结算必填；SPOT 结算不得提供 |
| `quoteId` | string | Conditional | 报价 ID，SPOT 结算必填；FORWARD 和 UNFUNDED_SPOT 结算不得提供 |
| `sellAmount` | Amount | Conditional | 卖出金额，SPOT 结算不得提供；FORWARD/UNFUNDED_SPOT 结算时与 `buyAmount` 二必填 |
| `buyAmount` | Amount | Conditional | 买入金额，SPOT 结算不得提供；FORWARD/UNFUNDED_SPOT 结算时与 `sellAmount` 二必填 |
| `settlementDate` | string | No | 期望结算日期，YYYY-MM-DD 格式（UTC），适用于 FORWARD 和 UNFUNDED_SPOT |
| `beneficiary` | Beneficiary | Conditional | 收款人信息，涉及银行账户出金时提供 |
| `reference` | string | No | 业务参考号，用于对账追踪 |
| `memo` | string | No | 交易备注 |

### Beneficiary Object

| Field | Type | Required | Description |
|-------|------|---------|-------------|
| `beneficiaryId` | string | Conditional | 收款人唯一标识，当 `accountType` 为 BANK_ACCOUNT 时必填 |
| `accountType` | string | Yes | 收款人账户类型，支持 `BANK_ACCOUNT`（提供 beneficiary 时必填） |

### 请求示例（SPOT 结算）

```json
{
  "requestId": "SR20260402001",
  "quoteId": "QT202604021208001"
}
```

### 请求示例（FORWARD/UNFUNDED_SPOT 结算）

```json
{
  "requestId": "SR20260402002",
  "dealId": "DEAL20260402001",
  "sellAmount": {
    "currency": "USD",
    "value": 10000
  },
  "settlementDate": "2026-04-04"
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
| `reference` | string | 请求中提供的业务参考号 |
| `memo` | string | 请求中提供的交易备注 |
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
| `SUCCESS` | S | 创建成功 | — |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 联系 WorldFirst 技术支持 |
| `PROCESS_FAIL` | F | 处理失败 | 短暂延迟后重试，若问题持续请联系支持 |
| `PARAM_ILLEGAL` | F | 参数非法 | 检查所有必填参数是否提供且格式正确 |
| `USER_NOT_EXIST` | F | 用户不存在 | 验证 API 凭据和商户账户 |
| `AUTHORIZATION_NOT_EXIST` | F | 授权不存在 | 确保 API Key 具有 FX 结算权限 |
| `FX_SETTLEMENT_DATE_NOT_SUPPORTED` | F | 结算日期不支持 | 选择支持范围内的有效结算日期 |
| `FX_QUOTE_EXPIRED` | F | 报价已过期 | 获取新报价后重试结算请求 |
| `FX_SETTLEMENT_INCONSISTENT_WITH_DEAL_ORDER` | F | 结算详情与交易订单不一致 | 确认卖出/买入金额和币种与交易一致 |
| `FX_SETTLEMENT_METHOD_NOT_SUPPORTED` | F | 结算方式不支持 | 确认结算类型和参数 |
| `FX_SETTLEMENT_BENEFICIARY_NOT_EXISTED` | F | 收款人不存在 | 验证收款人 ID 和账户类型 |
| `FX_SETTLEMENT_AMOUNT_EXCEED_DEAL_AMOUNT` | F | 结算金额超出交易金额 | 减少结算金额至交易剩余额度内 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/foreign-exchange/settlement/create-settlement", request)`。请求字段与业务结果以本页定义为准。
