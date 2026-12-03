# Worldfirst CLI use engagement and command to speed it up.

## Call the deal.

- All commands are added `--json`, parsing the stdout unified envelope: successful as `{"ok":true,"data":...}`, failed as `{"ok":false,"error":{"code":"...","message":"..."}}`. Press `error.code` for decision, do not match the message file. Process prompting takes, does not affect the resolution.
- Apply level commands to specify each active application:
  - Most commands are used `--app-id <ClientId>`.
  - `acceptance` Series use `--client-id <ClientId>`.
  - `webhooks delete` Without these two parameters, use the environmental variable that only works for this command: `WF_CLIENT_ID=<ClientId> worldfirst webhooks delete ...` (PowerShell: first `$env:WF_CLIENT_ID='<ClientId>'`, execute `Remove-Item Env:WF_CLIENT_ID`).
- Do not execute `worldfirst app use`: It rewrites the global application selected in the customer terminal. Ben skill is always visible ID.
- Do not send `--base-url`: service addresses are centrally managed by the CLI configuration, and entry will be rewritten on a permanent basis.
- `app overview`, `app catalog`, `webhooks events`, `acceptance cases` output is long, full at once, not cut with `head`/ `tail`.
- Call direct to the template of this document. Check `worldfirst <Command> --help` only when reporting `unknown command` / `unknown flag` (Variations in CLI version) and recommend customer upgrade CLI.
- The permanent command (`listen`, `logs tail`) will run up to Ctrl+C, and do not block dialogue at the front: request the client to run at a separate terminal. Hosts can also run backstage while supporting the backstage task.
- Prefer the file argument (`--key-file`) for a multiline PEM public key. For commands without a file argument (`--public-key`), use `"$(cat public_key.pem)"` in bash/zsh and `(Get-Content -Raw .\public_key.pem)` in PowerShell.
- Time parameters (e.g. `logs api --start`) with RFC3339 UTC time (e.g. `2026-11-19T08:00:00Z`) or milliseconds.

## Prerequisite checks (run at the start of each session)

1. `worldfirst --version`: When the command does not exist, inform the client that it needs to install the installation instructions provided by the worldfirst CLI (press WorldFirstDevelop Center, support macOS and Windows), reopen the terminal when it is installed and continue. Do not guess the download address.
2. `worldfirst whoami --json`：
   - `data.authenticated=true`: Login, continue ... `data.expired=true` CLI will automatically update the document, without processing it.
   - `data.authenticated=false`. Ask the customer to run `worldfirst login` in their own terminal and complete device authorization in the browser. Without a browser, they can run `worldfirst login --no-browser` and open the displayed link manually. After the customer confirms, run `worldfirst whoami --verify --json` to verify. Running `login` in this conversation would block until browser authorization completes.
3. Execute `worldfirst whoami --verify --json`, read `data.region` and `data.server_biz_certification_level` when the account area or KYB authentication level is required.

## Handle error codes

| Error | Meaning | Processing |
|---|---|---|
| `AUTH_REQUIRED` / `AUTH_EXPIRED` | No login / document expired and could not be refreshed | Ask the client to execute `worldfirst login` Retry |
| `SCOPE_REQUIRED` | Developer Center permissions missing | Ask client to execute `worldfirst login --reauth`, check the required permissions on the authorized page |
| `AUTH_DENIED` / `AUTH_PENDING_TIMEOUT` | Client denied permission / waiting for authorization timeout | Re-execution of client `worldfirst login` |
| Message Ham `CLI_APP_NOT_GRANTED` | The application is not authorized to login to the current CLI | Ask client to execute `worldfirst login --reauth`, tick the application on the authorized page |
| Message contains `not synchronized` or `run worldfirst login` | Local application directory is not synchronized (e.g. application just created or just online) | `whoami` Show login, direct execution of `worldfirst login --json` silent sync (the session is valid without a browser) and try again. Otherwise, ask the client to log in. |
| `APP_REQUIRED` / `APP_MISMATCH` / `CONTEXT_MISMATCH` | No application / multiple application specified ID conflict | Confirms that the visual transfer is correct ClientId. Checks if the client environment variable `WF_CLIENT_ID` conflicts with parameters |
| `NEED_CONFIRMATION` | Writing operation missing `--consent` / `--yes` | We'll get the client's express consent, then we'll try again with the corresponding parameters. |
| `WRITE_FORBIDDEN` | Write-offs performed for production applications or `trigger` | Change Sandbox ClientId, or change the command specified in the implementation consultation step |
| `NETWORK_ERROR` | The Internet is out of reach. | Remind the client to check the network or proxy to try again, and do not try again on a continuous basis |
| `API_ERROR` | Service-end business error | Read cause and error code in message, explain to client, and use failed branch of stamp file |
| `INVALID_INPUT` | Invalid parameters | Amended parameter. Check the command when uncertain `--help` |
| `INVALID_RESPONSE` / `INTERNAL_ERROR` | Unexpected response / Internal error | If so, it is recommended that it be repeated or upgraded at a later stage CLI |

