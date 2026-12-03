# Global Accounts Module

## Official documentation

- [WorldFirst Developer Document - Global Documents](https://docs.worldfirst.com/wfdocs/api-sdk/global_accounts_overview)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Create Global Account | `create-a-global-account/GUIDE.md` | Launching global record, designating banking areas and collecting capacity | `POST /api/open/v1/globalAccounts/create` |
| Query global accounts | `query-a-global-account/GUIDE.md` | Query global account details from account ID | `POST /api/open/v1/globalAccounts/query` |
| List Query Global Accounts | `list-global-accounts/GUIDE.md` | Query global list of accounts by page, supporting multidimensional filtering | `POST /api/open/v1/globalAccounts/list` |
| Update Global Accounts | `update-a-global-account/GUIDE.md` | Update global account nicknames | `POST /api/open/v1/globalAccounts/update` |
| Close global accounts | `close-a-global-account/GUIDE.md` | Permanently close global accounts, not restored after closing | `POST /api/open/v1/globalAccounts/close` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### create_a_global_account
- `requestId` is the idempotency key. Use a unique value for each request, preferably UUID. A duplicate requestId is rejected.
- `bankRegion` needs to be ISO 3166 two codes (e.g. US, GB, HK)
- `requiredFeatures` A maximum of 10 elements, with each specified currency + Payment method
- Account creation may return `PROCESSING` status, with poll query interface to confirm final status

### query_a_global_account
- `id` is the only identifier that returns when creating an account
- Different status accounts return different fields (e.g. `ACTIVE` returns accountNumber, `CLOSED` returns closeReason)

### list_global_accounts
- Use **♪ Cursor pagination ♪** (cursor-based pagination)
- `limit` Value range 1-20
- First request not to transmit `cursor`, follow-up request to last returned `nextCursor`
- When `nextCursor` is empty, it means it's reached the last page.

### update_a_global_account
- Only `nickName` field is supported for modification
- The account needs to be `ACTIVE` status to update

### close_a_global_account
- Close operation **Irreversible.**, account cannot be collected and cannot be reopened after closing
- Only `ACTIVE` status accounts can be closed

## Enum reference

### GlobalAccountStatus

| Value | Description |
|----|------|
| `PROCESSING` | Account creation |
| `ACTIVE` | Account is normal, collectable |
| `FAILED` | Account creation failed |
| `CLOSED` | Account permanently closed |

### PaymentType

| Value | Description |
|----|------|
| `LOCAL` | Local liquidation (e.g. ACH, SEPA, Faster Payments) |
| `CROSS` | Cross-border remittances (e.g. SWIFT) |

### AccountType

| Value | Description |
|----|------|
| `CHECKING` | Cheques account (currently only for this type) |
