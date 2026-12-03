# Step 10 · Configure production

> Corresponds to Harness step `prod_config` (skill: wf-prod-config).

**Goal**

After activation, show production details. For RSA applications, configure a production public key. For API_KEY applications, offer an optional production IP allowlist. Check for sub-accounts and enable access if requested.

**Completion criteria**

The requested settings are effective, optional settings are configured or skipped, and the final production connection details have been shown.

**Production ClientId**

Pass `<ProdClientId>` for every `--app-id` in this step. Derive it by removing the `SANDBOX_` prefix from the sandbox ClientId, then save it as `prodConfig.productionClientId`.

## Step 0 · Verify prerequisites and choose the branch

1. Run `worldfirst app detail --app-id <ProdClientId> --json`.

   - If the local application catalog is out of sync, the production application may have been granted to this CLI account only at activation. Follow cli.md to resync with `worldfirst login --json` and retry.
   - If `state` is not `LIVE`, report the current state, direct the customer to release submission, and stop.
   - For `state=LIVE`, use `authMethod`. For API_KEY, follow steps 1, 2B, and 3. For RSA, follow steps 1, 2, and 3.
2. For API_KEY applications, skip the RSA public-key path and the `EDIT_PUBLIC_KEY` approval query. Never call `app approval submit --public-key` for this mode. Omit the empty `wfPublicKey` in `prod-info`. Production credentials were collected during release submission.
3. To resume an RSA application, run `worldfirst app approval detail --app-id <ProdClientId> --action-type EDIT_PUBLIC_KEY --json`.

   - `PENDING` or `INREVIEW` means approval is in progress. Report it as described in step 2.
   - `APPROVED` means the public key is effective. Continue to step 3.
   - If no approval exists, continue to step 1.

## Step 1 · Show production details

Run `worldfirst app prod-config prod-info --app-id <ProdClientId> --json` to retrieve current values. Tell the customer the application is in production and show its ClientId (`appId`), gateway (`gatewayUrl`), and, for RSA applications, the WorldFirst production public key (`wfPublicKey`). Production uses its own ClientId, credentials, and gateway.

After the customer confirms:

- For API_KEY, explain the authentication mode and proceed to the optional production IP allowlist in step 2B.
- For RSA, explain that WorldFirst uses the merchant public key to verify request signatures. Recommend a key pair dedicated to production and ask the customer to keep the private key out of the conversation. Proceed to step 2.

## Step 2 · Submit a production public key (RSA only)

1. Ask for the path to the production public key file, or the PEM public key itself. If a new pair is needed, follow [03-security-setting](03-security-setting.md) in a separate directory, such as `~/.worldfirst/keys/<ProdClientId>/`. Check the PEM header, accept public keys only, and verify a 2048-bit key.
2. Confirm the public-key submission for `<ProdClientId>` before executing. In PowerShell, use `(Get-Content -Raw .\public_key.pem)`.

   ```bash
   worldfirst app approval submit --app-id <ProdClientId> --public-key "$(cat <public-key-path>)" --reason "Configure production public key" --json
   ```

3. Interpret the result in order.

   - If the CLI error contains `IPAY_RS_510620530` (`PROCESS_NOT_EXIST`), the key took effect directly. This can happen when a development manager or main account submits. Report direct activation and proceed to step 3. Skip resubmission and approval queries.
   - For other errors, explain the original message, ask for a corrected public key, and retry after confirmation.
   - On success, `approvalRequired=false` or an empty `processId` also means direct activation. Proceed to step 3. If `approvalRequired=true` and a `processId` is present, save it as `prodConfig.publicKeyProcessId` and run `worldfirst app approval detail --app-id <ProdClientId> --action-type EDIT_PUBLIC_KEY --process-id <processId> --json`.
