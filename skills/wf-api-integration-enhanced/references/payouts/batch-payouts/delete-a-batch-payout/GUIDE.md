# Delete a Batch Payout

> 规格来源：[官方 delete_a_batch_payout](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_batch_payout)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/batchPayouts/delete`

Permanently deletes a batch payout in INIT status along with all its items. Use this endpoint to discard a draft batch that has not yet been submitted. To withdraw a batch that has already been submitted, call [Cancel a Batch Payout](https://docs.worldfirst.com/wfdocs/api-sdk/cancel_a_batch_payout.md) instead.

## Request Parameters

#### id (string, REQUIRED)

Unique identifier of the batch payout to delete. Note: the batch must be in INIT status.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify `id` is present and no longer than 64 characters. |
| BATCH_NOT_EXIST | F | The batch payout does not exist. | Confirm `id` matches a batch returned by \[Create a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout); a previously deleted batch cannot be deleted again. |
| BATCH_PAYOUT_STATUS_NOT_SUPPORTED | F | Only a batch payout in INIT status can be deleted. To withdraw a submitted batch payout, cancel it instead. | Check the batch `status` via \[Query a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_batch_payout); use \[Cancel a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/cancel_a_batch_payout) once the batch has been submitted. |

## 请求头与认证

按应用已配置的认证方式设置请求头。RSA 请求使用 `Client-Id`、`Request-Time` 和 `Signature`，并在解析响应前用原文验签。代理账户按端点规则发送 `account-id` 或 `access-token`，每次请求最多使用一个。详见[通用认证说明](../../../common/README.md)。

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
  }
}
```

## 接入方式

按[通用接入指南](../../../common/README.md)使用所选语言的 HTTP 客户端发送本页定义的 HTTPS 请求，并按同目录的 [JSON Schema](payloads.schema.json) 核对请求和响应。
