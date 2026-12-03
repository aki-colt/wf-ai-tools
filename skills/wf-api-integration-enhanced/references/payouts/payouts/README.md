# Payouts

## Official documentation

- [WorldFirst Developer Document - Payouts](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Consult a Payout | `consult-a-payout/GUIDE.md` | Validate routing, estimate fees, and obtain an FX quote | `POST /api/open/v1/payouts/consult` |
| Create a Payout | `create-a-payout/GUIDE.md` | Initiate a payout to a bank account or e-wallet | `POST /api/open/v1/payouts/create` |
| Query a Payout | `query-a-payout/GUIDE.md` | Retrieve the current status and details by payout ID | `POST /api/open/v1/payouts/query` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Integration workflow

### Same-currency payouts

Use the same currency in `sourceAmount` and `payoutAmount` and omit `transferQuote`. You can call [Create a Payout](create-a-payout/GUIDE.md) directly and use [Consult a Payout](consult-a-payout/GUIDE.md) to pre-check routing or fees.

### Cross-currency payouts

Use distinct source and payout currencies. To lock the rate, call [Consult a Payout](consult-a-payout/GUIDE.md) and pass its unexpired `transferQuote.quoteId` to [Create a Payout](create-a-payout/GUIDE.md). Omit `transferQuote` to use the live market rate.

### Confirm the payout outcome

When `result.resultStatus` is `S`, read the separate payout `status`. For `PROCESSING`, use the WorldFirst payout `id` with [Query a Payout](query-a-payout/GUIDE.md) or process verified [payout webhooks](https://docs.worldfirst.com/wfdocs/api-sdk/listen_for_webhook_events). A payout in `SUCCESS` can subsequently become `RETURNED`.

## Implementation notes

- Include both amount objects with their own `currency` fields. Set exactly one of `sourceAmount.value` and `payoutAmount.value`.
- Assign a unique `requestId` to each new payout. Reuse the same `requestId` and payload for retries of that payout. Follow the [API result rules](../../common/README.md#api-results) for failures and unknown outcomes.
- Provide the payment purpose and beneficiary details for the applicable payout route.

## Enum reference

### PayoutStatus

| Value | Description |
|----|------|
| `PROCESSING` | The payment network is processing the payout. |
| `SUCCESS` | The payout was delivered to the beneficiary. |
| `FAILED` | The payout failed. Read `failureCode` and `failureMessage`. |
| `RETURNED` | The receiving bank returned the payout. The query can include `returnedAmount` and `returnedAt`. |

### BusinessSceneCode

| Value | Description |
|----|------|
| `THIRD_PARTY_PAYOUT` | Payout to a third-party bank account or digital wallet. |
| `SAME_NAME_PAYOUT` | Withdrawal to a same-name bank account or digital wallet. |
| `MULTI_ACCOUNT_TRANSFER` | Transfer between parent and sub-accounts. |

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
