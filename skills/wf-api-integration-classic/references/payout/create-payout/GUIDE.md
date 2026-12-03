# createPayout integration guide

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Overview

Create a payout to a third-party bank card or an Alipay e-wallet. Supported modes include card details, card token, Alipay account details, wallet account, and linked Alipay wallet.

## Official documentation

- [createPayout official documentation](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_payout)

## Endpoint

`POST /amsin/api/v1/business/fund/createPayout`

## Request headers

| Header | Required | Description |
|--------|----------|-------------|
| `Client-Id` | Yes | WF client identifier |
| `Signature` | Yes | `algorithm=RSA256, keyVersion=2, signature=<base64>` |
| `Content-Type` | Yes | `application/json; charset=UTF-8` |
| `Request-Time` | Yes | ISO 8601, e.g. `2019-04-04T12:08:56+08:00` |
| `Connected-AccountId` | Conditional | Required while the platform's client operates a business account |

## Request parameters

### Endpoint constraints

- Specify exactly one of `transferFromAmount.value` and `transferToAmount.value`.
- When specifying the amount of beneficiory, `transferFromAmount` only transmit `currency`
- `transferToAmount` Pass only when specifying the payer amount `currency`

### TransferToMethod Object

| Field | Type | Required | Description                                                                                       |
|-------|------|----------|---------------------------------------------------------------------------------------------------|
| `paymentMethodType` | String | **Yes** | `BANK_ACCOUNT_DETAIL` (card details), `BENEFICIARY_TOKEN` (token), `ALIPAY_CN_DETAIL` (Alipay account details), `WALLET_ACCOUNT_DETAIL` (wallet account) or `REFERENCE_ALIPAY_CN` (associate Alipay wallet) |
| `paymentMethodMetaData` | String | Conditional | Card Details Mode required (BankAccountPaymentMethodDetail JSON). Alipay Account Details Mode. walklet account Mode required (WalletAccountDetail JSON) |
| `paymentMethodId` | String | Conditional | Use beneficiaryToken for token mode, referenceCustomerId for linked Alipay wallet mode, or walletAccountId for wallet account mode.         |

### PaymentMethodMetaData Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `bankAccountName` | String | Conditional | Account name (English) |
| `bankAccountNo` | String | **Yes** | Bank account number/card number |
| `bankName` | String | Conditional | Bank name |
| `bankBIC` | String | Conditional | SWIFT Code |
| `bankCountryCode` | String | Conditional | Country Code (ISO-3166) |
| `beneficiaryType` | String | No | beneficial type |

### WalletAccountDetail Object

Fields under Wallet Account Mode `paymentMethodMetaData` (JSON:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `walletFullName` | String | No | wallet account name of the holder |
| `walletAccountNo` | String | No | Wallet account number |
| `walletBrandName` | String | No | Wallet brand name (e.g. GCASH) |
| `walletCountryCode` | String | No | Wallet Country Code (ISO-3166, 2-bit letters, e.g. PH) |

## PROCESSING status

`resultCode=PROCESSING` You must call inquiryPayout poll.

## Error codes

### Non-retryable (resultStatus=F)

`PARAM_ILLEGAL`, `PROCESS_FAIL`, `INVALID_SIGNATURE`, `CARD_INFO_NOT_MATCH`, `BALANCE_NOT_ENOUGH`, `AMOUNT_EXCEED_LIMIT`, `AVAILABLE_QUOTA_NOT_ENOUGH`, `QUOTE_EXPIRED`, `REPEAT_REQ_INCONSISTENT`

### Retryable (resultStatus=U)

`UNKNOWN_EXCEPTION`, `REQUEST_TRAFFIC_EXCEED_LIMIT`, `FEE_EXCEPTION`

## Cross-currency payout workflow

For cross-currency payouts, call consultPayout to obtain an FX quote (quoteId), then pass it to createPayout.

1. **Call consultPayout** Get quoteId (see `../consult-payout/GUIDE.md`)
2. **Extract from response quoteId** ： `response.transferToDetail.transferQuote.quoteId`
3. **Call createPayout** Time-in `transferToDetail.transferQuote.quoteId = quoteId`
4. **If returns PROCESSING**, call inquiryPayout poll final status

> Note: quoteId Expiration time (quoteExpiryTime) requires re-call consultPayout to get new quit.

## beneficial

createPayout Supports five mutually reinforcing forms of beneficial (paymentMethodType:

### 1. Card Details Mode (BANK_ACCOUNT_DETAIL)

Directly forward bank card details for unbound scenes.

- `paymentMethodType` = `BANK_ACCOUNT_DETAIL`
- `paymentMethodMetaData` = `BankAccountPaymentMethodDetail` object (required `bankAccountNo`)

### 2. Card token mode (BENEFICIARY_TOKEN)

Use binding token, applicable to binding scenes that have been bound through bindBeneficiary.

- `paymentMethodType` = `BENEFICIARY_TOKEN`
- `paymentMethodId` = `beneficiaryToken` (accessed through bindBeneficiary)

### 3. Alipay Account Details Mode (ALIPAY_CN_DETAIL)

Payout to Alipay account, `paymentMethodMetaData` empty object is fine.

- `paymentMethodType` = `ALIPAY_CN_DETAIL`
- `paymentMethodMetaData` = `BankAccountPaymentMethodDetail` object (required `bankAccountNo`)

### 4. Link to Alipay Wallet Mode (REFERENCE_ALIPAY_CN)

Payout to associated Alipay wallet, passed through `paymentMethodId` `referenceCustomerId`.

- `paymentMethodType` = `REFERENCE_ALIPAY_CN`
- `paymentMethodId` = `referenceCustomerId`

### 5. Wallet account mode (WALLET_ACCOUNT_DETAIL)

Payout to wallet account, pass wallet account details through `paymentMethodMetaData`.

- `paymentMethodType` = `WALLET_ACCOUNT_DETAIL`
- `paymentMethodMetaData` = `WalletAccountDetail` Object JSON (includes `walletFullName`, `walletAccountNo`, `walletBrandName`, `walletCountryCode`)

## Integration

Follow the [common integration guide](../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
