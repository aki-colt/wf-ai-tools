import assert from "node:assert/strict";
import { generateKeyPairSync, sign, verify } from "node:crypto";
import type { KeyObject } from "node:crypto";
import test from "node:test";
import { buildAuthorizationUrl, createWebhookHandler, WorldFirstClient, WorldFirstError } from "../dist/index.js";

const merchant = generateKeyPairSync("rsa", { modulusLength: 2048 });
const platform = generateKeyPairSync("rsa", { modulusLength: 2048 });
const clientId = "example-client";
const baseUrl = "https://worldfirst.example";
const time = "2026-12-01T12:00:00.000Z";

function signMessage(key: KeyObject, path: string, timestamp: string, body: string): string {
  const bytes = Buffer.from(`POST ${path}\n${clientId}.${timestamp}.${body}`);
  return `algorithm=RSA256, keyVersion=2, signature=${encodeURIComponent(sign("RSA-SHA256", bytes, key).toString("base64"))}`;
}

function assertSignature(key: KeyObject, path: string, timestamp: string, body: string, header: string) {
  const value = header.split("signature=")[1]!;
  const bytes = Buffer.from(`POST ${path}\n${clientId}.${timestamp}.${body}`);
  assert(verify("RSA-SHA256", bytes, key, Buffer.from(decodeURIComponent(value), "base64")));
}

const rsa = {
  mode: "rsa",
  clientId,
  privateKey: merchant.privateKey,
  worldFirstPublicKey: platform.publicKey,
} as const;

test("Classic signs the exact JSON request and verifies the response before returning it", async () => {
  const path = "/amsin/api/v1/business/account/inquiryStatementList";
  const raw = '{"result":{"resultStatus":"S","resultCode":"SUCCESS"}}';
  const timeRange = { startTime: "2026-10-01T00:00:00Z", endTime: "2026-11-01T00:00:00Z" };
  const client = new WorldFirstClient({
    version: "classic",
    baseUrl,
    authentication: rsa,
    fetch: async (url, init) => {
      assert.equal(url, baseUrl + path);
      assert.equal(init?.method, "POST");
      assert.equal(init?.redirect, "error");
      const headers = new Headers(init?.headers);
      const body = String(init?.body);
      assert.deepEqual(JSON.parse(body), { ...timeRange, pageNumber: 1, pageSize: 10 });
      assertSignature(merchant.publicKey, path, headers.get("Request-Time")!, body, headers.get("Signature")!);
      return new Response(raw, {
        headers: { "Response-Time": time, Signature: signMessage(platform.privateKey, path, time, raw) },
      });
    },
  });
  assert.equal((await client.post("classic/statement-management/inquiry-statement-list", timeRange)).result.resultStatus, "S");
  await assert.rejects(client.post("classic/statement-management/inquiry-statement-list", { ...timeRange, pageNumber: 51 }), RangeError);
});

test("RSA fails closed on unsigned and modified responses", async () => {
  const path = "/api/open/v1/balances/query";
  const headers = { "Response-Time": time, Signature: signMessage(platform.privateKey, path, time, "{}") };
  for (const response of [new Response("{}"), new Response('{"modified":true}', { headers })]) {
    const client = new WorldFirstClient({
      version: "enhanced", baseUrl, authentication: rsa, fetch: async () => response,
    });
    await assert.rejects(client.post("enhanced/accounts/balance/query-balance", {}), (error) => (
      error instanceof WorldFirstError && error.code === "INVALID_SIGNATURE"
    ));
  }
});

test("Enhanced API Key and account contexts stay in headers; large monetary integers round-trip", async () => {
  const value = 9007199254740993n;
  const client = new WorldFirstClient({
    version: "enhanced",
    baseUrl,
    authentication: { mode: "api-key", apiKey: "example-token" },
    fetch: async (_url, init) => {
      const headers = new Headers(init?.headers);
      assert.equal(headers.get("Authorization"), "Bearer example-token");
      assert.equal(headers.get("Access-Token"), "example-account-context");
      assert.equal(headers.get("Signature"), null);
      assert.match(String(init?.body), /"value":9007199254740993/);
      assert.doesNotMatch(String(init?.body), /example-token|example-account-context/);
      return new Response('{"result":{"resultStatus":"S","resultCode":"SUCCESS"},"payoutAmount":{"currency":"USD","value":9007199254740993}}');
    },
  });
  const response = await client.post("enhanced/payouts/payouts/create-a-payout", {
    requestId: "example-request",
    beneficiary: { beneficiaryId: "example-beneficiary" },
    payoutAmount: { currency: "USD", value },
    purposeCode: "GDS",
  }, { accessToken: "example-account-context" });
  assert.equal(response.payoutAmount?.value, value);
});

test("notification processors receive only verified events and acknowledge with an RSA signature", async () => {
  const path = "/webhooks/worldfirst";
  const payload = '{"fundingId":"test-event"}';
  const events: string[] = [];
  const handle = createWebhookHandler({
    ...rsa,
    operation: "classic/account-management/notify-vostro",
    path,
    process: (event) => { events.push(event.fundingId); },
  });
  const headers = { "Client-Id": clientId, "Request-Time": time, Signature: signMessage(platform.privateKey, path, time, payload) };
  const request = (body: string) => new Request(baseUrl + path, { method: "POST", headers, body });
  assert.equal((await handle(request("{}"))).status, 400);
  assert.deepEqual(events, []);
  const acknowledgment = await handle(request(payload));
  assert.equal(acknowledgment.status, 200);
  assert.deepEqual(events, ["test-event"]);
  const raw = await acknowledgment.text();
  assertSignature(merchant.publicKey, path, acknowledgment.headers.get("Response-Time")!, raw, acknowledgment.headers.get("Signature")!);
  assert.equal(JSON.parse(raw).result.resultCode, "SUCCESS");
});

test("OAuth builds a browser URL without making a request", () => {
  const url = buildAuthorizationUrl(baseUrl, {
    clientId,
    redirectUri: "https://merchant.example/callback?source=wf",
    scope: "payouts:write accounts:read",
    state: "example-state",
    referenceAccountId: "example-account",
  });
  assert.equal(url.pathname, "/api/open/v1/oauth/authorize");
  assert.equal(url.searchParams.get("redirectUri"), "https://merchant.example/callback?source=wf");
  assert.match(url.search, /scope=payouts%3Awrite%20accounts%3Aread/);
});
