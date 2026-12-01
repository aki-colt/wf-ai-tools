# Create a Payout 接口接入指引

## 接口说明

发起代发，将资金发送到收款方银行账户或电子钱包。支持同币种和跨币种代发。

## 官方文档

- [create_a_payout 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_payout)

## 请求地址

`POST /api/open/v1/payouts/create`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601，e.g. `2024-01-01T12:08:56+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `requestId` | string | Yes | 幂等键，唯一请求标识（如 UUID） |
| `paymentType` | string | No | 支付通道类型：`LOCAL` 或 `CROSS` |
| `paymentNetwork` | string | No | 具体清算网络，如 `ACH`、`SEPA`、`SWIFT` |
| `beneficiary` | Beneficiary | Yes | 收款方信息，提供 `beneficiaryId`、`bankDetails` 或 `walletDetails` 之一 |
| `payer` | Payer | No | 付款方信息，OBO 场景必填 |
| `sourceAmount` | Amount | No | 源币种金额（扣款金额），与 `payoutAmount.value` 二选一 |
| `payoutAmount` | Amount | No | 目标币种金额（收款金额），与 `sourceAmount.value` 二选一 |
| `transferQuote` | Quote | No | 汇率报价，跨币种代发时传入 `consult_a_payout` 返回的 `quoteId` |
| `businessSceneCode` | string | No | 业务场景码 |
| `purposeCode` | string | Yes | 付款用途码：`GDS`、`TXS`、`ACM`、`GST`、`COM`、`TOA`、`SAL` |
| `fvtPreference` | string | No | 全额到账偏好：`NEED_FVT` |
| `oboPreference` | string | No | 代发偏好：`NEED_OBO`、`NO_OBO` |
| `reference` | string | No | 银行转账附言 |
| `transferMemo` | string | No | 内部转账备注 |
| `additionalInfo` | object | No | 附加业务信息（最多 10 个键值对） |

### 请求示例

```json
{
  "requestId": "CTS123456",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "beneficiary": {
    "region": "HK",
    "beneficiaryId": "xxxxxxxxxx"
  },
  "sourceAmount": { "currency": "HKD" },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "purposeCode": "GDS",
  "reference": "pay to xxx"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果 |
| `id` | string | 代发单唯一标识 |
| `status` | string | 代发状态：`PROCESSING`、`SUCCESS`、`FAIL`、`RETURN` |
| `failureCode` | string | 失败原因码（`status=FAIL` 时返回） |
| `failureMessage` | string | 失败原因描述（`status=FAIL` 时返回） |
| `paymentType` | string | 支付通道类型 |
| `paymentNetwork` | string | 清算网络 |
| `payer` | Payer | 付款方信息 |
| `beneficiary` | Beneficiary | 收款方信息 |
| `sourceAmount` | Amount | 源币种金额 |
| `payoutAmount` | Amount | 目标币种金额 |
| `transferQuote` | Quote | 汇率报价（跨币种时返回） |
| `feeAmount` | Amount | 总手续费 |
| `feeItemList` | array[FeeItem] | 手续费明细 |
| `purposeCode` | string | 付款用途码 |
| `reference` | string | 银行转账附言 |
| `transferMemo` | string | 内部转账备注 |

### 响应示例

```json
{
  "result": {
    "resultCode": "PROCESSING",
    "resultMessage": "request is processing.",
    "resultStatus": "S"
  },
  "id": "20260401xxxxx",
  "status": "PROCESSING",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "feeAmount": { "currency": "USD", "value": 100 },
  "purposeCode": "GDS",
  "reference": "pay to xxx"
}
```

## 错误码

| resultCode | resultStatus | 说明 | 排查建议 |
|------------|--------------|------|----------|
| `SUCCESS` | S | 成功 | — |
| `PROCESSING` | S | 处理中 | 代发异步处理，通过 query_a_payout 轮询最终状态 |
| `PARAM_ILLEGAL` | F | 参数非法 | 检查 requestId、purposeCode 等必填字段 |
| `PROCESS_FAIL` | F | 业务失败 | 不可重试，检查 failureCode |
| `UNKNOWN_EXCEPTION` | U | 未知异常 | 可重试，使用相同 requestId |
| `REPEAT_REQ_INCONSISTENT` | F | 重复请求不一致 | 使用新的 requestId |
| `BALANCE_NOT_ENOUGH` | F | 余额不足 | 确保账户有足够余额 |
| `AMOUNT_EXCEED_LIMIT` | F | 金额超限 | 降低代发金额 |
| `BENEFICIARY_NOT_EXIST` | F | 收款人不存在 | 检查 beneficiaryId |
| `CURRENCY_NOT_SUPPORT` | F | 币种不支持 | 检查 sourceAmount 和 payoutAmount 币种 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/payouts/create-a-payout", request)`。请求字段与业务结果以本页定义为准。
