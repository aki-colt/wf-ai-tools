import assert from "node:assert/strict";
import { generateKeyPairSync, sign, verify } from "node:crypto";
import test from "node:test";
import { signRsa256, signWebhookAcknowledgment, verifyRsa256 } from "../examples/rsa.ts";

const merchant = generateKeyPairSync("rsa", { modulusLength: 2048 });
const worldFirst = generateKeyPairSync("rsa", { modulusLength: 2048 });
const endpoint = "/api/open/v1/balances/query";
const clientId = "test-client";
const requestTime = "2026-12-01T12:00:00.000Z";
const responseTime = "2026-12-01T12:00:00.100Z";

function signatureBytes(header: string): Buffer {
  const value = header.split("signature=")[1]!;
  return Buffer.from(decodeURIComponent(value), "base64");
}

test("the outgoing request signature covers the exact body bytes", () => {
  const rawBody = Buffer.from('{\n  "note": "付款", "value": 1000\n}\n');
  const header = signRsa256({ method: "post", path: endpoint, clientId, time: requestTime, rawBody },
    merchant.privateKey);
  const expected = Buffer.concat([
    Buffer.from("POST /api/open/v1/balances/query\ntest-client.2026-12-01T12:00:00.000Z."),
    rawBody,
  ]);
  assert(header.startsWith("algorithm=RSA256, keyVersion=2, signature="));
  assert(verify("RSA-SHA256", expected, merchant.publicKey, signatureBytes(header)));
});

test("response verification rejects altered bytes, timestamps, and malformed signatures", () => {
  const rawBody = Buffer.from('{"result": {"resultStatus":"S"}}');
  const message = { method: "POST", path: endpoint, clientId, time: responseTime, rawBody };
  const signedBytes = Buffer.concat([
    Buffer.from("POST /api/open/v1/balances/query\ntest-client.2026-12-01T12:00:00.100Z."),
    rawBody,
  ]);
  const signed = sign("RSA-SHA256", signedBytes, worldFirst.privateKey).toString("base64");
  const header = "algorithm=RSA256,keyVersion=2,signature=" + encodeURIComponent(signed);

  assert(verifyRsa256(message, header, worldFirst.publicKey));
  assert(!verifyRsa256(message, header, merchant.publicKey));
  assert(!verifyRsa256({ ...message, time: requestTime }, header, worldFirst.publicKey));
  assert(!verifyRsa256({ ...message, rawBody: Buffer.from('{"result":{"resultStatus":"S"}}') },
    header, worldFirst.publicKey));
  assert(!verifyRsa256(message, "algorithm=RSA256,signature=%ZZ", worldFirst.publicKey));
  assert(!verifyRsa256(message, header + ",signature=duplicate", worldFirst.publicKey));
});

test("the webhook acknowledgment signs the outgoing bytes with the merchant key", () => {
  const request = { method: "POST", path: "/webhooks/worldfirst", clientId };
  const delivery = { ...request, time: requestTime, rawBody: Buffer.from('{"id":"test-event"}') };
  const notificationSignature = signRsa256(delivery, worldFirst.privateKey);
  assert(verifyRsa256(delivery, notificationSignature, worldFirst.publicKey));

  const ack = signWebhookAcknowledgment(request, merchant.privateKey, responseTime);
  assert.equal(ack.status, 200);
  assert.equal(ack.headers["Response-Time"], responseTime);
  assert.equal(JSON.parse(ack.body.toString("utf8")).result.resultCode, "SUCCESS");
  const signedBytes = Buffer.concat([
    Buffer.from("POST /webhooks/worldfirst\ntest-client.2026-12-01T12:00:00.100Z."),
    ack.body,
  ]);
  assert(verify("RSA-SHA256", signedBytes, merchant.publicKey, signatureBytes(ack.headers.Signature)));
});
