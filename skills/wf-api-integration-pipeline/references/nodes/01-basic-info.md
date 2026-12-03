# Step 1 . Basic Information (Integrational Purpose Identification  Contracting  Create Application)

> Corresponds to Harness Node `basic_info` (skill: wf-api-intent-reconvention).

**Objective**: Guide customers to API, sign the API service agreement, select authentication and create sandbox applications.
**Signing completed**: `app create` has returned successfully to ClientId at the beginning of `SANDBOX_`, or the client has selected an existing V2 application.

## Sources

- The only source of the interface directory is the real-time return of `worldfirst app catalog --json`, structured as category  mode  interface. Key field: `interfaceId` (Creating, used for change application), `funcName`, `requestMethod`, `url`, `docUrl`, `integrated`.
- It is strictly forbidden to list interfaces by memory or to create `interfaceId`. Press [cli.md "Error code processing"](../cli.md#handle-error-codes) to explain the cause and stop when the directory fails, and there is no static pocket directory.
- The classification of Chinese names is cross-referenced to the following (the new classification uses the original name directly):

| categoryName | Chinese Name | Group |
|---|---|---|
| AccountManagement | Account management | Fund management category |
| GlobalPayout | Global payments | Fund management category |
| ForeignExchange | Foreign transaction | Fund management category |
| Receivings | Collection management | Fund management category |
| Issuing | Card product issuing | Platforms and support categories |
| Connected | Platform agreed account management | Platforms and support categories |
| StatementManagement | Reconciliation with Report | Platforms and support categories |
| Supporting | Documents and documents management | Platforms and support categories |
| Authorization | Identification | Platforms and support categories |

## Step 0: Scene route

- Progress file with `draft`: treated in accordance with [state.md](../state.md#determine-where-to-resume-from-server-state) Article 5 (continue to build/ abandon to recommence).
- No progress: Ask the client "New application" or "Use existing application".
  - Use existing application: Execute `worldfirst app list --page-size 50 --json`, list only `appVersion=V2` applications (applicable name, ClientId, status, authentication method), ask the client to select. V1 applications not supported, explain why. What applications are authorized to the current CLI login may be marked in conjunction with `worldfirst app granted --json` applications. Unauthorized applications require customer execution `worldfirst login --reauth` after the permission page ticking. Select `app overview`, demonstrate application basic information and integration API (lists are empty with a "change integration" API "addition), write progress documents (`activeClientId`, `basic_info=DONE`), and then press [state.md](../state.md#determine-where-to-resume-from-server-state) for follow-up step.
  - New Application: Enter Step 1.

The client can at any time reverse the pre-revision option in step 1-5 (e.g. re-selection, adjust interface list, change name).

## Step 1: Integrating purpose (multiple options)

Let's start with a welcoming phrase: "Hello, I am the WorldFirst Smart Integration Assistant, and we're going to determine the business scene that you want to integrate..." and then we're going to execute `app catalog`, and we're going to list the categories as "Fund Management Class/ Platform and Support Group" and we're going to add a Chinese-language note for each of them. Clients can reply to the numbers, name or "all".

- When the client is uncertain, a brief description of the core values of each scene helps make decisions.
- Client reply "All": use all interfaces in the directory as selected list, skip step 2, go straight to step 3.
- The client asked for an interface that was not available in the directory: "The interface is not open in the Development Center."
- Write after selection `draft.categories` ( `draft.step="features"`).

## Step 2: Functional detail

For each classification selected by the client, the interface list is developed by module:

```text
Account Management
  Balances
    1. Query account balances          POST /api/open/v1/balances/query
    2. List balance history           POST /api/open/v1/balances/listHistory
  Global Accounts
    3. Create a global account        POST /api/open/v1/globalAccounts/create
```

- Up to 4 modules at a time, over-timed batch display. Interface name is described in Chinese, attached to `requestMethod url`.
- Client response number. "All" means all interfaces to this batch or this classification.
- The client has not chosen a single interface: "At least one interface API needs to be selected to continue", returning to step 1.
- After selection, check the directory back by interface to get `interfaceId`, write `draft.interfaceIds` (`draft.step="contract"`).

## Step 3: API Signing of service agreements

Run `worldfirst contract status --json` each time this step is entered. The customer may already have signed through another channel. The agreement applies to the user and is independent of the application, so `--app-id` is optional.

1. `data.signed=true`: Without signing, go straight to step 4 (`draft.step="naming"`).
2. `data.signed=false`: Execute `worldfirst contract config --json`, show clients:
   - API service agreement, version `data.agreementVersion`, link `data.apiProtocolUrl`, **Display as it is, do not rewrite or fabricate**.
   - This selected interface is listed by category for customer reconciliation.
   - Option 1: 1) I have read and agreed, signing protocol 2) needs to adjust interface list 3) is not signed yet.
