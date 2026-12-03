# Deposits (Deposits) Module

## Official documentation

- [WorldFirst Developer Document -Deposits Overview](https://docs.worldfirst.com/wfdocs/api-sdk/deposits_overview)
- [query_a_deposit](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_deposit) | [list_deposits](https://docs.worldfirst.com/wfdocs/api-sdk/list_deposits)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Query deposit details | `query-deposit/GUIDE.md` | Query complete details of single deposits according to ID | `POST /api/open/v1/deposits/query` |
| Query Deposit List | `list-deposits/GUIDE.md` | Queries the deposit list by page, supporting filtering on status, type, currency, time range | `POST /api/open/v1/deposits/list` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### query_deposit
- `id` returned, using List Deposits returned ID or deposited in the webhook notification ID
- In response `amount`, `feeAmount`, the words `quote` return only under a specific status (e.g. SUCCESS, PARTIAL_REFUNDED, REFUNDED)
- `initiatingPaymentMethod` returns only when Payer information is identifiable
- The value of `paymentAccountType` determines whether `bankDetails` or `walletDetails` is returned. The two fields are mutually exclusive.

### list_deposits
- Use **♪ Cursor pagination ♪** (cursor-based page), non-traditional page numbers
- `limit` Value range 1-100, required
- First request not to transmit `cursor`, follow-up request to last returned `nextCursor`
- When `nextCursor` is empty, it means it's reached the last page.
- `fromCreatedAt` / `toCreatedAt` must be used in pairs, type `String`, in ISO 8601 format
- The cursor value period is 7 days, and after expiry needs to start again from page 1
- `items` Deposit records in the `createdAt` list are arranged in descending order

## Enum reference

### DepositType (type of deposit business)
- `THIRD_PARTY`: B2B Third-party trade payments
- `MARKETPLACE`: Commercial platform settlement (e.g. Amazon, Shopify, eBay)
- `PSP`: Payment service provider settlement (e.g. Stripe, PayPal)
- `SAME_NAME_TOPUP`: Bank account charge of the same name
- `CARD_SAME_NAME_TOPUP`: Bank card charge of the same name
- `DEVELOPER`: Developer income (e.g. App Store, Google Play)
- `FREELANCER`: freelance income (e.g. Upwork, Fiverr)
- `TAX_REFUND`: Tax reimbursement
- `UNKNOWN`: Unknown source

### DepositStatus (Deposit life cycle status)
- `PROCESSING`: In process (waiting liquidation, hold review or wind control)
- `WAITING_CLAIM`: Waiting for information on the type of deposit or supplementary collection
- `UNDER_CLAIM`: Businesses have submitted applications for recognition, which are under review
- `SUCCESS`: Funds are recorded and not incurred
- `PARTIAL_REFUNDED`: Funds have been recorded, but the portion that occurs is refund
- `REFUNDED`: Full Refund (final status)
- `CANCELLED`: Keep final status: Cancel before recording (currently not used)

### ReceiveMethodType (receiving account type)
- `VA`: Global Account
- `RA`: Remitting Account

### AccountType (payer account type)
- `BANK_ACCOUNT`: bank account transfer
- `DIGITAL_WALLET`: Digital wallet transfer

### WalletBrandName (Digital wallet brand)
- `OVO`、`GOPAY`、`DANA`、`LINKAJA`、`SHOPEEPAY`、`GCASH`、`VNPT`、`MOMO`、`ZALOPAY`、`VNPAY`、`JAZZCASH`、`EASYPAISA`、`BKASH`、`TNGD`、`WORLDFIRST`、`ALIPAY`
