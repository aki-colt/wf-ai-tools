# Delete a Cardholder integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Permanently delete a cardholder who has no linked cards. The deletion is irreversible. The response contains only the result, and `resultStatus=S` confirms success.

## Official documentation

- [delete_a_cardholder official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_cardholder)

## Endpoint

`POST /api/open/v1/issuing/cardholders/delete`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Client-Id` | Yes | WF client identifier |
| `Request-Time` | Yes | ISO 8601, e.g. `2024-01-15T08:00:00+08:00` |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>` |

## Request parameters

### Request example

```json
{
  "id": "ch_abc123xyz"
}
```

## Response parameters

### Response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultMessage": "success",
    "resultStatus": "S"
  }
}
```

## Error codes

| resultCode | resultStatus | Description | Troubleshooting |
|------------|--------------|------|-----------------|
| `SUCCESS` | S | Delete Success | Caldholdr deleted |
| `PARAM_ILLEGAL` | F | Invalid parameters | Confirmed `id` already loaded and formatted correctly |
| `CARDHOLDER_NOT_EXIST` | F | Caldholdr does not exist | ID Error or deleted, can be confirmed by List Cardholds |
| `CARDHOLDER_HAS_ASSOCIATED_CARD` | F | Cardholdr still has a card connection, cannot be deleted | Cancel or untie all the card in the name of the cardholdr, and try to delete it again. |
| `AUTHORIZATION_NOT_EXIST` | F | Authorization does not exist | Confirm `account-id` / `access-token` validity of authorization relationship before retry |
| `USER_NOT_EXIST` | F | User does not exist | Try again using the correct user information |
| `UNKNOWN_EXCEPTION` | F | Unknown error | **Query a Cardholdr to confirm whether deletion is effective or not before deciding whether to try again**. If the problem continues to be connected WorldFirst supports |

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
