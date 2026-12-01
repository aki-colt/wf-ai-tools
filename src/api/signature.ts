import { createPrivateKey, createPublicKey, sign, verify } from "node:crypto";
import type { KeyObject } from "node:crypto";

export type RsaKey = string | Buffer | KeyObject;

export interface RsaCredentials {
  clientId: string;
  privateKey: RsaKey;
  worldFirstPublicKey: RsaKey;
  keyVersion?: number;
}

export function headerToken(value: string, label: string): string {
  if (!/^[\x21-\x7e]+$/.test(value)) {
    throw new TypeError(`${label} must be a nonempty ASCII header value`);
  }
  return value;
}

export function rsaKeys(credentials: RsaCredentials) {
  const clientId = headerToken(credentials.clientId, "Client ID");
  const privateKey = typeof credentials.privateKey === "object" && !Buffer.isBuffer(credentials.privateKey)
    ? credentials.privateKey
    : createPrivateKey(credentials.privateKey);
  const publicKey = typeof credentials.worldFirstPublicKey === "object" && !Buffer.isBuffer(credentials.worldFirstPublicKey)
    ? credentials.worldFirstPublicKey
    : createPublicKey(credentials.worldFirstPublicKey);
  if (privateKey.type !== "private" || publicKey.type !== "public"
    || privateKey.asymmetricKeyType !== "rsa" || publicKey.asymmetricKeyType !== "rsa") {
    throw new TypeError("RSA private key and WorldFirst RSA public key are required");
  }
  const keyVersion = credentials.keyVersion ?? 2;
  if (!Number.isSafeInteger(keyVersion) || keyVersion < 1) {
    throw new TypeError("RSA key version must be a positive integer");
  }
  return { clientId, privateKey, publicKey, keyVersion };
}

export function signingContent(path: string, clientId: string, time: string, body: string): string {
  return `POST ${path}\n${clientId}.${time}.${body}`;
}

export function signatureHeader(content: string, key: KeyObject, version: number): string {
  const signature = encodeURIComponent(sign("RSA-SHA256", Buffer.from(content), key).toString("base64"));
  return `algorithm=RSA256, keyVersion=${version}, signature=${signature}`;
}

export function verifySignature(content: string, key: KeyObject, header: string): boolean {
  const parameters = header.split(",").map((part) => part.trim());
  if (parameters.filter((part) => part.startsWith("algorithm=")).length !== 1
    || !parameters.includes("algorithm=RSA256")) {
    return false;
  }
  const signatures = parameters.filter((part) => part.startsWith("signature="));
  if (signatures.length !== 1) return false;

  try {
    const encoded = decodeURIComponent(signatures[0]!.slice("signature=".length));
    const signature = Buffer.from(encoded, "base64");
    return signature.length > 0 && signature.toString("base64") === encoded
      && verify("RSA-SHA256", Buffer.from(content), key, signature);
  } catch {
    return false;
  }
}
