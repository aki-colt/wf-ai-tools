import { apiOperations } from "./operations.js";
import type { Operation, OperationContracts } from "./operations.js";
import { formatJson, parseJsonObject } from "./json.js";
import { headerToken, rsaKeys, signatureHeader, signingContent, verifySignature } from "./signature.js";
import type { RsaCredentials } from "./signature.js";
import type { InquiryStatementRequest } from "./contracts/classic/statement-management/inquiry-statement-list.js";

export type ApiVersion = "classic" | "enhanced";
export type ApiAuthentication<V extends ApiVersion> = ({ mode: "rsa" } & RsaCredentials)
  | (V extends "enhanced" ? { mode: "api-key"; apiKey: string } : never);

export interface ClientOptions<V extends ApiVersion> {
  version: V;
  baseUrl: string | URL;
  authentication: ApiAuthentication<V>;
  timeoutMs?: number;
  fetch?: typeof fetch;
}

export type EnhancedAccountContext =
  | { accountId: string; accessToken?: never }
  | { accessToken: string; accountId?: never };

type VersionOperation<V extends ApiVersion> = Extract<Operation, `${V}/${string}`>;

export class WorldFirstError extends Error {
  constructor(
    readonly code: "NETWORK" | "HTTP_STATUS" | "INVALID_SIGNATURE" | "INVALID_RESPONSE",
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "WorldFirstError";
  }
}

export function httpsOrigin(value: string | URL): string {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password
    || url.pathname !== "/" || url.search || url.hash) {
    throw new TypeError("Expected an HTTPS origin");
  }
  return url.origin;
}

function statementQuery(request: InquiryStatementRequest): InquiryStatementRequest {
  const pageNumber = request.pageNumber ?? 1;
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 50) {
    throw new RangeError("Statement page number must be between 1 and 50");
  }
  const start = Date.parse(request.startTime);
  const end = Date.parse(request.endTime);
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end
    || (!request.fuzzyName?.trim() && end - start > 100 * 86_400_000)) {
    throw new RangeError("Invalid statement query time range");
  }
  return { ...request, pageNumber, pageSize: 10 };
}

export class WorldFirstClient<V extends ApiVersion> {
  readonly #version: V;
  readonly #origin: string;
  readonly #rsa: ReturnType<typeof rsaKeys> | undefined;
  readonly #apiKey: string | undefined;
  readonly #timeout: number;
  readonly #fetch: typeof fetch;

  constructor(options: ClientOptions<V>) {
    this.#version = options.version;
    this.#origin = httpsOrigin(options.baseUrl);
    this.#timeout = options.timeoutMs ?? 15_000;
    if (!Number.isSafeInteger(this.#timeout) || this.#timeout < 1 || this.#timeout > 2_147_483_647) {
      throw new TypeError("timeoutMs must be a positive timer duration");
    }
    this.#fetch = options.fetch ?? globalThis.fetch;
    if (options.authentication.mode === "api-key") {
      if (options.version !== "enhanced") throw new TypeError("API Key authentication requires Enhanced API");
      this.#apiKey = headerToken(options.authentication.apiKey, "API key");
    } else {
      this.#rsa = rsaKeys(options.authentication);
    }
  }

  async post<K extends VersionOperation<V>>(
    operation: K,
    request: OperationContracts[K]["request"],
    context?: V extends "enhanced" ? EnhancedAccountContext : never,
  ): Promise<OperationContracts[K]["response"]> {
    if (!Object.hasOwn(apiOperations, operation) || !operation.startsWith(`${this.#version}/`)) {
      throw new TypeError("Operation does not belong to the configured API version");
    }
    const path = apiOperations[operation];
    const payload = operation === "classic/statement-management/inquiry-statement-list"
      ? statementQuery(request as InquiryStatementRequest)
      : request;
    const body = formatJson(payload);
    const headers = new Headers({ "Content-Type": "application/json; charset=UTF-8" });
    if (context !== undefined) {
      if (this.#version !== "enhanced" || (context.accountId === undefined) === (context.accessToken === undefined)) {
        throw new TypeError("Specify one Enhanced API account selector");
      }
      if (context.accountId !== undefined) headers.set("Account-Id", headerToken(context.accountId, "Account ID"));
      if (context.accessToken !== undefined) headers.set("Access-Token", headerToken(context.accessToken, "Access token"));
    }
    if (this.#rsa) {
      const time = new Date().toISOString();
      headers.set("Client-Id", this.#rsa.clientId);
      headers.set("Request-Time", time);
      headers.set("Signature", signatureHeader(
        signingContent(path, this.#rsa.clientId, time, body),
        this.#rsa.privateKey, this.#rsa.keyVersion,
      ));
    }
    if (this.#apiKey) headers.set("Authorization", `Bearer ${this.#apiKey}`);

    let response: Response;
    let rawBody: string;
    try {
      const send = this.#fetch;
      response = await send(this.#origin + path, {
        method: "POST",
        headers,
        body,
        redirect: "error",
        signal: AbortSignal.timeout(this.#timeout),
      });
      rawBody = await response.text();
    } catch {
      throw new WorldFirstError("NETWORK", "WorldFirst request failed");
    }
    if (!response.ok) {
      throw new WorldFirstError("HTTP_STATUS", `WorldFirst returned HTTP ${response.status}`, response.status);
    }
    if (this.#rsa) {
      const time = response.headers.get("Response-Time");
      const signature = response.headers.get("Signature");
      if (!time || !signature || !verifySignature(
        signingContent(path, this.#rsa.clientId, time, rawBody), this.#rsa.publicKey, signature,
      )) {
        throw new WorldFirstError("INVALID_SIGNATURE", "Invalid WorldFirst response signature", response.status);
      }
    }
    try {
      return parseJsonObject(rawBody) as OperationContracts[K]["response"];
    } catch {
      throw new WorldFirstError("INVALID_RESPONSE", "Invalid WorldFirst JSON response", response.status);
    }
  }
}
