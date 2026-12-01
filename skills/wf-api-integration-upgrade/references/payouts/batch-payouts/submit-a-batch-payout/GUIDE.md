# Submit a Batch Payout

> 规格来源：[官方 submit_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/submit_a_batch_payout)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/batchPayouts/submit`

Submits a fully validated batch payout for execution. All items must pass validation via [Calculate a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/calculate_a_batch_payout.md) before submission. Depending on the approval policy configured for your WorldFirst account, the batch either enters PENDING_APPROVAL and waits for a reviewer to approve or reject it, or transitions directly to PROCESSING so WorldFirst can begin funding and dispatching each item. Once submitted, items can no longer be added, removed, or modified.

## Request Parameters

#### id (string, REQUIRED)

Unique identifier of the batch payout to submit. The batch must be in INIT status, contain at least one item, and have every item pass validation before submission.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

#### id (string)

Unique identifier of the batch payout.

#### status (string)

Batch status after submission. PENDING_APPROVAL when manual review and approval is required; PROCESSING when the batch is dispatched immediately. See [BatchPayoutStatus](https://docs.worldfirst.com/wfdocs/api-sdk/batch_payouts_overview.md#VrCNk).

#### createdAt (datetime)

Time the batch was created, in ISO 8601 extended format.

#### updatedAt (datetime)

Time the batch was most recently updated, in ISO 8601 extended format.

#### submittedAt (datetime)

Time the batch was submitted, in ISO 8601 extended format.

#### requestId (string)

Idempotency key supplied when the batch was created.

#### batchName (string)

Human-readable batch name, if provided at creation.

#### transferMemo (string)

Internal memo attached to the batch, if provided at creation.

#### businessSceneCode (string)

Business scene code set on the batch, if provided at creation. See [BusinessSceneCode](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#UqJiZ).

#### paymentNetwork (string)

Payment clearing network set on the batch, if provided at creation. See [PaymentNetwork](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#UFKUW).

#### paymentType (string)

Payment channel type set on the batch, if provided at creation. See [PaymentType](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md).

#### fvtPreference (string)

Full value transfer (FVT) preference set on the batch, if provided at creation. See [FvtPreference](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md).

#### oboPreference (string)

On-behalf-of (OBO) routing preference set on the batch, if provided at creation. See [OboPreference](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md).

#### totalItemCount (integer)

Total number of items currently in the batch. Range: 0 - 100.

#### validItemCount (integer)

Number of items that passed validation. Range: 0 - 100.

#### calculationSummary (CalculationSummary)

Latest reference pricing summary. All totals and rates are indicative — final values are determined at payout processing.

##### lastCalculatedAt (datetime)

Time the batch was most recently priced, in ISO 8601 format. Indicates how recent the reference preview is.

##### currencyPairs (array)

Aggregated reference pricing per currency pair covered by the batch. Up to 10 entries.

###### currencyPair (string)

Currency pair in {sourceCurrency}/{payoutCurrency} format, composed of two ISO 4217 three-letter currency codes (for example, USD/EUR). For same-currency payouts, both codes are identical (for example, USD/USD). See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

###### clientRate (decimal)

Indicative exchange rate applied to items in this currency pair for this reference preview. The final rate is determined at payout processing. Up to 6 decimal places.

###### sourceAmount (Amount)

Total amount debited from the payer across all items in this currency pair. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

###### payoutAmount (Amount)

Total amount received by beneficiaries across all items in this currency pair. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

###### feeRate (string)

Actual service fee rate applied, after any promotional discount. Returned when a service fee is charged.

###### feeAmount (Amount)

Payout service fee for this currency pair, after any promotional discount. Returned when a service fee is charged. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

###### feeItemList (array)

Itemized breakdown of the service fee, with one entry per fee item when multiple fee items apply. Returned when a service fee is charged. Up to 10 entries.

**feeItemType (string)** — 路径：`calculationSummary.currencyPairs[].feeItemList[].feeItemType`

Fee item type. See [FeeItemType](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#gOAUt).

**feeItemAmount (Amount)** — 路径：`calculationSummary.currencyPairs[].feeItemList[].feeItemAmount`

Fee charged for this fee item. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

###### originalFeeRate (string)

Service fee rate before promotional discounts. Returned when a promotion applies. Compare with feeRate to see the discount.

###### originalFeeAmount (Amount)

Service fee before promotional discounts. Returned when a promotion applies and a service fee is charged. Compare with feeAmount to see the discount. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

###### promotionList (array)

Promotions applied to this currency pair. Returned when a promotion applies. Up to 10 entries.

**promotionName (string)** — 路径：`calculationSummary.currencyPairs[].promotionList[].promotionName`

Name of the promotion.

**promotionType (string)** — 路径：`calculationSummary.currencyPairs[].promotionList[].promotionType`

Type of the promotion.

-   `FEE_DISCOUNT`: Service fee discount.

**activeTime (datetime)** — 路径：`calculationSummary.currencyPairs[].promotionList[].activeTime`

Time the promotion takes effect, in ISO 8601 format.

**expiredTime (datetime)** — 路径：`calculationSummary.currencyPairs[].promotionList[].expiredTime`

Time the promotion expires, in ISO 8601 format.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify `id` is present and no longer than 64 characters. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst technical support. |
| BATCH_NOT_EXIST | F | The batch payout does not exist. | Confirm `id` matches a batch returned by \[Create a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout). |
| BATCH_STATUS_INVALID | F | Only a batch payout in INIT status can be submitted. | Check the batch `status` via \[Query a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_batch_payout); already-submitted batches cannot be resubmitted. |
| BATCH_EMPTY | F | The batch payout contains no items. | Call \[Add Items to a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/add_items_to_a_batch_payout) to attach at least one item before submitting. |
| NO_VALID_ITEM | F | No item passed validation. | Call \[List Batch Payout Items\](https://docs.worldfirst.com/wfdocs/api-sdk/list_batch_payout_items) with `status=INVALID` to inspect the failures; correct or remove them and re-run \[Calculate a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/calculate_a_batch_payout). |
| BALANCE_NOT_ENOUGH | F | Insufficient balance to fund the batch payout. | Top up the funding wallet or reduce the payout amount and resubmit. |
| AMOUNT_EXCEED_LIMIT | F | The batch payout amount exceeds the maximum limit or is below the minimum limit. | Adjust the item amounts so the batch total is within the allowed limits, then retry. |
| USER_STATUS_ABNORMAL | F | The status of the user is abnormal. | Contact WorldFirst technical support to check the user status. |
| USER_NO_PERMISSION | F | User does not have permission to submit batch payouts. | Retry with a user that has permission to submit batch payouts. |
| REPEAT_REQ_INCONSISTENT | F | Repeated requests are inconsistent. | Check the batch `status` via \[Query a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_batch_payout) before submitting again. |

## 请求头与 TypeScript 集成

本 Skill 沿用官方仍支持的 RSA 模式：Content-Type、Client-Id、Request-Time、Signature 由 [WorldFirstClient](../../../common/README.md) 生成，响应强制验签。官网 API Key 示例不与本模板 RSA 请求混用。代理账户头使用 EnhancedAccountContext（account-id / access-token 二选一）；未提供则操作凭证所属账户。公共配置与依赖见 [common README](../../../common/README.md)。

客户端发送单次请求。调用方按本页契约校验业务参数，并负责幂等重试或异步轮询。避免记录完整请求、响应、卡号、CVV、令牌、下载链接或 RFI 材料。

## 请求 JSON 示例

```json
{
  "id": "20260808BATCH00001"
}
```

## 响应 JSON 示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "success"
  },
  "id": "20260808BATCH00001",
  "status": "PENDING_APPROVAL",
  "createdAt": "2026-08-08T09:15:00+08:00",
  "updatedAt": "2026-08-08T14:00:00+08:00",
  "submittedAt": "2026-08-08T14:00:00+08:00",
  "requestId": "req_batch_20260808_0001",
  "batchName": "Aug 8 supplier payouts",
  "totalItemCount": 2,
  "validItemCount": 2,
  "calculationSummary": {
    "lastCalculatedAt": "2026-08-08T13:55:00+08:00",
    "currencyPairs": [
      {
        "currencyPair": "USD/USD",
        "clientRate": 1.0,
        "sourceAmount": {
          "currency": "USD",
          "value": 500000
        },
        "payoutAmount": {
          "currency": "USD",
          "value": 500000
        },
        "feeRate": "0.001",
        "feeAmount": {
          "currency": "USD",
          "value": 500
        },
        "feeItemList": [
          {
            "feeItemType": "PAYOUT_SERVICE_FEE",
            "feeItemAmount": {
              "currency": "USD",
              "value": 500
            }
          }
        ]
      },
      {
        "currencyPair": "USD/EUR",
        "clientRate": 0.9234,
        "sourceAmount": {
          "currency": "USD",
          "value": 300000
        },
        "payoutAmount": {
          "currency": "EUR",
          "value": 277020
        },
        "feeRate": "0.0005",
        "feeAmount": {
          "currency": "USD",
          "value": 150
        },
        "feeItemList": [
          {
            "feeItemType": "PAYOUT_SERVICE_FEE",
            "feeItemAmount": {
              "currency": "USD",
              "value": 150
            }
          }
        ],
        "originalFeeRate": "0.001",
        "originalFeeAmount": {
          "currency": "USD",
          "value": 300
        },
        "promotionList": [
          {
            "promotionName": "August Fee Discount",
            "promotionType": "FEE_DISCOUNT",
            "activeTime": "2026-08-01T00:00:00+08:00",
            "expiredTime": "2026-08-31T23:59:59+08:00"
          }
        ]
      }
    ]
  }
}
```

## TypeScript 接入

按[TypeScript 接入指南](../../../common/README.md)构建客户端并调用 `client.post("enhanced/payouts/batch-payouts/submit-a-batch-payout", request)`。请求字段与业务结果以本页定义为准。
