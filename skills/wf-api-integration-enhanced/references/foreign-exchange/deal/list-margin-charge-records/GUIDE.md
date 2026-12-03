# List Margin Charge Records integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

List forward-deal margin calls with cursor pagination. Filter by deal ID, margin scenario, status, and creation time range. Use the records to track margin holds, top-ups, and releases.

## Official documentation

- [list_margin_charge_records official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/list_margin_charge_records)
- Embrace value (`MarginScene`, `MarginAction`, `MarginChargeStatus`, `MarginCancelReason`) see [Deal Overview](https://docs.worldfirst.com/wfdocs/api-sdk/deal_overview)

## Endpoint

`POST /api/open/v1/fx/deals/listMarginChargeRecords`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2026-04-02T04:10:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Cursor pagination

- **Initial request**: No transmission `cursor`, API returns `nextCursor`
- **Follow-up request**: Send the last response to `nextCursor` as `cursor`
- **Last Page**: `nextCursor` is `null`, meaning no more data
- **Time frame**: The maximum span between `fromCreatedAt` and `toCreatedAt` is 31 days, and the excess query needs to be reduced in time window batches

### Request example

```json
{
  "limit": 10,
  "dealId": "DEAL20260402001",
  "scene": "INITIAL_MARGIN"
}
```

> Examples of follow-up requests with cursor:

```json
{
  "limit": 10,
  "cursor": "eyJjcmVhdGVkQXQiOiIyMDI2LTA0LTAyVDA0OjEwOjAwIn0=",
  "dealId": "DEAL20260402001",
  "scene": "INITIAL_MARGIN"
}
```

## Response parameters

### MarginChargeRecord Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identification of bond recovery records |
| `dealId` | string | Associated transaction ID |
| `scene` | string | Guaranteed gold scene (MarginScene list, e.g. `INITIAL_MARGIN`) |
| `action` | string | Bond action type (MarginAction list, e.g. `FREEZE`) |
| `status` | string | Guarantee recovery status (e.g. MarginChargeStatus) |
| `cancelReason` | string | Cancel Reason ((MarginCancelReason list), `status` returns when CANCELLED |
| `amount` | Amount | Amount of guarantee |
| `dueAt` | datetime | Guarantee payment deadline, return when applicable |
| `closeOutAt` | datetime | Force silo trigger time to trigger return on force level |
| `succeededAt` | datetime | Completion time, `status` returns when SUCCESS |
| `failedAt` | datetime | Recovery failure time, return when recovery fails |
| `cancelledAt` | datetime | Cancel time, return when `status` is CANCELLED |
| `closedOutAt` | datetime | Force silo completion time, return when `status` is CLOSED_OUT |
| `createdAt` | datetime | Record creation time (in ISO 8601 format) |

### Amount Object

| Field | Type | Description |
|-------|------|-------------|
| `currency` | string | Currency code (ISO-4217) |
| `value` | integer | Amount value, MINOR CURRENcy unit (e.g. USD 25.00  value = 2,500) |

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  },
  "items": [
    {
      "id": "MARGIN20260402001",
      "dealId": "DEAL20260402001",
      "scene": "INITIAL_MARGIN",
      "action": "FREEZE",
      "status": "SUCCESS",
      "amount": { "currency": "USD", "value": 2500 },
      "succeededAt": "2026-04-02T04:30:00Z",
      "createdAt": "2026-04-02T04:10:00Z"
    }
  ]
}
```

## Error codes

The official contract currently lists only `SUCCESS`, and the remaining result code follows the WF Universal Error Code (`resultStatus` is `F`/ `U`).
The following table lists the client `WfErrorCode` defined generic numbers that this interface may have been killed (non-contractual item by item, for reference only):

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Query succeeded | — |
| `PARAM_ILLEGAL` | F | Invalid parameters | Check if `limit` is in between 1-100, the time parameter is valid ISO 8601 formatted and does not exceed 31 days |
| `INVALID_CURSOR` | F | Cursor invalid or expired | Remove `cursor` Retrieve from page one |
| `AUTHORIZATION_NOT_EXIST` | F | Delegation does not exist | Ensure that API Key has FX transactional privileges |
| `USER_NOT_EXIST` | F | User does not exist | Validate API certificates and business accounts |
| `UNKNOWN_EXCEPTION` | U | Unknown error, retry | Carry transaction ID and time retry, if continuing contact with technical support |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
