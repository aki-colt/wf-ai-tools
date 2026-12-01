# Classic API Integration

Use the selected project's HTTP, JSON, and cryptography libraries. Get the HTTPS origin, client ID, merchant private key, and WorldFirst public key from that environment's configuration.

## Payload schemas

Each Classic endpoint guide has a sibling `payloads.schema.json`. The root validates the request and `#/$defs/response` identifies the response. For notifications, these describe the incoming event and the acknowledgment. Keep each schema's relative paths when resolving references to the [common data types](payloads.schema.json). Use the endpoint guide and its Classic documentation link for scenario-specific requirements, status transitions, and error handling.

## RSA256 signing

1. Serialize the request body as UTF-8 JSON once. Use the uppercase HTTP method, endpoint path without the origin, application client ID, and ISO 8601 timestamp.
2. Form the bytes as `UTF8(method + " " + path + "\n" + clientId + "." + requestTime + ".") + rawBodyBytes`.
3. Sign with the merchant private key using SHA-256 and RSA PKCS#1 v1.5. Base64-encode the signature bytes, then URL-encode the Base64 string.
4. Send the same body bytes over HTTPS with `Content-Type: application/json; charset=UTF-8`, `Client-Id`, `Request-Time`, and `Signature: algorithm=RSA256, keyVersion=2, signature=<encoded-signature>`. Follow the endpoint guide for any additional headers.
5. For a signed API response, use the original method and path, the client ID, the exact `Response-Time` value, and the raw response body. Extract `signature`, URL-decode and Base64-decode it, and verify with the WorldFirst public key before parsing or using the business result.

## Webhook integration

1. Receive the notification at the registered callback path. Read the original request bytes and verify with the WorldFirst public key using the callback method and path, `Client-Id`, and `Request-Time`.
2. After verification, parse the event and persist deduplication using the business key specified by the endpoint. Acknowledge once the event has been durably accepted, including verified duplicates.
3. Use the endpoint's acknowledgment schema. Sign the outgoing JSON bytes with the merchant private key using the callback method and path, client ID, and acknowledgment `Response-Time`. Return those bytes with `Response-Time` and `Signature`.

The npm installer includes the shared TypeScript RSA example at `references/common/rsa-example.ts`. It shows the conversion to signing bytes, signature verification, and signed acknowledgment. The repository source is `examples/rsa.ts`.

## Result

Common response result object used by all WF API responses.

| Field | Type | Description |
|-------|------|-------------|
| `resultStatus` | `String` | `S`=Success, `F`=Failure, `U`=Unknown (retryable) |
| `resultCode` | `String` | Error code string |
| `resultMessage` | `String` | Human-readable description |

Use the endpoint guide's error table for business results. Handle transport, HTTP, and signature failures separately. Keep the same idempotency key and body when retrying a write.
