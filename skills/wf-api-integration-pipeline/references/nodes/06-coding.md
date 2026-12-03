# Step 6 · Implement the integration

> Corresponds to Harness step `coding` (kill: wf-coding, interface knowledge from wf-api-integration-enhanced).

**Goal.** Generate production-grade WorldFirst integration code in the customer's project using the system design.
**Completion criteria.** The code is generated, post-generation checks including compilation pass, and all added or modified files are listed for the customer.

The customer consents to writing code when they enter this step. Before writing, summarize what will be generated and where in the project. Do not generate test code, commit, or push on the customer's behalf.

## Fetch API definitions

Fetch fields, parameters, enums, and error codes at runtime from the official WorldFirst documentation. Appending `.md` to an endpoint page URL returns Markdown. Use only the current official definitions for field details.

1. **Identify the endpoint.** Read `requestMethod` and `url` in `integratedInterfaces` from `app overview`, for example `POST /api/open/v1/globalAccounts/create`.
2. **Locate the documentation.** Use the first matching source below.
   - Run `worldfirst app catalog --json` and find `docUrl` by endpoint `url`. For an endpoint page under `https://docs.worldfirst.com/wfdocs/api-sdk/<slug>`, append `.md`.
   - If `docUrl` is missing or points to the homepage or an `*_overview` page, use `https://docs.worldfirst.com/llms.txt` to find candidate API SDK `.md` pages by interface name and check them.
3. **Verify the match.** The `METHOD /api/open/v1/...` on the document's Definition line must exactly match the target endpoint.
4. **Load common documentation when needed.** Use `https://docs.worldfirst.com/wfdocs/api-sdk/authentication.md` for authentication, `https://docs.worldfirst.com/wfdocs/api-sdk/listen_for_webhook_events.md` and `https://docs.worldfirst.com/wfdocs/api-sdk/webhooks.md` for webhooks, and the Data Types and Result pages in `llms.txt`.
5. **Handle lookup failures.** Tell the customer which current endpoint definition could not be obtained and stop generating code for that endpoint. Never invent fields, parameters, or error codes from memory, older templates, or guesses.

## Step 1 · Prepare

1. Read `docs/wf-system-analysis.md` and `integration.environment`, `integration.keyManagement`, and `authMethod` from the progress file. Use the customer's requested language or the target module's recorded language. Ask the customer to choose if neither determines a language.
2. Fetch the endpoint and common `.md` documentation as described above.
3. Choose the target code location in this order.
   1. Path specified by the customer.
   2. Existing WorldFirst HTTP or payment integration module, reusing its wrappers.
   3. Gateway or external-client directory under the target language and project conventions.
   4. In a multi-module project, use the module responsible for external calls, such as infrastructure or gateway. Keep integration code out of app and trigger modules.
   5. Ask the customer to choose if the appropriate location is still unclear.
4. Reuse equivalent dependencies already in the project, such as HTTP and JSON libraries. Add only missing dependencies and keep existing versions and libraries.

## Step 2 · Generate code

**Shared infrastructure**. Reuse existing components and define each new component only once.

| Component | API_KEY application | RSA application |
|---|---|---|
| Configuration | Client ID, gateway URL, and timeout. Load the API key and Webhook Secret as specified in the system design. | Client ID, gateway URL, and timeout. Load the merchant private key and platform public key as specified in the system design. |
| HTTP client | HTTPS and JSON with `Authorization: Bearer <API-KEY>`. Omit `Client-Id`, `Request-Time`, and `Signature`. | HTTPS and JSON. Sign requests with SHA256withRSA and send `Client-Id`, `Request-Time`, and `Signature`. Verify every RSA response signature and throw an exception on failure. |
| Webhook verification | HMAC-SHA256 with the Webhook Secret. Check `request-time` tolerance and compare `signature` and `previousSignature` in constant time. | Verify notifications with the platform public key and sign acknowledgments as documented. |
| Common models | Result, error codes, and exceptions, plus shared types such as Amount, Address, and UserName. | Same shared models. |

Reuse the existing HTTP, JSON, and cryptography libraries in accordance with `authentication.md`. If Enhanced Skill is installed, use its shared RSA example to check raw-byte signing and verification.

**Per-endpoint code**. For each integrated endpoint, generate a service method and request, response, and domain models. Take field names, types, requiredness, and enum values from its current official `.md` documentation. Append new error codes to existing definitions.

**Webhook endpoint**. Verify against the raw body before parsing. Reject failures and log an alert. Deduplicate by event `id`, acknowledge duplicates successfully, and dispatch by `event`. After processing, return HTTP 200 with `{"result":{"resultStatus":"S","resultCode":"SUCCESS","resultMessage":"success"}}`. Use the path in the subscribed webhook URL.

**Configuration and credentials**. Follow project conventions, including variable names in `.env.example`. Load credentials as specified in the system design, from environment variables, an external file, KMS, or a configuration service. For full integration, implement the agreed provider using its SDK. For a provider skeleton, mark unfinished work with TODO comments. Never hard-code credential values or absolute credential file paths. Add external credential files to `.gitignore`.

**Framework integration**. Wire the client into the existing configuration and dependency injection. Read the raw webhook body using the framework's conventions.

**Security**. Use a unique `requestId` for each financial write. Confirm the financial outcome by query or notification. Keep credentials, configuration objects, and complete response bodies out of logs.

## Step 3 · Check generated code

1. Compare every generated model against current `.md` Request and Response Parameters for the field count, names, types, requiredness, and enum values. Correct and recheck mismatches.
2. Run the project's existing build, static checks, or relevant tests. Report any checks blocked by unavailable dependency downloads.
3. Verify package and import paths, including annotations and configuration. Check for missing imports and dependency cycles.
4. Scan added or modified files for `irak_`, `iwsc_`, `BEGIN PRIVATE KEY`, and `BEGIN RSA PRIVATE KEY`. A clean scan has no matches.

Report the checks to the customer.

```text
Post-generation checks complete
1. Model fields: PayoutCreateRequest (14 fields) and PayoutCreateResponse (6 fields) match the online docs.
2. Project: the target module builds successfully.
3. Imports: module paths are correct, imports are complete, and dependencies are acyclic.
4. Credential scan: no matches.
```

## Step 4 · Complete

1. List all added or modified files relative to the project root, with a description of what changed. Save them in `integration.files`.
2. Set up credentials in the local or deployment environment as specified in the system design. API_KEY uses the API key and Webhook Secret. RSA uses the merchant private key and platform public key. Start the local application for integration testing. A read-only call such as a balance query can serve as a smoke test.
3. Mark the step `DONE` and ask whether to proceed to integration test planning.
