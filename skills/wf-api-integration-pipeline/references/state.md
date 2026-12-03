# Local progress files and renewals

Harness, replace the flow line progress with a local database on the control table. Ben skill with a progress file in the client's workspace, and then use the service-end factual calibration for each run.

## Location and writing rules

- Path: `<Workspace-Root>/.worldfirst/pipeline-state.json`. Workspace root defaults to a directory where the current session is located. When it is clearly not a client project (e.g. user home directory, system directory), the client is asked to give the project directory. Inform the client of the location of the progress file when first created.
- When `.worldfirst/` is first created, add a line `.worldfirst/` to `.git/info/exclude` if the workspace is a Git repository (locally only, unchanged `.gitignore` and does not result in changes to be submitted).
- Only local facts and client decisions that can't be found at the service end are stored. **Do not store any keys, private keys, public key text or complete output CLI**.
- Write every step, or the client makes a decision that affects the next step. Read changes when writing  Write back as a whole, keep JSON legal, and update `updatedAt`.

## Structure

```json
{
  "schemaVersion": 1,
  "skill": "wf-api-integration-pipeline",
  "updatedAt": "2026-11-19T10:00:00+08:00",
  "activeClientId": "SANDBOX_XXXXXXXX",
  "draft": null,
  "apps": {
    "SANDBOX_XXXXXXXX": {
      "appName": "WF_Global_Payouts",
      "authMethod": "API_KEY",
      "currentNode": "dev_settings",
      "nodes": {
        "basic_info": { "status": "DONE", "at": "2026-11-19T09:00:00+08:00" },
        "webhook": { "status": "DONE", "at": "2026-11-19T09:10:00+08:00" },
        "security_setting": { "status": "DONE", "at": "2026-11-19T09:20:00+08:00" },
        "dev_settings": { "status": "IN_PROGRESS" },
        "sys_analysis": { "status": "INIT" },
        "coding": { "status": "INIT" },
        "integration_case": { "status": "INIT" },
        "case_execution": { "status": "INIT" },
        "release_submit": { "status": "INIT" },
        "prod_config": { "status": "INIT" }
      },
      "integration": {
        "mode": "code",
        "projectDir": "/Users/me/projects/my-app",
        "git": { "used": true, "branch": "worldfirst-integration" },
        "environment": { "language": "<target module language>", "buildTool": "<build tool>", "framework": "<framework or runtime>" },
        "keyManagement": { "scheme": "env", "depth": null, "provider": null, "params": { "apiKeyEnv": "WORLDFIRST_API_KEY", "webhookSecretEnv": "WORLDFIRST_WEBHOOK_SECRET" } },
        "sysAnalysisDoc": "docs/wf-system-analysis.md",
        "files": [{ "path": "<relative path of generated file>", "changeType": "added" }]
      },
      "acceptance": { "planFile": ".worldfirst/acceptance-plan.json", "confirmedAt": null },
      "release": { "processId": null, "submittedAt": null },
      "prodConfig": { "productionClientId": null, "publicKeyProcessId": null, "ipWhitelistProcessId": null, "subAccountAuth": null }
    }
  }
}
```

| Fields | Description |
|---|---|
| `activeClientId` | Application for current propulsion (sandbox ClientId). Create application before `null` |
| `draft` | Build options before creating application, e.g. `{"step":"naming","categories":[...],"interfaceIds":[18000075],"appName":"WF_x","authMethod":null}`. Application creation succeeded and after `null` |
| `apps.<id>.nodes.<node>.status` | `INIT` (not started) / `IN_PROGRESS` (ongoing) / `DONE` (completed) / `SKIPPED` (exceeded by rule) |
| `integration.mode` | `code` (Criterating code for clients) / `skip` (jumping application integration) |
| `integration.keyManagement` | Key management scheme as determined by system design, save only scheme, provider and variable name / configuration item name / keyId meta-information |
| `integration.files` | Encoding Step New or Modified Files (Relative Project Root Directory) |
| `acceptance.planFile` | Integrated case file, structure see [07-integration-case](nodes/07-integration-case.md#plan-file) |
| `release.processId` / `prodConfig.*ProcessId` | Approval process ID, for accurate query approval during renewal |

## Determine where to resume from server state

1. `worldfirst app overview --app-id <ClientId> --json` Update the facts when `activeClientId` is available. Apply the information when there is no or no permission, ask the client whether to use another application or to create a new one.
2. Calibrate each step status. The serviceend can prove to be service-end... local records are service-end-based when inconsistent with the service-end and tell the client what has happened (e.g. "Service-end integration interface is 2 more than last time" "subscribe X has been deleted).

   | Step | Basis |
   |---|---|
   | `basic_info` | Apply exists and `appVersion` as V2 |
   | `webhook` | `webhookConfigs` Complete in case of non-empty... empty and locally recorded as `SKIPPED` |
   | `security_setting` | API_KEY: `state` has left `SANDBOX_SETUP`. RSA: `publicKeyInfoList` includes `issuer=partner` |
   | `dev_settings` / `sys_analysis` / `coding` | Only local records. Remind clients when project directories or serial files no longer exist |
   | `integration_case` | The project file exists and its `caseOrderId` collection is consistent with the `acceptance cases` return. Inconsistencies need to be reprogrammed |
   | `case_execution` | All cases returned by `acceptance cases` must be `status=FINISH`. |
   | `release_submit` | `state` is `LIVE` / `LIVE_EDITING` / `EDIT_TESTING` / `EDIT_GO_LIVE_SUBMITTED` is complete. `GO_LIVE_SUBMITTED` is in progress, and approval is made. |
   | `prod_config` | Local records only |

3. Current step = first step in order of status not `DONE` / `SKIPPED`.
4. No progress file, but the client has to continue with an existing application (for example, previously created in Harness or Development Center): also deduced from the service end from the above table. 4-6 step only local records, asking if the client has completed the integration code: the code already exists to check the project from the project settings, or choose "jump application integration" directly into the case planning.
5. Exists `draft` and `activeClientId` is empty (application not created successfully): Asks if the client continues the build process or abandons the re-entry. Continues by directing the steps from `draft.step` to the [states].

## Apply status references

| state | Meaning | Phase |
|---|---|---|
| `SANDBOX_SETUP` | Sandbox Configuration | Apply creation |
| `TESTING` | Testing (after security settings are completed) | Apply integration, integration testing |
| `GO_LIVE_SUBMITTED` | Online approval in progress. | Submit publication |
| `LIVE` | Online | Produration Confuture |
| `LIVE_EDITING` / `EDIT_TESTING` / `EDIT_GO_LIVE_SUBMITTED` | Edit process when online | Changes in online application |
| `OFFLINE` / `DELETING` | Underline / Deleting approval | No more water lines. |
