<p align="center">
  <img alt="WF API Integration Skill" src="resources/logos/wf-api-skill-logo.svg" width="80" height="80">
</p>

<p align="center">
  <a href="https://github.com/trending">
    <img src="https://img.shields.io/badge/WorldFirst-API%20Integration-blue?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJMMyA3djEwbDkgNSA5LTVWN2wtOS01eiIvPjwvc3ZnPg=="/>
  </a>
</p>

[![License: MIT-0](https://img.shields.io/badge/License-MIT--0-blue.svg)](LICENSE)
[![Skills](https://img.shields.io/badge/Skills-3-green)](#which-skill-do-i-need)
[![Endpoints](https://img.shields.io/badge/Endpoints-106-orange)](#which-skill-do-i-need)

🌐 **Language / 语言:** [English](README.md) | [中文](README_zh.md)

# WorldFirst API Integration Skills

WorldFirst (WF) endpoint guides, JSON Schema, and authentication and webhook rules for AI coding agents. Use the language the user requests or the one used by the target project, then implement HTTPS calls with that project's libraries.

This repository ships **three skills**: two code-generation skills, one per API version, and an end-to-end integration pipeline skill that takes an application from creation to production.

## Which Skill Do I Need?

- To go through the whole journey — create the application, integrate, pass acceptance, go live — from your own AI assistant via the worldfirst CLI, without the Developer Harness console: use [WF API Integration Pipeline](#wf-api-integration-pipeline).
- To generate integration code for specific endpoints only: pick from the table below.

| | **WorldFirst Classic API** | **WorldFirst Enhanced API** |
|---|---|---|
| Directory | [`wf-api-integration-classic/`](skills/wf-api-integration-classic/) | [`wf-api-integration-enhanced/`](skills/wf-api-integration-enhanced/) |
| API surface | `/amsin/api/v1/business/*` | `/api/open/v1/*` (Enhanced API) |
| Languages | Any language with HTTPS support | Any language with HTTPS support |
| Modules / endpoints | 6 / 26 | 23 / 80 |
| Entry point | [SKILL.md](skills/wf-api-integration-classic/SKILL.md) | [SKILL.md](skills/wf-api-integration-enhanced/SKILL.md) |

> Unsure which prefix applies to you? Check the credentials and endpoint host in your WF onboarding material.

---

## WorldFirst Classic API

Fund flows and account operations on `/amsin/api/v1/business/*`.

| Domain | Module | Endpoints | Covers |
|---|---|---|---|
| Fund Transfer | [Transfer](skills/wf-api-integration-classic/references/transfer/README.md) | 4 | Consult rate/fee, transfer between WF accounts, inquiry, result notification |
| Payout | [Payout](skills/wf-api-integration-classic/references/payout/README.md) | 4 | Consult, pay to bank card or e-wallet, inquiry, result notification |
| Beneficiary | [Beneficiary](skills/wf-api-integration-classic/references/beneficiary/README.md) | 6 | Card-template inquiry, bind / remove / edit / list, bind notification |
| Accounts | [Account Management](skills/wf-api-integration-classic/references/account-management/README.md) | 7 | Account info, balance, FX quota, sub-users, stores, vostro & balance-change notifications |
| Statements & Reports | [Statement Management](skills/wf-api-integration-classic/references/statement-management/README.md) | 2 | Statement list and detail |
| Trade Documents | [Trade Order](skills/wf-api-integration-classic/references/trade-order/README.md) | 3 | Submit trade orders (B2C settlement / B2B association), query, notify |

Endpoint-level parameters, examples and error codes live in each module's `<endpoint>/GUIDE.md`; module-level flows and enums live in the module `README.md`.

---

## WorldFirst Enhanced API

The Enhanced API (`/api/open/v1/*`) provides per-endpoint guides and request and response schemas, with API Key and RSA authentication guidance.

| Domain | Module | Endpoints | Covers |
|---|---|---|---|
| Authorization | [OAuth 2.0](skills/wf-api-integration-enhanced/references/authorization/oauth2/README.md) | 3 | Start authorization, request access token, revoke token |
| Accounts | [Balance](skills/wf-api-integration-enhanced/references/accounts/balance/README.md) | 2 | Current balances, balance change history |
| Accounts | [Global Accounts](skills/wf-api-integration-enhanced/references/accounts/global-accounts/README.md) | 5 | Open, query, update, close a global receiving account; list |
| Connected Accounts | [Connected Accounts](skills/wf-api-integration-enhanced/references/connected/connected-accounts/README.md) | 3 | Create a connected account (sub-merchant onboarding), query, list |
| Receiving | [Deposits](skills/wf-api-integration-enhanced/references/receiving/deposits/README.md) | 2 | Deposit list and single-deposit detail |
| Statements & Reports | [Statement Report](skills/wf-api-integration-enhanced/references/reporting/statement-report/README.md) | 2 | Statement list and single-statement detail |
| Beneficiary | [Beneficiaries](skills/wf-api-integration-enhanced/references/payouts/beneficiaries/README.md) | 7 | Template inquiry, create / query / list / update / remove, validate |
| Payout | [Payouts](skills/wf-api-integration-enhanced/references/payouts/payouts/README.md) | 3 | Consult fees and rate, create payout, query payout |
| Foreign Exchange | [Quote](skills/wf-api-integration-enhanced/references/foreign-exchange/quote/README.md) | 3 | Live rates, rate history, create binding quote |
| Foreign Exchange | [Deal](skills/wf-api-integration-enhanced/references/foreign-exchange/deal/README.md) | 5 | Create / query / cancel deal, list deals, margin charge records |
| Foreign Exchange | [Settlement](skills/wf-api-integration-enhanced/references/foreign-exchange/settlement/README.md) | 3 | Create settlement, query settlement, list settlements |
| Foreign Exchange | [Reference](skills/wf-api-integration-enhanced/references/foreign-exchange/reference/README.md) | 2 | Trading calendar, supported currency pairs |
| Issuing | [Cardholders](skills/wf-api-integration-enhanced/references/issuing/cardholders/README.md) | 4 | Register cardholder with KYC, query, list, delete |
| Issuing | [Budget](skills/wf-api-integration-enhanced/references/issuing/budget/README.md) | 6 | Create / query / list budget accounts, deposit, withdraw, daily balances |
| Issuing | [OTP Management](skills/wf-api-integration-enhanced/references/issuing/otp-management/README.md) | 2 | Query and update whether 3DS OTP is delivered via API |
| Supporting Services | [File Upload/Download](skills/wf-api-integration-enhanced/references/supporting-service/file-upload-download/README.md) | 2 | Upload file (base64), get temporary download URL |
| Supporting Services | [Confirmation Letters](skills/wf-api-integration-enhanced/references/supporting-service/confirmation-letters/README.md) | 2 | Create confirmation letter download task, query task and link |
| Trade Documents | [Trade Orders](skills/wf-api-integration-enhanced/references/supporting-service/trade-orders/README.md) | 3 | Submit a trade order batch, query batch status, query available settlement quota |
| payouts | [Batch Payouts](skills/wf-api-integration-enhanced/references/payouts/batch-payouts/README.md) | 9 | Batch Payouts |
| issuing | [Cards Management](skills/wf-api-integration-enhanced/references/issuing/cards-management/README.md) | 5 | Cards Management |
| issuing | [Transactions](skills/wf-api-integration-enhanced/references/issuing/transactions/README.md) | 1 | Transactions |
| reporting | [Download Report](skills/wf-api-integration-enhanced/references/reporting/download-report/README.md) | 3 | Download Report |
| supporting-service | [Request for Information](skills/wf-api-integration-enhanced/references/supporting-service/request-for-information/README.md) | 3 | Request for Information |

The [module and endpoint index](skills/wf-api-integration-enhanced/references/routing.md#module-and-endpoint-index) lists the available interfaces. The [decision tree](skills/wf-api-integration-enhanced/references/routing.md#quick-decision-tree) maps a business question to a module, and each module `README.md` lists its endpoint guides.

---

## WF API Integration Pipeline

The whole Developer Harness (local web console) integration pipeline packaged as one skill: the customer chats with their own AI coding assistant (Claude Code, Codex, Cursor, Qoder, …), and the AI follows the skill to orchestrate the flow and call the `worldfirst` CLI for every real operation — the same outcome as the Harness, without its UI. V2 (Enhanced, `/api/open/v1/*`) applications only.

| Stage | Nodes | Main CLI commands |
|---|---|---|
| Create | Basic info (API selection → service agreement → create app), webhook subscriptions, security setup | `app catalog`, `contract`, `app create`, `webhooks`, `app set-key` / `set-ip-whitelist` |
| Integrate | Project setup (Git, environment detection), system design, coding | `app overview`; endpoint definitions fetched live from the official docs |
| Accept | Acceptance case planning (1:1 with server-side mandatory cases), case execution | `acceptance cases/start/detail/cancel`, `logs api` |
| Release | Go-live submission (KYB L3 → approval → activation), production configuration | `whoami --verify`, `app approval`, `app prod-config` |

- **Entry point**: [SKILL.md](skills/wf-api-integration-pipeline/SKILL.md) covers the overview, start-up and resume, interaction rules and security red lines; the 10 files under [references/nodes/](skills/wf-api-integration-pipeline/references/nodes/) map one-to-one to the Harness nodes; [cli.md](skills/wf-api-integration-pipeline/references/cli.md) is the command reference and error-code playbook; [state.md](skills/wf-api-integration-pipeline/references/state.md) defines the progress file and resume rules.
- **Prerequisites**: the worldfirst CLI is installed and `worldfirst login` is done. Install the Skill with the npm command below.
- **Resume**: progress is kept in `.worldfirst/pipeline-state.json` inside the customer project (added to `.git/info/exclude`, never committed, no secrets) and reconciled with server-side facts on every resume.
- **Credential safety**: the AI never runs commands that print secrets (such as `app api-key info/reveal`); the customer views them in their own terminal, and private keys never leave the customer's machine.

Maintenance: node rules mirror the Harness node skills — `wf-api-intent-recognition` (basic info), `wf-webhook-setting`, `wf-security-setting`, `wf-dev-setting`, `wf-sys-analysis`, `wf-coding`, `wf-integration-case`, case execution (Harness front-end panel), `wf-release-submit`, `wf-prod-config`. When a node rule changes, update the matching node file and bump `version`.

---

## Quick Start

The installer requires Node.js 22.18 or later. After publication, run the command for the skills and agent you want from the target project.

```bash
# All three skills for Codex
npx --yes wf-ai-tools install

# Only the Enhanced skill for Claude Code
npx --yes wf-ai-tools install wf-api-integration-enhanced --dir .claude/skills
```

The default destination is `.agents/skills`. Use `--dir` for another agent's project skills directory. Omit the skill name to install all three into that destination. Run `npx --yes wf-ai-tools list` to list the available names. The installer accepts legacy names and preserves destinations that already hold different content.

Before npm publication, use the same installer with a local archive from `npm pack` or the URL of a hosted `.tgz` release asset.

```bash
npx --yes --package=./wf-ai-tools-0.1.0.tgz worldfirst-skills install wf-api-integration-enhanced --dir .claude/skills
```

Ask your agent for the endpoint you need. Each endpoint's JSON Schema defines the payload fields and their descriptions. Its guide covers the operation, authentication, examples, and scenario-specific rules. The [TypeScript RSA example](examples/rsa.ts) illustrates request signing, raw response verification, and a signed webhook acknowledgment.

- [Classic API integration](skills/wf-api-integration-classic/references/common/README.md)
- [Enhanced API integration](skills/wf-api-integration-enhanced/references/common/README.md)

## Repository Layout

```text
skills/       Classic, Enhanced, and pipeline Agent Skills
examples/     TypeScript RSA signing and verification example
src/skills/   Skill catalog and installer
src/cli.ts    npm command entry point
test/         Offline tests
```

## Common Ground

Both API versions document RSA256 with `SHA256withRSA`, a PKCS#8 private key, an X.509 WorldFirst public key, and a `Signature` header containing `algorithm=RSA256, keyVersion=2, signature=<urlEncodedBase64>`. Verify signatures against the original response or webhook bytes before parsing.

Security rules that apply to any generated code:

- **Keys never in source** — load from file paths, environment variables or a secrets manager; keep `.pem` files out of version control.
- **Idempotency on writes** — fund-moving operations carry a unique request ID; retrying with the same ID and identical payload must be safe.
- **Never assume a final result** — confirm via inquiry endpoints or async notifications; an unknown outcome is queried, not blindly re-sent with a new ID.
- **Environment isolation** — sandbox and production use different client IDs and key pairs; HTTPS only, no plaintext logging of keys or full response bodies.

## Notes

- Generated code is a starting point: verify business logic, amounts, currencies and status handling in your own review.
- Where a guide and the live WF documentation disagree, follow the live documentation and raise it so the skill can be corrected.
- Add new modules and endpoints under the owning skill's `references/` directory. Keep the routing reference, endpoint guide, and JSON Schema aligned.

## License

Maintainers can run `npm ci`, `npm test`, and `npm pack --dry-run` to check types, endpoint contracts, installation, and package contents.

[MIT-0](LICENSE)