3. Client selects to sign: Execute `worldfirst contract sign --consent --json`. `data.signed=true` (`alreadySigned=true` is also considered successful) Informs the signing success, enters step 4 (`draft.step="naming"`. Explains the real reasons for failure, provides "retry signing" / not signing, does not enter step 4.
4. Client selection adjustment: Go back to step 2, confirm the list before executing this step.
5. Client chooses not to sign: to clearly inform that the application cannot be created without signing the agreement, and the process stops here.
6. CLI Call failed (`AUTH_*` / `NETWORK_ERROR` / `API_ERROR`: As it is stated, signing status cannot be guessed, nor can you skip signing creation application.

## Step 4: Apply Naming

Generate the recommended name by the selected scenario, and ask the client to confirm or enter a new name:

- Validation rules: 3–20 characters, only letters, numbers, Chinese and underlined, no spaces or other symbols.
- Generating rules: Single scene "WF_ "+ scene keyword +" integration (e.g. `WF_Global payments integration`. Double scenario" WF_ "+ two keywords + "integration." WF_ "+ key keyword + "integration." All scenes `WF_Global setup.`. Shorten keywords when more than 20 characters are exceeded ("global payment"  payment", "foreign transaction" transaction" ).
- If non-compliance, state the cause and ask again... confirm and write to `draft.appName` (`draft.step="auth_method"`).

## Step 5: Select authentication and create application

The client must be given the option of authentication before being created, without defaulting to choose for the client:

1. **API key (API_KEY, new integration recommended for official documents)**. Send `Authorization: Bearer <API Key>` in the request header. Verify webhooks using HMAC-SHA256 and the Webhook Secret. The request does not require signing.
2. **RSA Key pair (RSA)**. Sign each request with the private key using SHA256withRSA. Verify responses and notifications with the WorldFirst public key. Upload a 2048-bit RSA public key.

The authentication method cannot change after creation. Once the customer has chosen, repeat the application name, authentication method, API count, and API list. Run the next command after confirmation.

```bash
worldfirst app create --name "<app-name>" --interface-ids <id1,id2,...> --auth-method <API_KEY|RSA> --consent --json
```

**Success** (returns to `data.appId`:

1. Writing progress file: `activeClientId=<appId>`, new `apps.<appId>` (`appName`, `authMethod`, `basic_info=DONE`, `currentNode="webhook"`), `draft=null`.
2. Execute `worldfirst login --json` silent sync when stderr prompts local application directory not updated (see cli.md).
3. Show the customer the application name, ClientId, authentication mode, and API gateway URL. Read `data.value` from `worldfirst config get base_api_url --json`. If it is empty, use `region` from `whoami --verify` to resolve the gateway as follows. SG maps to `https://open-sea.worldfirst.com`, EU to `https://open-eu.worldfirst.com`, and US to `https://open-na.worldfirst.com`. If the gateway is still unclear, ask the customer to check the Developer Center.
4. Offer to proceed to webhook subscriptions. Tell the customer they can also return later to change the integrated API list. Ask whether to continue.

**On failure**, explain that application creation failed and summarize the actual CLI error. Use the corresponding recovery path below.

| Reason | Processing |
|---|---|
| Apply name duplication or non-compliance | Give new suggested name, go back to step 4 |
| Interface ID Exact or incomplete binding | Back to step 2, re-selecting based on real-time directory |
| No login or document expired | Ask the client to log in and try again. |
| Unsupported authentication method | Ask the customer to choose again. Never switch authentication modes on their behalf. |
| Temporary service end anomaly | Provide "Retry / Modify Application Name" |

Use the ClientId returned by the CLI. Report errors and confirm creation only after the CLI succeeds.

## Change Integration API (New or existing applications readily available)

When the client says "change integration API" or similar intent:

1. Use `integratedInterfaces` with `app overview` as the current integrated list. `app catalog` as an optional directory.
2. Question 1: 1) Add integration API 2) Delete existing integration API.
3. **Add** (Step-based orientation, not to make full catalogues at once):
   1. Lists the modules "There are still new interfaces" (excludes all integrated modules), attach "N new interfaces" and ask the client to select the module.
   2. The interface of **Not integrated** by selected module (integrated without occurrence), up to 4 modules per module, is selected by the client.
   3. Summarize "this new" and "changed full list" and ask the client for confirmation.
4. **Delete**: Numbering the current integrated interface (grouped by category), asking the client to give the number to delete, displaying the deleted list, asking the client for confirmation.
5. Execute after confirmation **Full replacement** (transmit all interfaces ultimately retained ID, not incremental):

   ```bash
   worldfirst app update-interfaces --app-id <ClientId> --interface-ids <all-interface-ids> --json
   ```

6. Success: A table displaying the latest integrated list API (based on the submission of the final list or a re- `app overview`. Reminds clients that the integration code needs to be supplemented or cleaned (back to step) when it has been generated, and that the case plan needs to be re-planned when it has been completed (service end case collection may change).
7. Failed: Explains the reason and continues to guide. For example, online application needs to enter editing mode (`LIVE_EDITING`/ `EDIT_TESTING`) before the interface can be modified. ID Expiration needs to be re-selected. Temporary anomaly can be re-tryed.
