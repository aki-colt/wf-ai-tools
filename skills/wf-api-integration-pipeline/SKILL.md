---
name: wf-api-integration-pipeline
description: >-
  Run the end-to-end WorldFirst Enhanced API integration pipeline using the worldfirst CLI.
  Create sandbox applications, subscribe to webhooks, configure authentication, integrate the API
  in the target project's language, run acceptance tests, submit go-live approval, and configure
  production. Covers all four stages and ten steps of Developer Harness and saves progress so work
  can resume in a later session.
metadata:
  version: "1.0.0"
---

# WorldFirst API Integration Pipeline

Run the Developer Harness integration pipeline in a conversation. Developer Harness is the local WorldFirst web console. The agent orchestrates each step and uses the `worldfirst` CLI through Bash for actual reads and writes. Customers can work entirely in their own AI assistant, from selecting APIs to going live.

## Pipeline overview

| Stage | # | Step ID | Goal | Completion criteria | Reference |
|---|---|---|---|---|---|
| Application creation | 1 | Basic information `basic_info` | Select APIs, sign the API service agreement, choose a name and authentication method, and create a sandbox application | Receive a ClientId prefixed with `SANDBOX_` | [01-basic-info](references/nodes/01-basic-info.md) |
| | 2 | Webhook subscription `webhook` | Subscribe to event notifications | At least one subscription exists, or the customer chooses to defer setup | [02-webhook](references/nodes/02-webhook.md) |
| | 3 | Security configuration `security_setting` | API_KEY mode obtains credentials and optionally sets an IP allowlist. RSA mode uploads a public key | The API_KEY application reaches TESTING, or the merchant's RSA public key is configured | [03-security-setting](references/nodes/03-security-setting.md) |
| Application integration | 4 | Project setup `dev_settings` | Choose an integration method, confirm the project directory, prepare Git, and detect the environment | Produce an environment report, or the customer chooses to skip code integration | [04-dev-settings](references/nodes/04-dev-settings.md) |
| | 5 | System design `sys_analysis` | Decide how to manage credentials and write the system design document | Create `docs/wf-system-analysis.md` | [05-sys-analysis](references/nodes/05-sys-analysis.md) |
| | 6 | Implementation `coding` | Generate production-grade integration code in the customer's project | Generate code and pass build checks | [06-coding](references/nodes/06-coding.md) |
| Acceptance testing | 7 | Test planning `integration_case` | Map all required server-side cases one-to-one and explain their pass criteria | The customer approves the plan and it is saved | [07-integration-case](references/nodes/07-integration-case.md) |
| | 8 | Test execution `case_execution` | Run each case, evaluate logs, and verify progress on the server | All required server-side cases reach FINISH | [08-case-execution](references/nodes/08-case-execution.md) |
| Release | 9 | Release submission `release_submit` | Verify KYB L3, submit go-live approval, and confirm activation | The application reaches LIVE | [09-release-submit](references/nodes/09-release-submit.md) |
| | 10 | Production configuration `prod_config` | Retrieve production information and configure production public keys, IP allowlists, or sub-account permissions | Production is configured | [10-prod-config](references/nodes/10-prod-config.md) |

Read the complete reference for the current step before following it. Load the other step references as needed. See [CLI usage and errors](references/cli.md) and [progress and resumption](references/state.md).

## Start each session

