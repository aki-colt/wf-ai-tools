# Step 5 .

> Corresponds to Harness step `sys_analysis` (skill: wf-sys-analysis).

**Objective**: Identify key management options and access parameters (mechanical information only), analyse design documents in conjunction with interface documents and client engineering structure output systems.
**Signing completed**: `<project-directory>/docs/wf-system-analysis.md` has been generated, and a structured summary has been produced during the dialogue.

## The fact that Ben Step used

- ClientId, authentication method: progress file with `app overview` (no more questions from clients).
- API Base URL: access to base information step (`worldfirst config get base_api_url --json`  account area corresponding gateway).
- Integrated interface: `integratedInterfaces` (`url`, `requestMethod`, `funcName`) of `app overview`.
- Project Directory and Environmental Report: Record of Project Settings Step.

The documents to be protected vary according to the means of authentication:

| Method of authentication | Certificate 1 (secret) | Certificate 2 |
|---|---|---|
| API_KEY | API-KEY (Request for accreditation) | Webhook Secret used for HMAC verification of notifications. |
| RSA | Business private key (request signature) | WorldFirst Platform public key (non-secret but subject to tampering to verify response and notification signature) |

The two certificates use the same management formula. **It is strictly forbidden to ask for or collect the contents of the documents themselves**: The certificates do not appear in the serial files and the code generated, and this step only determines the storage and loading mechanism.

## Step 1: Select a key management scheme

A brief description of this step target and known ClientId, API Base URL, without reading the file, without engineering analysis. Then asking (specify that "documentation in the production system should not enter the code library, the code will only retain the access mechanism"):

1. **Environmental Variable Injection**: Certificates injected through environmental variables suitable for containerization / K8s / cloud native deployment
2. **External Profile**: The voucher is placed in the configuration file of the deployment directory, is infused by the carrier, does not enter Git, and applies to the service that the configuration file is mounted by the deployment environment
3. **KMS Key Host**: The certificate is hosted in KMS, only keyId or classified references are stored in the configuration, when obtained, for teams with security compliance requirements.
4. **Configure Centre**: The certificate is stored in encryption configurations for configuration centres such as Nacos / Apollo / Vault and is suitable for the team of existing configuration centres

## Step 2: Collect access parameters by programme (mechanical information only)

Ask only the parameters of the selection. Each given default value, the client can use it directly. Clients may not be required to provide documentation.

| Programme | Parameters | RSA Default value | API_KEY Default value |
|---|---|---|---|
| Environmental variables | Certificate 1 Variable / Certificate 2 Variable | `WF_PRIVATE_KEY` / `WF_WF_PUBLIC_KEY` | `WORLDFIRST_API_KEY` / `WORLDFIRST_WEBHOOK_SECRET` |
| External Profile | Profile Path (Relative Deployment Directory) | `config/wf-credentials.properties` | `config/wf-credentials.properties` |
| | Certificate 1 configuration item / voucher 2 configuration item | `wf.private-key` / `wf.wf-public-key` | `wf.api-key` / `wf.webhook-secret` |

**KMS or centre configuration** ：

1. Integrator depth: 1) Generate complete integration code (incorporates corresponding SDK and complete acquisition logic) 2) Generate Provider bone + TODO (get logic completed by client).
2. Ask the provider when selecting the full integration (KMS and the configuration centre only ask one):
   - KMS: Aliun KMS / AWS KMS (Secrets Manager)/ Other KMS
   - Configure Centre: Nacos / Apollo / HashiCorp Vault / Other Configuration Centre
   - Selecting "other" clearly states: temporarily not supported to generate the full code for the provider, the coding phase will generate the Provider bone + TODO, requiring the client to complete the call for the document itself, and then collect the parameters in the skeleton mode.
3. Parameters default:

| Provider | Parameters | RSA Default value | API_KEY Default value |
|---|---|---|---|
| Ali Yun KMS | Certificate 1 secretName / Certificate 2 secretName / regionId | `wf-private-key` / `wf-public-key` / `cn-hangzhou` | `wf-api-key` / `wf-webhook-secret` / `cn-hangzhou` |
| AWS KMS | Certificate 1 Secret ID / Certificate 2 Secret ID / Region | `wf/private-key` / `wf/public-key` / `ap-southeast-1` | `wf/api-key` / `wf/webhook-secret` / `ap-southeast-1` |
| Nacos | Certificate 1 dataId / Certificate 2 dataId / group | `wf.private-key` / `wf.public-key` / `DEFAULT_GROUP` | `wf.api-key` / `wf.webhook-secret` / `DEFAULT_GROUP` |
| Apollo | Certificate 1 key / voucher 2 key / namespace | `wf.private-key` / `wf.public-key` / `application` | `wf.api-key` / `wf.webhook-secret` / `application` |
| Vault | Document 1 secret path / voucher 2 secret path | `secret/wf/private-key` / `secret/wf/public-key` | `secret/wf/api-key` / `secret/wf/webhook-secret` |
| Bones mode (KMS) | Certificate 1 / Certificate 2 Identification Profile Name | `wf.kms.private-key-id` / `wf.kms.wf-public-key-id` | `wf.kms.api-key-id` / `wf.kms.webhook-secret-id` |
| Bones mode (configuration centre) | voucher 1 / voucher 2 configuration entry | `wf.private-key` / `wf.public-key` | `wf.api-key` / `wf.webhook-secret` |

Write progress file `integration.keyManagement` (programme, depth, provider, parameter name) after parameter confirmation.

## Step 3: Analysis and generation of the division documents

1. Press [06-coding "Interface Definition Get"](06-coding.md#fetch-api-definitions) to get a line document (`.md`) for each integrated interface, interface field, parameter, error code using the line document as the sole authoritative source, cannot be invented by memory... and to obtain authentication and Webhook common documents. When the document is not accessible, inform the client that the latest interface definition is not available and stop.
2. Analyze WorldFirst integrated entry points (in which module/ package, how to access existing configurations and HTTP capabilities) in conjunction with the code structure of the project directory.
3. Inform the client that the folder will be written to `docs/wf-system-analysis.md` (does not exist to create first. Query overwrite if the file already exists or update it on a raw content basis), the document contains:
   1. **Integrated architecture**: Apply the call links of the WorldFirst gateway, and the Webhook callback link.
   2. **Integrated Interface List**: List endpoint, method, business use linked to online documents.
   3. **Configure Parameters**: Client ID, API Base URL (list actual values), sandbox and the way the production sub-environment is configured.
   4. **Authentication and key management scheme** (Independent chapter): Recording authentication, selection of options, integration depth, proofs in service providers and codes plus mouths. Access parameters only write variable names, configuration item names, meta-information such as keyId. **The content of the certificate is strictly forbidden.**. RSA platform public key update deployment configurations. API_KEY Webhook Seecret rotation overlap period compatible `signature` with `previousSignature`. Certificates cannot enter Git, database and log.
   5. **Request authentication and signature design** ：
      - API_KEY: Request head `Authorization: Bearer <API-KEY>`, do not send `Client-Id`, `Request-Time`, `Signature`. Only go HTTPS.
      - RSA: Request for permission to use SHA256with RSA signature (signature, `Signature` head format), respond to mandatory the signature, signature treatment filed.
   6. **Webhook Receiving Peer Design**. Verify the signature using the original request body. For API_KEY, use HMAC-SHA256 and check the allowed time difference for `request-time`. For RSA, verify with the platform public key. Deduplicate by event `id`. After processing, send HTTP 200 with `{"result":{"resultStatus":"S","resultCode":"SUCCESS","resultMessage":"success"}}`. In a RSA integration, sign the acknowledgment as documented. Follow the retry policy in the current online documentation.
   7. **Anomalous treatment and retesting strategy**. Use a unique `requestId` for idempotent writes. Describe handling for `REPEAT_REQ_INCONSISTENT` and `REPEAT_REQUEST`, as well as timeout and retry configuration. If the result is unknown, query it before taking further action and retain the original `requestId`.
   8. **Connect with description**: sandbox mode of communication (transmit `worldfirst listen` Webhook to local, if necessary).
4. Output the structured summary of the document in the dialogue (Markdown).
5. This node `DONE`: Write `integration.sysAnalysisDoc`, asking if code is entered.
