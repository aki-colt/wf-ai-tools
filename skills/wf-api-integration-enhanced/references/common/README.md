# Enhanced API integration guide

Use the target project's existing HTTP, JSON, and cryptography libraries. Choose the HTTPS gateway, authentication mode, and credential source configured for the application. Configure sandbox and production separately.

## Request and response contracts

Each endpoint's `GUIDE.md` has an adjacent `payloads.schema.json`. The root validates requests and `#/$defs/response` describes responses. For OAuth authorization, these schemas describe authorization and callback query parameters. Preserve relative paths when resolving [common data types](payloads.schema.json).

Confirm scenario rules and error codes in the [WorldFirst official documentation index](https://docs.worldfirst.com/llms.txt). The [Enhanced webhook schema](../webhooks/payloads.schema.json) defines the notification envelope and success acknowledgment. See the [official webhook documentation](https://docs.worldfirst.com/wfdocs/api-sdk/listen_for_webhook_events.md) for event-specific fields.

## HTTP requests and authentication

- API Key applications send `Authorization: Bearer <API_KEY>` and receive responses over HTTPS. Verify webhook notifications using the application's Webhook Secret.
- RSA applications set `Client-Id`, `Request-Time`, and `Signature` as described below. Verify signed responses before parsing them. Use `Content-Type: application/json; charset=UTF-8` when sending a JSON body.
- For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. OAuth endpoints require neither header. See the [official authentication documentation](https://docs.worldfirst.com/wfdocs/api-sdk/authentication.md) for exceptions such as Connected Accounts.
- [OAuth authorization](../authorization/oauth2/authorize/GUIDE.md) uses a browser redirect. Build the authorization URL with query parameters, store a randomly generated `state`, and verify it in the callback.

## API results

After a successful HTTP exchange and any required signature verification, read `result.resultStatus` first. Use `result.resultCode` for programmatic handling. Treat `result.resultMessage` as human-readable text.

| `resultStatus` | Handling |
|---|---|
| `S` | The request succeeded and `resultCode` is `SUCCESS`. For asynchronous operations, read the resource-level `status` and use the documented query or webhook to confirm the outcome. |
| `F` | The request failed. Handle the specific `resultCode` and correct the cause before retrying. |
| `U` | The outcome is unknown. Query the resource if its identifier is available, or follow the endpoint's rules for retrying the same request. For an idempotent write, reuse the original `requestId` and payload. |

Keep HTTP, network, and signature verification failures distinct from a verified API result. See [WorldFirst Result](https://docs.worldfirst.com/wfdocs/api-sdk/result).

## Common data types

The following data structures are shared across modules. See [WorldFirst API data types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types).

### Amount

An amount uses an integer number of minor currency units to avoid floating-point precision issues.

| Field | Type | Description |
|------|------|------|
| `currency` | String | Three-letter ISO 4217 currency code, such as `USD`. Use `CNH` for offshore Chinese yuan. |
| `value` | Integer | Integer amount in minor currency units. Both USD 10.00 and JPY 1000 have a `value` of 1000 in their respective currencies. |

```json
{"currency": "USD", "value": 10000}
```

### Address

All fields are optional. This object is shared by modules such as Payout, Beneficiary, and Account.

| Field | Type | Description |
|------|------|------|
| `region` | String | Two-letter ISO 3166-1 country or region code, such as `HK`. |
| `state` | String | State or province, such as `California`. |
| `city` | String | City, such as `Hong Kong`. |
| `address1` | String | First address line, such as `Central, Hong Kong`. |
| `address2` | String | Second address line, such as `Suite 1234`. |
| `zipCode` | String | Postal code, such as `000000`. |

### UserName

Shared name object that supports individual name components and a combined full name.

| Field | Type | Description |
|------|------|------|
| `firstName` | String | Given name, such as `San`. |
| `middleName` | String | Middle name, such as `Ming`. |
| `lastName` | String | Family name, such as `Zhang`. |
| `fullName` | String | Full name, such as `Zhang San`. |

### Field formats

These basic field formats are used across the API.

| Field | Type | Format | Example |
|------|------|------|------|
| `region` | String | Two-letter ISO 3166-1 country or region code | `HK` |
| `currency` | String | Three-letter ISO 4217 currency code | `USD` |
| `date` | String | `YYYY-MM-DD` | `2025-06-01` |
| `timestamp` | String | `YYYY-MM-DDTHH:mm:ssZ` (ISO 8601) | `2025-06-01T10:30:00Z` |

## RSA signing and verification

### Signing

1. **Build the signing string.**

   ```
   {HTTP-Method} {Request-URL-Endpoint}\n{Client-Id}.{Request-Time}.{Request-Body}
   ```

   Example

   ```
   POST /api/open/v1/payouts/create
   YOUR_CLIENT_ID.2026-07-07T10:00:00+08:00.{"param":"value"}
   ```

2. Sign with the merchant private key using SHA-256 and RSA PKCS#1 v1.5. Encode the prefix as UTF-8, append the original body bytes, and transmit the same bytes covered by the signature.
3. Base64-encode the signature bytes, then URL-encode the Base64 text using UTF-8.
4. **Set the request header.**

   ```
   Signature: algorithm=RSA256, keyVersion=2, signature={urlEncodedBase64}
   ```

### Signature verification

1. Extract the `signature=` value from the response `Signature` header.
2. URL-decode and Base64-decode the value to recover the signature bytes.
3. Reconstruct the signed content from the original request method, path, and client ID, the exact `Response-Time` value, and the raw response bytes.
4. Verify the signature with the WorldFirst public key using `SHA256withRSA`.

### Request-Time format

Use ISO 8601, for example `2026-07-07T10:00:00+08:00`.

### Key formats

- **Private key** in PKCS#8 format (`-----BEGIN PRIVATE KEY-----`).
- **Public key** in X.509 format (`-----BEGIN PUBLIC KEY-----`).

## Webhook verification and acknowledgment

1. Read the raw request body and `request-time`. Verify the signature before parsing JSON or running business logic.
2. For RSA, use the WorldFirst public key and the callback method, path, `Client-Id`, `Request-Time`, and original body.
3. For API Key, check the accepted time window for `request-time` and require `algorithm=HMAC256`. Use the complete Webhook Secret encoded as UTF-8 to compute the lowercase hexadecimal value of `HMAC-SHA256(UTF8(request-time + ".") + rawBodyBytes)`. Compare against `signature` in constant time. During secret rotation, `previousSignature` can also match.
4. Persist deduplication by event `id` and return HTTP 200 with a success acknowledgment once the event has been durably accepted. For RSA, sign the acknowledgment with the merchant private key, callback path, `Response-Time`, and raw acknowledgment body. API Key applications return the acknowledgment directly. See the [official webhook documentation](https://docs.worldfirst.com/wfdocs/api-sdk/listen_for_webhook_events.md).

The npm installer puts the shared TypeScript RSA example at `references/common/rsa-example.ts`. The example covers request signing, raw-byte verification, and signing webhook acknowledgments. Its repository source is `examples/rsa.ts`.

## Integration checks

- Check fields and enums against the endpoint's JSON Schema and scenario rules against its `GUIDE.md`. Use integer minor currency units and preserve integer precision when serializing and parsing amounts.
- Assign a unique `requestId` to each new operation on endpoints that use it as an idempotency key. Reuse it for retries of that operation. Confirm asynchronous outcomes by query or notification.
- Run the target project's build, static checks, or relevant tests. Manage sandbox and production credentials separately. Avoid logging sensitive responses.
