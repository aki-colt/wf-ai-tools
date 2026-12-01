# Classic API TypeScript Integration

Install `wf-ai-tools` as a dependency in the TypeScript project. The client uses the Node.js HTTP and crypto APIs. Construct one client per application and environment.

```ts
import { readFile } from "node:fs/promises";
import { WorldFirstClient } from "wf-ai-tools";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing configuration: ${name}`);
  return value;
}

const credentials = {
  clientId: required("WF_CLIENT_ID"),
  privateKey: await readFile(required("WF_PRIVATE_KEY_PATH")),
  worldFirstPublicKey: await readFile(required("WF_PUBLIC_KEY_PATH")),
};

const client = new WorldFirstClient({
  version: "classic",
  baseUrl: required("WF_BASE_URL"),
  authentication: { mode: "rsa", ...credentials },
});

const response = await client.post("classic/account-management/inquiry-balance", {});
if (response.result.resultStatus !== "S") {
  throw new Error(`WorldFirst balance inquiry failed: ${response.result.resultCode}`);
}
```

## RSA256 signing

The signed data consists of the method and endpoint path, followed by a newline and the client ID, timestamp and JSON body separated by dots. A response uses `Response-Time` and its raw response body. The SDK verifies every successful RSA HTTP response before parsing it.

## Webhook integration

Use `createWebhookHandler` with the operation key in the endpoint guide and the registered callback path. Pass the original request to the handler before any body middleware reads it. The handler validates the signature, calls the application processor and signs the success acknowledgment. Persist deduplication using the business key described in the endpoint guide, and acknowledge after the event has been durably accepted.

```ts
import { createWebhookHandler } from "wf-ai-tools";

const handle = createWebhookHandler({
  ...credentials,
  operation: "classic/transfer/notify-transfer",
  path: "/webhooks/worldfirst/transfer",
  process: async (event) => {
    await acceptTransferEventOnce(event);
  },
});
```

## Result

Common response result object used by all WF API responses.

| Field | Type | Description |
|-------|------|-------------|
| `resultStatus` | `String` | `S`=Success, `F`=Failure, `U`=Unknown (retryable) |
| `resultCode` | `String` | Error code string |
| `resultMessage` | `String` | Human-readable description |

Use the endpoint guide's error table for business results. Transport, HTTP and signature errors use `WorldFirstError`. Keep the same idempotency key and body when retrying a write.
