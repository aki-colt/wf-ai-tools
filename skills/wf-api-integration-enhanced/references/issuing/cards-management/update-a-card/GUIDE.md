# Update a Card

> 规格来源：[官方 update_a_card](https://docs.worldfirst.com/wfdocs/api-sdk/update_a_card)；核对日期：2026-11-18。
> 生成前先读 [模块 README](../README.md)。保留官方字段、大小写、必填条件及本接口错误表；不要由其他模块推断。

`POST /api/open/v1/issuing/cards/update`

Update a card's status, nickname, contact info, transaction limits, or authorization controls. Only pass the fields you want to change.

## Request Parameters

#### requestId (string, REQUIRED)

Idempotency key for this card-creation request.

#### id (string, REQUIRED)

Unique card identifier. Max 64 characters.

#### status (string)

Target card status. Pass only to change the card state.

-   `FROZEN`: Freeze the card for risk or security reasons.
-   `CANCELLED`: Cancel the card. This is terminal and cannot be undone.
-   `ACTIVE`: Unfreeze the card and resume transactions.

#### cardNickName (string)

Card nickname. Max 120 characters.

#### note (string)

Free-text note. Max 512 characters.

#### purpose (string)

Card purpose description. Max 64 characters.

#### email (string)

Email associated with the card. Max 256 characters.

#### mobilePhone (string)

Mobile phone associated with the card, including the international dialing code. Max 32 characters.

#### billingAddress (Address)

Billing address. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### transactionLimits (array of TransactionLimits)

Transaction limit configuration, aggregated by currency. Maximum 5 entries. Replaced as a whole — pass the complete configuration. On update, each limit only needs interval and rangeAmount.

##### currency (string)

Limit currency. 3-letter ISO 4217 code. Supported value: USD.

##### limits (array of TransactionLimit)

Limit rules for this currency. Maximum 4 entries (one per interval).

###### interval (string)

Limit period. Supported values: PER_TRANSACTION, DAILY, MONTHLY, and ALL_TIME.

###### rangeAmount (integer)

Limit ceiling, in the smallest currency unit. Minimum 1.

#### authorizationControl (AuthorizationControl)

Authorization control rules. Replaced as a whole — pass the complete configuration.

##### cardActiveAt (datetime)

Card activation time. Transactions before this time are declined. ISO 8601 format.

##### cardCancelAt (datetime)

Card expiry time. Transactions after this time are declined. ISO 8601 format; must be later than cardActiveAt.

##### allowedMerchantCategories (array of string)

MCC allowlist. Only transactions within these 4-digit MCCs are permitted. Mutually exclusive with blockedMerchantCategories.

##### blockedMerchantCategories (array of string)

MCC blocklist. Transactions within these 4-digit MCCs are declined. Mutually exclusive with allowedMerchantCategories.

##### allowedAuthTimes (integer)

Maximum number of authorizations allowed for the card. Minimum 1.

##### allowedCurrencies (array of string)

Allowed transaction currency allowlist. Each item is a 3-letter ISO 4217 code.

#### metadata (object)

Merchant-defined metadata. Up to 50 keys.

## Response Parameters

#### result (Result)

See [Result](https://docs.worldfirst.com/wfdocs/api-sdk/result.md).

#### id (string)

Unique card identifier. Max 64 characters.

#### status (string)

Current card status after the update (PENDING, ACTIVE, FROZEN, FAILED, or CANCELLED).

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success. | N/A |
| CARD_NOT_FOUND | F | Card {id} not found. | Verify the `id` is correct. |
| CARD_STATUS_INVALID | F | Card status does not allow this update. | The current card status does not permit the requested change. |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify request fields against this reference. |
| USER_NO_PERMISSION | F | User does not have permission. | Retry with a user that has permission for this card. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Verify the `account-id` / `access-token` authorization. |
| PROCESS_FAIL | F | A general business failure occurred. Do not retry. | Do not retry. Contact WorldFirst support. |

## 请求头与认证

按应用已配置的认证方式设置请求头。RSA 请求使用 `Client-Id`、`Request-Time` 和 `Signature`，并在解析响应前用原文验签。代理账户按端点规则发送 `account-id` 或 `access-token`，每次请求最多使用一个。详见[通用认证说明](../../../common/README.md)。

客户端发送单次请求。调用方按本页契约校验业务参数，并负责幂等重试或异步轮询。避免记录完整请求、响应、卡号、CVV、令牌、下载链接或 RFI 材料。

## 请求 JSON 示例

```json
{
  "requestId": "req_card_update_001",
  "id": "2026061819027200120851600100****",
  "status": "FROZEN"
}
```

## 响应 JSON 示例

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "id": "2026061819027200120851600100****",
  "status": "FROZEN"
}
```

## 接入方式

按[通用接入指南](../../../common/README.md)使用所选语言的 HTTP 客户端发送本页定义的 HTTPS 请求，并按同目录的 [JSON Schema](payloads.schema.json) 核对请求和响应。
