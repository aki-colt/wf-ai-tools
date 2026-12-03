# Payout (Payuts) module

## Official documentation

- [WorldFirst Developer Document - Payouts](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Counselling | `consult-a-payout/GUIDE.md` | Pre-check payout and get feed and exchange rate estimates, not physically moving funds | `POST /api/open/v1/payouts/consult` |
| Create Payout | `create-a-payout/GUIDE.md` | Launch payout to beneficial bank account or e-wallet | `POST /api/open/v1/payouts/create` |
| Query | `query-a-payout/GUIDE.md` | Query the current status and details from payout order ID | `POST /api/open/v1/payouts/query` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Integration workflow

### Same-currency payouts

1. Call `createPayout` Launch payout (no consult)
2. Call `queryPayout` poll final status when responding to `status=PROCESSING`
3. Final status is `SUCCESS` (successful) or `FAIL` (failure)

### Cross-currency payouts

1. Call `consultPayout` to get the FX quote (`quoteId`).
2. Pass `quoteId` in `transferQuote.quoteId` of `createPayout` to lock the exchange rate.
3. Call `queryPayout` poll final status when responding to `status=PROCESSING`

### Polling strategy

- Up to 7 times, exponential backoff: 5/10/20/40/80/160/320 minutes
- Final status: `SUCCESS` (successful), `FAIL` (failure), `RETURN` (return)

## Implementation notes

- `requestId` is the idempotency key. Use a unique value for each new payout, preferably UUID.
- Specify exactly one of `sourceAmount.value` and `payoutAmount.value`.
- `sourceAmount.currency` and `payoutAmount.currency` must specify
- Cross-currence payout must first call `consultPayout` to get `quoteId`, `quoteId` has interpretation time
- `purposeCode` For required field
- Beneficial information is provided in three options: `beneficiaryId` (registered beneficial), `bankDetails` (direct pass card details), `walletDetails` (wallet account)
- The fund-type interface results cannot be assumed: confirmation must be made through `queryPayout` or asynchronous observation

## Enum reference

### PayoutStatus

| Value | Description |
|----|------|
| `PROCESSING` | Payout Processing |
| `SUCCESS` | Payout Success |
| `FAIL` | Payout failed, check `failureCode` and `failureMessage` |
| `RETURN` | Return, check `returnedAmount` and `returnedAt` |

### BusinessSceneCode

| Value | Description |
|----|------|
| `PAYOUT` | Agent Payout |
| `THIRD_PARTY_TRANSFER` | Transfer to third party bank account |
| `THIRD_PARTY_PAYOUT` | Payout to third-party card |
| `SAME_NAME_TRANSFER` | Bank account of the same name |
| `SAME_NAME_PAYOUT` | The same name as Katigue |
| `BENEFICIARY_TOKEN_TRANSFER` | Registered transfer between |
| `PURCHASE_TRANSFER` | Vendor procurement payout |

### PurposeCode

| Value | Description |
|----|------|
| `GDS` | Payment for goods |
| `TXS` | Tax payments |
| `ACM` | Agent commissions |
| `GST` | Payments for services |
| `COM` | Commission payments |
| `TOA` | Present name of the same name |
| `SAL` | Wage remuneration |

### PaymentNetwork

Support ACH, SEPA, SEPA_INSTANT, FASTER_PAYMENTS, CHAPS, BACS, FPS, CHATS, SWIFT, FEDWIRE, TARGET2, NPP, BECS, FAST, various types of Clearing Network, see [official documentation](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview) for a complete list.
