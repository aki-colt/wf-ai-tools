---
name: wf-api-integration-enhanced
description: >-
  Look up or integrate WorldFirst Enhanced HTTPS APIs (/api/open/v1/) in any language.
  Covers global accounts, connected accounts, single and batch payouts, budgets, card issuing and
  card statements, account statements, foreign exchange, OAuth 2.0, report downloads, and requests
  for information. Provides API guides, JSON Schema, RSA256 signing and verification, API Key
  authentication, and webhook processing. Use the language requested by the user or infer it from
  the target project.
---

# WorldFirst Enhanced API Skill

Integrate with the WorldFirst Enhanced API over HTTPS. Enhanced endpoints use `/api/open/v1/`. Use `wf-api-integration-pipeline` to create a sandbox application, complete acceptance tests, and apply to go live.

## Select an endpoint

1. Identify the target module using the [decision tree, scenarios, and module index](references/routing.md).
2. Use the module README to find the endpoint, then open its `GUIDE.md` and adjacent `payloads.schema.json`. Find the corresponding page in the [WorldFirst official documentation index](https://docs.worldfirst.com/llms.txt) by module, method, and path. Check fields, conditional requirements, enumerations, and error codes.
3. OAuth authorization uses a browser redirect. Follow the [OAuth authorization guide](references/authorization/oauth2/authorize/GUIDE.md) to construct the URL and verify the callback.

## Select a language

For API lookups, provide the contract and authentication rules directly. When writing code, use the language requested by the user. If the user did not specify a language, infer it from the target module's source files, dependency manifest, and build tools. Reuse the project's HTTP, JSON, and cryptography libraries. Ask the user to choose a language or module if there is no target project, or if several modules in a multilingual project are equally suitable.

## Integration workflow

1. Confirm the gateway environment, the application's authentication mode, and the credential source. Use each environment's own gateways and credentials.
2. Implement HTTP calls and authentication in the selected language using the [common integration guide](references/common/README.md). Add delegation headers as specified by the endpoint. The RSA example bundled with the skill illustrates how to sign the original bytes.
3. Generate the request mapping and result handling needed by the project. Use `GUIDE.md` to check fields, conditions, and business statuses. Reuse existing wrappers where available.
4. Run the target project's existing build, static checks, or relevant tests and verify import paths.

## Security rules

- Send all requests over HTTPS. Verify RSA-signed responses. Verify notifications using the configured authentication mode before running business logic.
- Load credentials from environment variables, deployment configuration, or a secrets manager. Avoid logging credentials, signatures, and complete business payloads.
- Use unique idempotency keys for create operations and keep the request content unchanged on retries. Confirm the final financial status by querying the operation or receiving an asynchronous notification.
