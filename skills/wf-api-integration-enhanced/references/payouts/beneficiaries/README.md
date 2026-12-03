# Beneficiary (Beneficiaries) module

## Official documentation

- [WorldFirst Developer Document - Beneficiaries](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Query Field Templates | `query-beneficiary-template/GUIDE.md` | Queries the field template for the specified area/currency/account type | `POST /api/open/v1/beneficiaries/queryTemplate` |
| Create beneficial | `create-a-beneficiary/GUIDE.md` | Register a new register (bank account or digital wallet) | `POST /api/open/v1/beneficiaries/create` |
| Query | `query-a-beneficiary/GUIDE.md` | Queries from ID beneficial details | `POST /api/open/v1/beneficiaries/query` |
| List Query | `list-beneficiaries/GUIDE.md` | Page Break Query List | `POST /api/open/v1/beneficiaries/list` |
| Update | `update-a-beneficiary/GUIDE.md` | Update activated beneficial information | `POST /api/open/v1/beneficiaries/update` |
| Remove | `delete-a-beneficiary/GUIDE.md` | permanently delete | `POST /api/open/v1/beneficiaries/delete` |
| School Acceptance | `validate-a-beneficiary/GUIDE.md` | Pre-cacptance person information (not actually created) | `POST /api/open/v1/beneficiaries/validate` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Integration workflow

### Recommended Access Order

1. Query Field Template  Know the required fields
2. Create Payee  Fetch beneficiaryId
3. Query beneficial — confirm beneficial status (to be reached ACTIVE)
4. List Query  Manage created beneficial
5. Update/delete/check as required

## Implementation notes

- Create beneficial after status as `PROCESSING` to be converted to `ACTIVE` only after wind control
- `accountType` decides whether to provide `bankDetails` (BANK_ACCOUNT) or `walletDetails` (DIGITAL_WALLET)
- Remove Operation Unreversible, Deleted ID cannot be reused in Payout Request
- Only `ACTIVE` status beneficial can be updated
- It is recommended to call the `validate` interface to verify the information integrity and then call `create` to create it.

## Enum reference

### BeneficiaryStatus

| Value | Description |
|----|------|
| `PROCESSING` | Create, awaiting wind control clearance |
| `ACTIVE` | Activated, available for payout |
| `REJECTED` | Audit denied, recreate after checking failureReason |
| `DELETED` | Deleted, ID cannot be reused |

### AccountType

| Value | Description |
|----|------|
| `BANK_ACCOUNT` | Bank account, to be provided bankDetails |
| `DIGITAL_WALLET` | Digital wallet, required walletDetails |

### EntityType

| Value | Description |
|----|------|
| `COMPANY` | Enterprise |
| `PERSONAL` | Personal |

### RelationType

| Value | Description |
|----|------|
| `SAME_NAME` | Account with the same name |
| `THIRD_PARTY` | Third parties |
| `RELATED_MERCHANT` | Associated businesses |
