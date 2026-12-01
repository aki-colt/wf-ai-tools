# Query a Payout 接口接入指引

## 接口说明

根据代发单 ID 查询当前状态和完整详情。用于轮询代发完成状态或检查最终结果。

## 官方文档

- [query_a_payout 官方文档](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_payout)

## 请求地址

`POST /api/open/v1/payouts/query`

## 请求头

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601 |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## 请求参数

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | 代发单 ID（由 create_a_payout 返回） |

### 请求示例

```json
{
  "id": "20260401xxxxx"
}
```

## 响应参数

| Field | Type | Description |
|-------|------|-------------|
| `result` | Result | API 调用结果 |
| `id` | string | 代发单 ID |
| `status` | string | 代发状态：`PROCESSING`、`SUCCESS`、`FAIL`、`RETURN` |
| `failureCode` | string | 失败原因码（`status=FAIL` 时返回） |
| `failureMessage` | string | 失败原因描述（`status=FAIL` 时返回） |
| `returnedAmount` | Amount | 退回金额（`status=RETURN` 时返回） |
| `returnedAt` | datetime | 退回时间（`status=RETURN` 时返回） |
| `paymentType` | string | 支付通道类型 |
| `paymentNetwork` | string | 清算网络 |
| `sourceAmount` | Amount | 源币种金额 |
| `payoutAmount` | Amount | 目标币种金额 |
| `feeAmount` | Amount | 总手续费 |
| `transferQuote` | Quote | 汇率报价 |
| `purposeCode` | string | 付款用途码 |
| `reference` | string | 银行转账附言 |

### 响应示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "20260401xxxxx",
  "status": "SUCCESS",
  "businessSceneCode": "THIRD_PARTY_PAYOUT",
  "paymentType": "LOCAL",
  "paymentNetwork": "ACH",
  "sourceAmount": { "currency": "HKD", "value": 78900 },
  "payoutAmount": { "currency": "USD", "value": 10000 },
  "feeAmount": { "currency": "USD", "value": 100 },
  "purposeCode": "GDS"
}
```

## 错误码

| resultCode | resultStatus | 说明 |
|------------|--------------|------|
| `SUCCESS` | S | 成功 |
| `PARAM_ILLEGAL` | F | 参数非法，检查 id |
| `FUND_ORDER_NOT_EXIST` | F | 代发单不存在 |
| `CONTRACT_CHECK_FAIL` | F | 合约校验失败 |
| `FEATURE_NOT_AVAILABLE` | F | 功能不可用 |

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/payouts/query-a-payout", request)`。请求字段与业务结果以本页定义为准。
