import { constants, sign, verify } from "node:crypto";
import type { KeyObject } from "node:crypto";

export interface SignedMessage {
  method: string;
  path: string;
  clientId: string;
  time: string;
  // For requests, serialize once and send the same bytes. For incoming messages,
  // read the bytes before passing them to the JSON parser.
  rawBody: Uint8Array;
}

function signingBytes(message: SignedMessage): Buffer {
  const { method, path, clientId, time, rawBody } = message;
  const prefix = Buffer.from(method.toUpperCase() + " " + path + "\n" + clientId + "." + time + ".", "utf8");
  return Buffer.concat([prefix, rawBody]);
}

export function signRsa256(message: SignedMessage, privateKey: KeyObject, keyVersion = 2): string {
  if (!Number.isSafeInteger(keyVersion) || keyVersion < 1) {
    throw new TypeError("keyVersion must be a positive integer");
  }
  const bytes = sign("sha256", signingBytes(message), {
    key: privateKey,
    padding: constants.RSA_PKCS1_PADDING,
  });
  const signature = encodeURIComponent(bytes.toString("base64"));
  return "algorithm=RSA256, keyVersion=" + keyVersion + ", signature=" + signature;
}

export function verifyRsa256(message: SignedMessage, signatureHeader: string, publicKey: KeyObject): boolean {
  const fields = signatureHeader.split(",").map((value) => value.trim());
  const algorithms = fields.filter((value) => value.startsWith("algorithm="));
  const signatures = fields.filter((value) => value.startsWith("signature="));
  if (algorithms.length !== 1 || algorithms[0] !== "algorithm=RSA256" || signatures.length !== 1) {
    return false;
  }

  try {
    const encoded = decodeURIComponent(signatures[0]!.slice("signature=".length));
    const signature = Buffer.from(encoded, "base64");
    return signature.length > 0 && signature.toString("base64") === encoded
      && verify("sha256", signingBytes(message), {
        key: publicKey,
        padding: constants.RSA_PKCS1_PADDING,
      }, signature);
  } catch {
    return false;
  }
}

// Call after verifying the notification and accepting it idempotently.
export function signWebhookAcknowledgment(
  request: Pick<SignedMessage, "method" | "path" | "clientId">,
  privateKey: KeyObject,
  responseTime = new Date().toISOString(),
  keyVersion = 2,
) {
  const body = Buffer.from(JSON.stringify({
    result: { resultStatus: "S", resultCode: "SUCCESS", resultMessage: "success" },
  }), "utf8");
  return {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
      "Response-Time": responseTime,
      Signature: signRsa256({ ...request, time: responseTime, rawBody: body }, privateKey, keyVersion),
    },
    body,
  };
}