No failure can be treated as a success, nor can it continue with memories or presumed data.

## Command to check.

### Account number, protocol and area

| Use | Command | Key Return |
|---|---|---|
| Login status | `worldfirst whoami --json` | `authenticated`、`expired` |
| Serviceend Validation, Area, KYB Level | `worldfirst whoami --verify --json` | `region`、`server_biz_certification_level` |
| Signing of the agreement, status | `worldfirst contract status --json` | `signed` |
| Protocol version linked to text | `worldfirst contract config --json` | `agreementVersion`、`apiProtocolUrl` |
| Signature of agreement (subject to consent) | `worldfirst contract sign --consent --json` | `signed`、`alreadySigned` |
| Business gateway address | `worldfirst config get base_api_url --json` | `value` (set by account area at login) |

### Apply

| Use | Command | Key Return |
|---|---|---|
| Aggregable interface directory | `worldfirst app catalog --json` | `categoryList[].moduleList[].interfaceList[]`：`interfaceId`、`funcName`、`requestMethod`、`url`、`docUrl`、`integrated` |
| Apply List | `worldfirst app list --page-size 50 --json` | `dataList[]`：`appId`、`name`、`state`、`appVersion`、`authMethod` |
| The application authorized for the current CLI login | `worldfirst app granted --json` | `granted_app_ids` (may not have `SANDBOX_` prefix, take it off both sides of the equation) |
| Create application (subject to consent) | `worldfirst app create --name "<app-name>" --interface-ids <id1,id2> --auth-method <API_KEY\|RSA> --consent --json` | `appId` (`SANDBOX_` prefix), `authMethod` |
| Application Overview (dealled) | `worldfirst app overview --app-id <ClientId> --json` | `appInfo` (`name`, `state`, `appVersion`, `authMethod`, `publicKeyInfoList`, `keyUsage` and `ipWhiteList` of `apiKeyInfos`), `integratedInterfaces[]`, `webhookConfigs[]` |
| Apply Details | `worldfirst app detail --app-id <ClientId> --json` | `state`、`authMethod`、`publicKeyInfoList` |
| Full replacement integrated interface (subject to consent) | `worldfirst app update-interfaces --app-id <ClientId> --interface-ids <all-interface-ids> --json` | — |

### Webhook

| Use | Command | Key Return |
|---|---|---|
| Subscriptionable event directory | `worldfirst webhooks events --app-id <ClientId> [--config-id <config-id>] --json` | `[].moduleName`, `[].webhookList[]`: `funcName` (event code), `interfaceId` (event ID), `recommended`, `occupied`, `selected` |
| Subscription Configuration List | `worldfirst webhooks list --app-id <ClientId> --json` | `list[]`：`id`、`name`、`url`、`eventCount` |
| New Subscriptions (Approved) | `worldfirst webhooks subscribe --app-id <ClientId> --name "<name>" --url <URL> --webhook-id <event-ids> --json` | `config.id` |
| Modify Subscriptions (Need to agree) | `worldfirst webhooks subscribe --app-id <ClientId> --config-id <config-id> [--name "<new-name>"] [--url <new-URL>] [--webhook-id <all-event-ids>] --json` | Update only the field transfer. Pass `--webhook-id`, the full replacement event |
| Delete Subscriptions (subject to consent) | `WF_CLIENT_ID=<ClientId> worldfirst webhooks delete --id <config-id> --yes --json` | `deleted` |

### Security Settings