4. When approval is required, show Chinese labels for `PENDING`, `INREVIEW`, `APPROVED`, `MANAGER_REJECTED`, or `SA_REJECTED`. Include the application name, submitter, and submission time.

   - For `PENDING` or `INREVIEW`, explain that submissions by developers require development-manager approval. Submissions by the development manager or main account take effect directly. Recheck on request.
   - For `APPROVED`, report that the key has taken effect and proceed to step 3.
   - For `MANAGER_REJECTED` or `SA_REJECTED`, explain the recorded rejection reason and ask the customer to correct and resubmit the public key.

Treat `IPAY_RS_510620530` or `approvalRequired=false` as direct activation. Use `processStatus=APPROVED` for the approval path. Report approval progress only when the operation requires approval.

## Step 2B · Configure the production IP allowlist (API_KEY only)

Sandbox and production allowlists are independent. The production allowlist supports up to 50 individual IPv4 addresses and excludes CIDR ranges.

1. Run `worldfirst app prod-config ip-whitelist list --app-id <ProdClientId> --json`. If `pendingApproval=true`, show the current approval progress and wait. Do not submit a second change or ask for a new list during review.
2. Ask whether the customer wants to configure an allowlist. Explain that a configured list restricts production access to the listed public IP addresses. An unconfigured list imposes no source IP restriction. Show the current list, which may be empty. If the customer defers configuration, acknowledge and proceed to step 3 without clearing the list.
3. If the customer wants to configure it, collect the full list of IPv4 addresses separated by commas. Validate IPv4 format, deduplicate, and enforce the 50-address limit. If the customer explicitly wants to remove all IP restrictions, explain the effect and use `--ip ""` after confirmation. Explain validation failures and ask for a corrected list.
4. Repeat the final list and explain it replaces the entire list, removing omitted addresses. After the customer confirms, run the following.

   ```bash
   worldfirst app prod-config ip-whitelist set --app-id <ProdClientId> --ip "<IPv4,IPv4,...>" --reason "Configure production IP allowlist" --json
   ```

5. Interpret the result. `IPAY_RS_510620530` means direct activation. Continue to step 3. If a `processId` is returned, save it as `prodConfig.ipWhitelistProcessId` and run `worldfirst app approval detail --app-id <ProdClientId> --action-type EDIT_IP_WHITELIST --process-id <processId> --json`. For `PENDING` or `INREVIEW`, show progress and explain the development-manager approval requirement for developer submissions. For `APPROVED`, report that the production allowlist is effective and proceed to step 3.

## Step 3 · Configure sub-account access

1. Run `worldfirst app prod-config sub-accounts --app-id <ProdClientId> --json`.
2. If `hasSubAccounts=false`, continue to completion.
3. If `hasSubAccounts=true`, explain that enabling access lets the customer use `account-id: <sub-account-id>` to access that sub-account. Ask whether to enable or defer.

   - If confirmed, run `worldfirst app prod-config sub-account-auth enable --app-id <ProdClientId> --json`. It is idempotent. Continue on success. On failure, explain the cause before asking again.
   - If deferred, confirm that the customer can enable access later and continue to completion.
4. For a request to disable existing access, direct the customer to their account manager. The CLI cannot disable it.

## Complete the pipeline

1. Rerun `worldfirst app prod-config prod-info --app-id <ProdClientId> --json` and show the production ClientId and gateway from the latest response.
2. Tell the customer that the application is ready for production. Use the production ClientId, gateway, and credentials. For API_KEY, use the production API key and Webhook Secret. For RSA, use the production merchant private key and WorldFirst production public key. Inject credentials through the mechanism agreed in system design.
3. Mark this step `DONE`. For later requests to query details, change the RSA public key through `EDIT_PUBLIC_KEY` approval, change the API_KEY allowlist, or enable sub-account access, use the relevant procedure above.

## Scope

- For applications that are not live, return to release submission.
- If pasted content contains `-----BEGIN PRIVATE KEY-----` or `-----BEGIN RSA PRIVATE KEY-----`, ask for the public key without repeating the private key.
- If the public key lacks its BEGIN or END line, ask for the complete PEM public key.
- For an API_KEY application, explain that an RSA public key is unnecessary. If the customer requires RSA authentication, guide them through creating a new RSA application.
