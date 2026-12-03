# Card issuing cardholder (Cardholdrs) module

Cardholder (Cardholdr) is the issuer for card. This module covers the registration and KYC submission of cardholdr material, reviews status queries, checklists and permanently deletes.

> Caldholder must reach `ACTIVE` status before it can be finished. Delete it to permanent operation, and require that no connection be made.

## Official documentation

- [WorldFirst Developer Document - Cardholds Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview)
- [create_a_cardholder](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_cardholder) | [query_a_cardholder](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_cardholder) | [list_cardholders](https://docs.worldfirst.com/wfdocs/api-sdk/list_cardholders) | [delete_a_cardholder](https://docs.worldfirst.com/wfdocs/api-sdk/delete_a_cardholder)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Create cardholder | `create-a-cardholder/GUIDE.md` | Register cardholdr and submit identification for entry KYC | `POST /api/open/v1/issuing/cardholders/create` |
| Query cardholder | `query-a-cardholder/GUIDE.md` | Press ID Query cardholdr Details and Audits | `POST /api/open/v1/issuing/cardholders/query` |
| Query cardholder List | `list-cardholders/GUIDE.md` | Page-by-page query under the current account to filter against status | `POST /api/open/v1/issuing/cardholders/list` |
| Remove Cardholdr | `delete-a-cardholder/GUIDE.md` | Delete permanently unconnected cardholdr | `POST /api/open/v1/issuing/cardholders/delete` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### create_a_cardholder
- `requestId` is required and serves as the idempotency key, up to 64 characters. Use a unique value for each create request. Reuse it after network failures to avoid duplicate creation.
- `type`, `personInfo`, `nationality`, `identification` are required
- `type` Determines how the identity file is resolved: `INDIVIDUAL` (non-resident staff), `EMPLOYEE` (employees), `SHAREHOLDER` (shareholder/beneficiaries)
- `EMPLOYEE` The list of material with `SHAREHOLDER` must contain identification documents, which are optional but recommended
- `fileKey` in `fileList` must first call file upload interface (`upload_a_file`) get, WorldFirst identifies files in list order with the rules of operation
- `personInfo.dateOfBirth` formatted as `yyyy-MM-dd`. `nationality` As ISO 3166-1 alpha-3 letter code
- Set status to `PENDING` after creating successful, need poll `query_a_cardholder` to be informed of the audit results
- `RISK_REJECT` Non-retry, carry `requestId` contact WorldFirst support. `UNKNOWN_EXCEPTION` Use the same `requestId` retry

### query_a_cardholder
- `id` returned, the cardholdr identifier returned for `create_a_cardholder`
- Mainly for poll `status`: `PENDING` (auditing, not final status), `ACTIVE` (auditing, pass, can card issuing), `FAILED` (audit failure or refusal, final status)
- `CARDHOLDER_NOT_EXIST` means ID error or cardholdr has been deleted and can be verified by a list interface

### list_cardholders
- `limit` required, range of values 1-50, default timeless 20 (note different from other modules 1-100)
- `status` Selectable, return all status. `cursor` Initial request for omission
- Page break termination is subject to response **`nextCursor` Missing**, do not control page break with `totalCount`
- `items` Each field corresponds to the `query_a_cardholder` response and returns empty list when no match is made

### delete_a_cardholder
- `id` deleted. Delete as **Permanent Operation**, no soft deletions and rollbacks
- Remove only if there is no connection in the cardholdr name, otherwise return `CARDHOLDER_HAS_ASSOCIATED_CARD` and cancel or untie all card first
- When the result is uncertain (e.g. `UNKNOWN_EXCEPTION`), `query_a_cardholder` first review whether the deletion is effective and then decide whether to try again

## Enum reference

Value to [Official Cardholds Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cardholders_overview).

### CardholderType (cardholdr type)

| Value | Description |
|------|------|
| `INDIVIDUAL` | Individual non-employees, cardholdr |
| `EMPLOYEE` | Staff of the unit |
| `SHAREHOLDER` | Shareholder or beneficial owner of the unit |

### CardholderStatus (cardholdr status)

| Value | Description |
|------|------|
| `PENDING` | Audited, awaiting validation KYC. Non-final |
| `ACTIVE` | The clearance will be available to the cardholdr card issuing |
| `FAILED` | Audit failed or cardholdr rejected. final status |

## Module-specific error codes

The following bug code has been introduced by this module interface and has been added to the shared emulation as "Card issuingcardholdr (Cardholds) module error code" subsection
`{basePackage}.wf.model.exception.WfErrorCode` (The remaining generic error code is also defined in the same list and does not overwrite the value already taken in the supplementary mode):

| resultCode | resultStatus | Emergence of interfaces | Description |
|------------|--------------|----------|------|
| `DUPLICATE_CARDHOLDER` | F | create | Caldholdr with the same identity already exists, using the list/ query interface |
| `RISK_REJECT` | F | create | Rejected by risk controls. Do not retry. |
| `CARDHOLDER_NOT_EXIST` | F | query / delete | Cardholdr does not exist or has been deleted |
| `CARDHOLDER_HAS_ASSOCIATED_CARD` | F | delete | Still has a card association, cannot be deleted |
