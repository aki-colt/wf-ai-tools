---
name: wf-api-integration-classic
description: Integrate or look up WorldFirst Classic HTTPS APIs (/amsin/api/v1/business/) in any language. Provides endpoint documentation, JSON Schema, and RSA256 signing, response verification, and webhook acknowledgment guidance for transfers, payouts, beneficiaries, accounts, statements, and trade orders. Use the language requested by the user or infer it from the target project.
---

# WorldFirst Classic API Skill

Integrate with the WorldFirst Classic API over HTTPS for transfers, payouts, beneficiary management, account management, statement queries, and trade order management. Classic endpoints use `/amsin/api/v1/business/`. For endpoints under `/api/open/v1/`, use `wf-api-integration-enhanced`.

## Select an endpoint

1. Use the [module index, scenarios, and clarification rules](references/routing.md) to identify the user's business intent.
2. Read the target module's README, then open the endpoint's `GUIDE.md` and its adjacent `payloads.schema.json`. Check the request and response structures against the schema. Confirm scenario conditions, endpoint paths, and error codes in the linked official Classic documentation.
3. Identify whether you are making an outbound call or receiving a notification. Follow the endpoint guide for notification idempotency and acknowledgment rules.

## Select a language

For API lookups, provide the contract and authentication rules directly. When writing code, use the language requested by the user. If the user did not specify a language, infer it from the target module's source files, dependency manifest, and build tools. Reuse the project's HTTP, JSON, and cryptography libraries. Ask the user to choose a language or module if there is no target project, or if several modules in a multilingual project are equally suitable.

## Integration workflow

1. Confirm the sandbox or production gateway and the source of the credentials. For financial operations, check the currency, channel, and idempotency rules in the endpoint guide.
2. Use the [common integration guide](references/common/README.md) for HTTPS calls, RSA signing, and verification. Reuse wrappers in the target project. The RSA example bundled with the skill illustrates how to sign the original bytes.
3. Implement request mapping, result handling, and callbacks. Represent amounts as integers in minor currency units.
4. Verify fields and conditional rules against the API contract, then run the project's existing build, static checks, or relevant tests. Confirm authorization, credentials, and test data before making live sandbox calls.

## Security rules

- Load credentials from environment variables, deployment configuration, or a secrets manager. Keep sandbox and production configuration separate. Avoid logging credentials, signatures, and complete business payloads.
- Use HTTPS, verify RSA signatures on responses and asynchronous notifications, and only then run business logic.
- Use the unique idempotency ID required by each transfer or payout operation. Confirm the final financial status by querying the operation or receiving an asynchronous notification.
