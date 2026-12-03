# Step 3 · Configure sandbox security

> Corresponds to Harness Node `security_setting` (skill: wf-security-setting).

**Goal.** For API_KEY, the customer obtains and stores the API key and Webhook Secret, optionally configures the IP allowlist, and completes sandbox setup. For RSA, upload a 2048-bit merchant public key and retrieve the WorldFirst platform public key.
**Completion criteria.** An API_KEY application has left `SANDBOX_SETUP`, typically for `TESTING`. An RSA application's `publicKeyInfoList` contains a merchant public key with `issuer=partner`.

Run `worldfirst app overview --app-id <ClientId> --json` first and read `appInfo.authMethod`. Use the API_KEY branch for `API_KEY` and the RSA branch for `RSA` or an omitted value. Determine the branch from the CLI rather than the application name or a guess. `app overview` masks credentials. Use only metadata such as `authMethod`, `state`, `apiKeyInfos[].keyUsage`, `apiKeyInfos[].ipWhiteList`, and `publicKeyInfoList`.

This version **does not support key rotation**. If asked, explain that rotation is unavailable and provide no rotation commands or instructions.

## API_KEY branch

### Step 1 · The customer obtains the API key and Webhook Secret

Verify that `apiKeyInfos` has a `keyUsage=API` entry and a `keyUsage=WEBHOOK` entry. Check metadata only.

- The API key has an `irak_` prefix and authenticates requests via `Authorization: Bearer`. The Webhook Secret has an `iwsc_` prefix and verifies webhook signatures.
- Ask the customer to view the plaintext values in a separate terminal or in the Developer Center. Sandbox credentials can be viewed repeatedly. They must keep the command out of this conversation and the AI tool's `!` shell passthrough.

  ```bash
  worldfirst app api-key info --app-id <SANDBOX_ClientId>
  ```

- `[API]` is the API key and `[WEBHOOK]` is the Webhook Secret. Have the customer store the values in environment variables or a secrets manager. System design will determine the final loading mechanism. Keep the values out of conversations, tickets, and logs.

Ask the customer to say “Saved” without sharing the keys, then proceed to step 2. Never run the command above or read the credentials yourself.

### Step 2 · Offer an optional IP allowlist

Explain that the allowlist restricts sandbox API calls to selected source IPv4 addresses and is optional. Show the deduplicated current list from `apiKeyInfos[].ipWhiteList`, which may be empty. Offer to configure it or continue without configuring it.

- If the customer defers, go to Complete security setup.
- If the customer opts in, go to step 3.

### Step 3 · Set the complete IP allowlist

1. Ask for the full final list of up to 50 distinct IPv4 addresses, separated by commas. IPv6 and CIDR ranges are unsupported. If the customer is adding entries, combine the existing and new addresses to preserve the existing list.
2. Split the list, trim whitespace, and validate 1–50 unique IPv4 addresses. Explain any validation errors and ask again.
3. Repeat the final list and run the following after the customer confirms.

   ```bash
   worldfirst app set-ip-whitelist --app-id <ClientId> --ip "<IPv4,IPv4,...>" --json
   ```

4. On `updated=true`, continue to Complete security setup. On failure, explain the actual error and ask again. Treat the setup as incomplete.

### Complete security setup

Complete setup whether or not an allowlist was configured.

1. If `app overview` shows that `state` has already left `SANDBOX_SETUP`, for example if it is `TESTING`, treat setup as complete.
2. Otherwise, run the following command without `--key` or `--key-file`. API_KEY applications do not upload public keys.

   ```bash
   worldfirst app set-key --app-id <ClientId> --json
   ```

3. If the command fails, explain the error and stay on this step.
4. On success, run `app overview` again. Verify `state=TESTING` before completing the step. If the recheck fails or shows another state, report it and stay on this step.
5. Tell the customer that the API key and Webhook Secret are ready and that the IP allowlist can be configured later. Mark the step `DONE` and ask whether to proceed with project setup.

## RSA Branch

### If the merchant public key is already configured

Follow these steps when `publicKeyInfoList` contains a public key with `issuer=partner`.

1. Run `worldfirst app platform-key --app-id <ClientId> --json` to get the WorldFirst platform public key from `data.publicKey`.
2. Show both public keys and mark this step `DONE`.
3. If the customer requests a new merchant public key, follow steps 1–3 below to upload it. This procedure applies to RSA only.

### Step 1 · Explain what is required and choose a key source

Explain that WorldFirst needs a 2048-bit RSA public key to verify request signatures. The customer keeps the private key and must keep it out of this conversation. Ask whether to use an existing public key or generate a pair.

### Step 2A · Use an existing public key

Ask for the public key file path, preferably, or the PEM public key text.

### Step 2B · Generate a key pair

Recommend that the customer run the commands in their terminal so the private key stays outside the AI environment. If the customer explicitly asks you to run them, read only the public key file and never inspect the private key.

```bash
mkdir -p ~/.worldfirst/keys/<SANDBOX_ClientId> && cd ~/.worldfirst/keys/<SANDBOX_ClientId>
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out private_key.pem
openssl pkey -in private_key.pem -pubout -out public_key.pem
chmod 600 private_key.pem
```

- Store both keys outside the project to avoid committing them. `private_key.pem` uses PKCS#8 (`-----BEGIN PRIVATE KEY-----`) and can be used by the integration code.
- On Windows, use Git Bash with OpenSSL or the customer's key tool and replace `chmod` with a file-permission restriction.
- Remind the customer to protect `private_key.pem`. Recommend a separate key pair for production.

### Step 3 · Validate and upload the public key

1. Inspect only the first line to determine the file type. Read the full file only after confirming it is a public key.
   - If `head -n 1 <file>` returns `-----BEGIN PUBLIC KEY-----`, the header is valid.
   - If it returns `-----BEGIN RSA PUBLIC KEY-----` (PKCS#1), suggest converting with `openssl rsa -RSAPublicKey_in -in <file> -pubout -out public_key.pem`.
   - If it contains `PRIVATE KEY`, tell the customer that it is a private key and ask for the public key.
   - If OpenSSL is available, run `openssl pkey -pubin -in <public-key-file> -noout -text` and expect `Public-Key: (2048 bit)` on the first line. Otherwise use server validation.
2. Confirm the public key upload for `<ClientId>` with the customer, then run the following.

   ```bash
   worldfirst app set-key --app-id <ClientId> --key-file <public-key-path> --json
   ```

   If the customer supplied PEM text, use `--key "<full PEM text>"` instead. If the command fails, explain why and ask for the public key again.
3. On success, run `app platform-key` and show the WorldFirst platform public key. Suggest saving it to a file such as `~/.worldfirst/keys/<SANDBOX_ClientId>/wf_public_key.pem`, with customer consent before writing it. The integration uses it to verify response and webhook signatures.
4. Run `app overview` to confirm a public key with `issuer=partner`. Mark this step `DONE` and ask whether to proceed with project setup.

## Scope

- If the authentication mode is missing, refresh it with `app overview`. If it still cannot be identified, report the failed lookup and do not create or modify any keys by default.
- If the customer shares a private key, API key, or Webhook Secret in the conversation, ask them to retract it without repeating it. Suggest rotation in the Developer Center if it is a production credential.
- For API_KEY, the customer can skip the IP allowlist and must complete security setup.
- For RSA, configure the public key before proceeding to application integration.