| Use | Command |
|---|---|
| Set up sandbox IP white list (API_KEY, fully replaced, subject to consent) | `worldfirst app set-ip-whitelist --app-id <ClientId> --ip "<IPv4,IPv4>" --json` |
| Complete API_KEY sandbox security settings (without any public key arguments) | `worldfirst app set-key --app-id <ClientId> --json` |
| Upload RSA Business Public Key (subject to consent) | `worldfirst app set-key --app-id <ClientId> --key-file <public_key.pem> --json` |
| Query WorldFirst Platform public key (RSA) | `worldfirst app platform-key --app-id <ClientId> --json` |

### ♪ Acceptance setting ♪

| Use | Command |
|---|---|
| Acceptance test cases and progress | `worldfirst acceptance cases --client-id <ClientId> --json` |
| Individual cases and step progress | `worldfirst acceptance detail --case-order-id <caseOrderId> --client-id <ClientId> --json` |
| Activate Case Procedure (idempotency) | `worldfirst acceptance start --case-order-id <caseOrderId> --client-id <ClientId> --json` |
| Cancel the running case process | `worldfirst acceptance cancel --case-order-id <caseOrderId> --client-id <ClientId> --json` |
| API Request log | `worldfirst logs api --app-id <ClientId> --env SANDBOX --start <RFC3339> --size 50 --json` |
| Webhook Post Log | `worldfirst logs notify --app-id <ClientId> --env SANDBOX --start <RFC3339> --json` |

### Publish with Production Conclude

Production configuration command `<ProdClientId>` for sandbox ClientId Remove the prefix `SANDBOX_`.

| Use | Command |
|---|---|
| Submit Go-Live approval (subject to consent) | `worldfirst app approval submit --app-id <ClientId> --action-type GO_LIVE --reason "<reason>" --json` |
| Query approval details | `worldfirst app approval detail --app-id <ClientId> [--action-type GO_LIVE] [--process-id <processId>] --json` |
| Confirm online after approval (subject to consent) | `worldfirst app approval activate --app-id <ClientId> --process-id <processId> --json` |
| Production Information | `worldfirst app prod-config prod-info --app-id <ProdClientId> --json` |
| Submit production key (RSA, subject to consent) | `worldfirst app approval submit --app-id <ProdClientId> --public-key "$(cat public_key.pem)" --reason "Configure production public key" --json` |
| Query Production Public Key approval | `worldfirst app approval detail --app-id <ProdClientId> --action-type EDIT_PUBLIC_KEY [--process-id <processId>] --json` |
| Production IP White List API_KEY | `worldfirst app prod-config ip-whitelist list --app-id <ProdClientId> --json` |
| Set production IP white list (full replacement, consent required) | `worldfirst app prod-config ip-whitelist set --app-id <ProdClientId> --ip "<IPv4,IPv4>" --reason "Configure production IP allowlist" --json` |
| Test sub-account | `worldfirst app prod-config sub-accounts --app-id <ProdClientId> --json` |
| Open sub-account access (subject to consent) | `worldfirst app prod-config sub-account-auth enable --app-id <ProdClientId> --json` |

### Commands only the customer may run in a separate terminal

| Use | Command |
|---|---|
| Login / Reauthorise | `worldfirst login` / `worldfirst login --reauth` |
| View the plaintext sandbox API key and Webhook Secret | `worldfirst app api-key info --app-id <SANDBOX_ClientId>` |
| Received Production API-KEY (only once) and viewed ProductionWebookScret | `worldfirst app api-key reveal --app-id <ClientId> --webhook` (end-loading] `y` Confirmed) |
| Look again at the production | `worldfirst app api-key info --app-id <ProdClientId> --webhook` |
| Configure private key for CLI Signing RSA (required only for trial `trigger`) | `worldfirst api-key set --app-id <ClientId> --file <Path-to-private-key>` |

### Debug Tool (optional)

- `worldfirst listen --app-id <ClientId> --forward-to http://localhost:<Port>`: If there is no local address for the Internet, forward the Sandbox Webhook notification to the local endpoint with the connection (effective during process run, subscription URL does not need to be modified).
- `worldfirst logs notify ...`: View the Webhook delivery log and client endpoint responses.
- `worldfirst trigger list` / `worldfirst trigger <Scene> --app-id <ClientId>` make a real sandbox call to generate a test event. Obtain consent before creating sandbox data. For RSA applications, the customer must configure a signing private key for CLI first. Use this for debugging only. Write the customer integration code to complete acceptance.
