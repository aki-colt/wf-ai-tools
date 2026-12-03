# Step 9 · Submit for release

> Corresponds to Harness step `release_submit` (skill: wf-release-submit).

**Goal**

Verify the KYB level, confirm the application details, submit go-live approval, follow up, and confirm activation after approval.

**Completion criteria**

The approval is `APPROVED` and `app detail` returns `state=LIVE`.

## Step 0 · Verify KYB first

Run `worldfirst whoami --verify --json` and read `data.server_biz_certification_level`.

| Value | Action |
|---|---|
| `L3` | Continue to step 1. |
| `L0` / `L1` | Ask the customer to complete KYB and stop this step. |
| Missing or empty | Treat the level as unknown. Explain that the level could not be confirmed, which may be temporary. Direct the customer to KYB or retry the check later. |

If the level is below L3, tell the customer that submitting for release requires KYB business verification at level L3. State the actual level or say it is unknown and share the [KYB entry point](https://portal.worldfirst.com.cn/onboard/desicion). When the customer says they have completed KYB, rerun `whoami --verify`. If the result still is not L3, report it and share the entry point again. The customer must complete KYB personally. Use verified results only.

## Step 1 · Check the current state

Run these checks on both first entry and resumption.

1. Run `worldfirst app detail --app-id <ClientId> --json`. If `state` is already `LIVE`, perform the two completion checks in step 5.
2. Run `worldfirst app approval detail --app-id <ClientId> --json` to retrieve the latest GO_LIVE approval. Add `--process-id` when the progress file has `release.processId`.

   - No approval record means none was submitted. Continue to step 2.
   - `APPROVED` continues to step 5.
   - For `PENDING` or `INREVIEW`, report progress in the step 3 format.
   - For `MANAGER_REJECTED` or `SA_REJECTED`, report the reasons as described in step 4.

## Step 2 · Confirm release submission

1. Confirm that `state` is `TESTING` and all required cases returned by `acceptance cases` are `FINISH`. If either requirement fails, explain why and return to the relevant step. The server enforces both requirements.
2. Explain that the application reaches production after go-live approval and a separate activation. The account manager and the solution architect both review the application. While it is `GO_LIVE_SUBMITTED`, other changes are unavailable.
3. Use `app overview` to show the application name, ClientId, state, number of integrated APIs, and number of webhook subscriptions. Ask the customer to confirm submission or cancel.
4. If the customer cancels, confirm cancellation and wait for further instructions.

## Step 3 · Submit approval

Run the following after the customer confirms.

```bash
worldfirst app approval submit --app-id <ClientId> --action-type GO_LIVE --reason "Customer confirmed release" --json
```

1. On success, save the returned `processId` in `release.processId` and record `release.submittedAt` in the progress file. Then run `worldfirst app approval detail --app-id <ClientId> --process-id <processId> --json`.
2. Show the status with Chinese labels, the application name, submitter (`fromName`), and submission time (`createdTime`). `PENDING` means awaiting account-manager approval. `INREVIEW` means under solution architect review. `APPROVED` means approved. `MANAGER_REJECTED` and `SA_REJECTED` identify which reviewer rejected the submission.
3. Explain that manual review takes time. Recheck when the customer asks and at the start of the next session. Guide them through activation after approval. With host support for background work or scheduling and the customer's request for automatic tracking, check every 5 minutes. Otherwise avoid a foreground polling loop.
4. If submission fails, interpret the actual error before reporting approval progress. For example, the application may already be `GO_LIVE_SUBMITTED` or `LIVE`, or required cases may be incomplete. Help the customer resolve the cause before retrying.

## Step 4 · Follow up on approval

When the customer asks for an update or resumes, run `app approval detail --app-id <ClientId> --process-id <processId> --json`.

- For `PENDING` or `INREVIEW`, report current progress and continue waiting.
- For `MANAGER_REJECTED` or `SA_REJECTED`, read `reason` or `remark` in `executeNodes`. Explain the rejection and help the customer address it, such as by adding acceptance coverage or correcting configuration. Then return to step 2 for a fresh confirmation.
- For `APPROVED`, continue to step 5.

Customers who need to withdraw a submission must contact their account manager or solution architect.

## Step 5 · Confirm activation and verify completion

Both conditions must hold. `app approval detail` must report `processStatus=APPROVED` and `app detail` must report `state=LIVE`.

1. Run `worldfirst app detail --app-id <ClientId> --json` and check `state` and `authMethod`.
2. If the application is already `LIVE`, complete this step after verification and skip activation.
3. If the application is `GO_LIVE_SUBMITTED` or `EDIT_GO_LIVE_SUBMITTED`, follow the appropriate authentication branch.

   - For API_KEY, the customer must collect and save the production API key first. See the next section.
   - For RSA, proceed with activation confirmation.
   - Tell the customer that approval has passed and ask them to confirm activation. Run the following after confirmation.

     ```bash
     worldfirst app approval activate --app-id <ClientId> --process-id <processId> --json
     ```

   - After `activated=true`, run `app detail` again. Completion requires `state=LIVE`.
4. If `activate` fails, returns `activated=false`, or the recheck does not show `LIVE`, explain the error and stay on this step. Recheck later. Call `activate` only in the applicable states. If it returns `PRODUCTION_API_KEY_NOT_COLLECTED`, guide the customer to collect the key before trying again.
5. Mark the step `DONE`, tell the customer the application is live, and ask whether to proceed with production configuration.

### Collect production credentials before activating an API_KEY application

The server generates the production API key at approval. The plaintext API key can be collected **once** and is masked permanently afterward. The production Webhook Secret can be viewed again. The server blocks `activate` until the API key has been collected.

Ask the customer to run the command in a separate terminal and enter `y` when prompted. Keep the command out of the conversation and AI shell passthrough such as `!`.

```bash
worldfirst app api-key reveal --app-id <ClientId> --webhook
```

- `[API]` contains the production API key. Have the customer save it immediately in their production secrets manager. `[WEBHOOK]` contains the production Webhook Secret, which the customer can view again with `worldfirst app api-key info --app-id <ProdClientId> --webhook`.
- Ask the customer to say “Saved” without including the key. Obtain activation confirmation before running the activation command.

Never run `app api-key reveal` or `app api-key info`, or read credential values through any other means.

## Scope

- If the production API key was lost before being saved, explain that plaintext is available only once. The customer must rotate the key in the Developer Center.
- If the production Webhook Secret was lost, the customer can run `app api-key info --app-id <ProdClientId> --webhook` in their terminal. Rotation is unnecessary.
- For progress queries, run `app approval detail` and report in the step 3 format.
- If the CLI fails, interpret the error and help the customer check login status with `worldfirst whoami` or retry later.