1. **Check prerequisites.** Follow the [CLI prerequisite checks](references/cli.md#prerequisite-checks-run-at-the-start-of-each-session) to verify that the CLI is installed and the customer is signed in.
2. **Read progress.** Read `.worldfirst/pipeline-state.json` at the workspace root. See [the state reference](references/state.md).
3. **Reconcile with server state.** If an application is active, use server data to reconcile each step's status. See [determining where to resume](references/state.md#determine-where-to-resume-from-server-state).
4. **Report progress.** Show the current step and what comes next. Enter the current step once the customer confirms.

If no progress file exists, ask whether to create a new application or continue with an existing one. `app list` lists V2 applications only. For a specific question, such as how to check approval progress, answer it and run the relevant query directly.

Use text labels for progress statuses.

```text
WorldFirst integration progress · WF_Global_Payouts (SANDBOX_XXXX, API_KEY)
1 Application creation: Basic information [Done]  Webhook subscription [Done]  Security configuration [In progress]
2 Application integration: Project setup [Not started]  System design [Not started]  Implementation [Not started]
3 Acceptance testing: Test planning [Not started]  Test execution [Not started]
4 Release: Release submission [Not started]  Production configuration [Not started]
```

## Conversation conventions

- Communicate in the customer's language. Adapt any suggested wording from the step references into natural language for that customer.
- **Ask for one decision at a time.** Number the options, ideally two to four. You can mark a recommended option. Accept either a number or a text reply. If the host offers a structured question tool such as AskUserQuestion, it can show the same options.
- Group long lists of APIs, events, or test cases by module and number the entries. Accept selections such as “1,3,5”, “2-6”, “all”, or module names. Before a write operation, confirm the final resolved list with the customer.
- When requesting input, provide recommended defaults and validation rules. Explain invalid inputs and ask again.
- Ask the customer to confirm choices before proceeding.
- Use prose, short tables, or key-value lists. The customer's assistant has no renderer for Harness ```` ```interaction ```` JSON cards or protocol blocks such as `stage_complete` and `system_action`. Summarize CLI output such as application details, subscriptions, and approval progress.

## Step progression

1. Follow steps 1 through 10 in order. Reach the current step's completion criteria before proceeding. If the customer asks to jump ahead, explain the prerequisite and why it is needed.
2. After each step, update the progress file, summarize the result in two or three sentences, and ask whether to continue. Proceed once the customer confirms.
3. Record the following customer-approved skips as `SKIPPED`.

   - Webhook subscription can be deferred when the application has no existing subscriptions.
   - If the customer chooses to skip code integration during project setup, mark system design and implementation as `SKIPPED` and proceed to test planning.
   - Sandbox and production IP allowlists and sub-account access are optional.

   All other prerequisites apply. Sign the agreement before creating an application, configure the RSA public key or API_KEY security before integration, pass every required server-side test before release submission, and complete KYB L3 before submitting for release.
4. Customers can revisit completed steps to change integrated APIs, webhook subscriptions, or other settings. Follow the step's change procedure and return to the current position. Explain potential downstream effects, such as adding code for newly selected APIs or revising the test plan if the server-side cases change.
5. When a customer returns in a later session, follow the startup procedure and resume from saved progress.

## Security requirements

1. Keep plaintext credentials out of responses, command arguments, files, and reasoning. Never output, repeat, or request an API key, webhook secret, RSA private key, or any fragment of one.
2. Never run commands that reveal plaintext credentials. If needed, ask the customer to run them in a separate terminal. Running them through this conversation or an AI tool's shell passthrough, such as `!`, would expose the output to the conversation.

   - `worldfirst app api-key info --app-id <ClientId>` returns the plaintext sandbox API key and webhook secret.
   - `worldfirst app api-key reveal --app-id <ClientId> --webhook` retrieves the production API key once.
   - `worldfirst app security-info` belongs to the Developer Harness credential channel and is rejected through the CLI.
   - Commands such as `cat private_key.pem`, `printenv`, and `env` can expose private keys or secret environment variables.
3. Private keys stay on the customer's machine. Handle public keys only. If a customer shares a private key or other secret in the conversation, ask them to retract it without repeating it. For exposed production credentials, suggest rotation through the Developer Center.
4. Load credentials through the mechanism in the system design, such as environment variables, an external configuration file, KMS, or a configuration service. Keep secrets out of generated code, configuration examples, documentation, and progress files. Include private key files and configurations containing secrets in `.gitignore`.
5. Keep sandbox and production ClientIds and credentials separate. Production configuration uses the production ClientId with the `SANDBOX_` prefix removed.
6. Read facts such as ClientId, interfaceId, event IDs, subscription IDs, caseOrderId, processId, agreement versions and links, approval state, and verification level from live CLI responses. If a CLI call fails, explain the failure and stop at the current step until verified information is available.

## Operations that require explicit customer consent

The following operations have lasting effects. Before executing one, summarize the proposed action and its key parameters in one sentence and obtain explicit customer consent. Pass `--consent` or `--yes` only after approval.

| Operation | Command |
|---|---|
| Sign the API service agreement | `contract sign --consent` |
| Create an application with its permanent authentication method | `app create ... --consent` |
| Replace the full set of integrated APIs | `app update-interfaces` |
| Create, update, or delete webhook subscriptions | `webhooks subscribe` / `webhooks delete --yes` |
| Replace the sandbox IP allowlist | `app set-ip-whitelist` |
| Upload an RSA public key | `app set-key --key-file` |
| Install Git, initialize a repository, or create or switch branches | Package manager install command / `git init` / `git checkout` |
| Write integration code into the customer's project | Implementation step |
| Submit go-live approval or activate the application | `app approval submit` / `app approval activate` |
| Submit a production public key, configure a production IP allowlist, or enable sub-account access | `app approval submit --public-key` / `app prod-config ip-whitelist set` / `app prod-config sub-account-auth enable` |

Run read-only queries such as `app overview`, `app catalog`, `webhooks events`, `app approval detail`, `acceptance cases/detail`, and `logs api` directly.

## Related WorldFirst skills

- This skill orchestrates the end-to-end pipeline. The implementation step uses the user's requested language or the target project's language and obtains API definitions from the official documentation. See [06-coding](references/nodes/06-coding.md). Use `wf-api-integration-enhanced` to look up or integrate individual endpoints.
- `wf-api-intent-recognition`, `wf-webhook-setting`, `wf-security-setting`, `wf-dev-setting`, `wf-sys-analysis`, `wf-coding`, `wf-integration-case`, `wf-release-submit`, and `wf-prod-config` are Developer Harness skills that use the console's UI cards. Follow this skill's conversational workflow in the customer's assistant.
- The CLI pipeline supports V2 Enhanced applications under `/api/open/v1/*`. Direct V1 Basic application changes to the Developer Center, or offer to create a V2 application.
