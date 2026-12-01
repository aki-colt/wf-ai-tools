import { formatJson, parseJsonObject } from "./json.js";
import { webhookOperations } from "./operations.js";
import type { WebhookContracts, WebhookOperation } from "./operations.js";
import { rsaKeys, signatureHeader, signingContent, verifySignature } from "./signature.js";
import type { RsaCredentials } from "./signature.js";

export interface WebhookOptions<K extends WebhookOperation> extends RsaCredentials {
  operation: K;
  path: string;
  /** Persist idempotency using the business key from the operation's guide. */
  process: (payload: WebhookContracts[K]["request"]) => void | Promise<void>;
}

export function createWebhookHandler<K extends WebhookOperation>(options: WebhookOptions<K>) {
  if (!webhookOperations.includes(options.operation)) {
    throw new TypeError("Unknown WorldFirst webhook operation");
  }
  const { path, process } = options;
  if (!/^\/(?!\/)[^\s#?\\]*$/.test(path)) {
    throw new TypeError("Expected the WorldFirst webhook path");
  }
  const { clientId, privateKey, publicKey, keyVersion } = rsaKeys(options);

  return async (request: Request): Promise<Response> => {
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
    if (new URL(request.url).pathname !== path) return new Response(null, { status: 404 });

    const signature = request.headers.get("Signature");
    const requestTime = request.headers.get("Request-Time");
    if (!signature || !requestTime || request.headers.get("Client-Id") !== clientId) {
      return new Response(null, { status: 400 });
    }
    let payload: WebhookContracts[K]["request"];
    try {
      const rawBody = await request.text();
      if (!verifySignature(signingContent(path, clientId, requestTime, rawBody), publicKey, signature)) {
        return new Response(null, { status: 400 });
      }
      payload = parseJsonObject(rawBody) as WebhookContracts[K]["request"];
    } catch {
      return new Response(null, { status: 400 });
    }

    await process(payload);
    const body = formatJson({ result: { resultCode: "SUCCESS", resultStatus: "S", resultMessage: "Success" } });
    const responseTime = new Date().toISOString();
    return new Response(body, {
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "Response-Time": responseTime,
        "Signature": signatureHeader(signingContent(path, clientId, responseTime, body), privateKey, keyVersion),
      },
    });
  };
}
