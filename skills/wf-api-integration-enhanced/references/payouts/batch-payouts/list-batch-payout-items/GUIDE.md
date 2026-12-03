# List Batch Payout Items

> Specification source: [Official list_batch_payout_items](https://docs.worldfirst.com/wfdocs/api-sdk/list_batch_payout_items). Check date: 2026-11-18.
> Read the [module README](../README.md) before generating code. Use the official field names, case, required-field conditions, and error codes for this endpoint.

`POST /api/open/v1/batchPayouts/listItems`

Retrieves a paginated list of items in a batch payout. Use this endpoint to inspect the validation, execution, or failure state of each item; filter by [BatchPayoutItemStatus](https://docs.worldfirst.com/wfdocs/api-sdk/batch_payouts_overview.md#qo8r6) to focus on items that require attention (for example, INVALID items awaiting cleanup or FAILED items to be investigated).

See [payloads.schema.json](payloads.schema.json) for the request (root) and response (`#/$defs/response`) fields and descriptions.

## Error Codes

| resultCode | resultStatus | resultMessage | Troubleshooting |
| --- | --- | --- | --- |
| SUCCESS | S | Success | N/A |
| PARAM_ILLEGAL | F | Illegal parameters exist. | Verify `id`, `limit` (1 - 100), and `cursor` format; check that `status` matches an accepted enum value. |
| AUTHORIZATION_NOT_EXIST | F | The authorization does not exist. | Confirm the OAuth authorization is still active for the target account. |
| BATCH_NOT_EXIST | F | The batch payout does not exist. | Confirm `id` matches a batch returned by \[Create a Batch Payout\](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_batch_payout). |
| PROCESS_FAIL | F | A general business failure occurred. | Retry with the same `cursor`; if the issue persists, contact WorldFirst support. |

## whole field

Below are the Query a Payout response field (remove the outer layer result and change the id to itemId). The batch entry may also be accompanied by requestId. Its status uses BatchPayoutItemStatus.

#### itemId (string)

WorldFirst-assigned unique payout ID. Use this ID for subsequent query calls.

#### status (string)

Current payout status. See [PayoutStatus](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#iyEQy).

#### failureCode (string)

Failure reason code. Returned when status is FAILED. Inspect this field to determine the cause and whether to retry.

#### failureMessage (string)

A plain-text description of the failure reason. Returned when status is FAILED.

#### businessSceneCode (string)

Business scene code for this payout. See [BusinessSceneCode](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#UqJiZ).

#### purposeCode (string)

Payment purpose code applied. See [PurposeCode](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#XOHdL).

#### sourceAmount (Amount)

Source currency amount debited from the payer's account. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### payoutAmount (Amount)

Target currency amount received (or to be received) by the beneficiary. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### transferQuote (Quote)

Exchange rate applied to this payout. Returned for cross-currency payouts.

##### quoteId (string)

Quote ID used for this payout.

##### currencyPair (string)

Currency pair (e.g., HKD/USD). Two ISO 4217 three-letter codes joined by /.

##### clientRate (decimal)

Applied exchange rate. Up to 6 decimal places.

##### effectiveAt (datetime)

Time when the rate became effective. ISO 8601 extended format.

##### expiresAt (datetime)

Time when the quote expires. ISO 8601 extended format.

#### payer (Payer)

Payer information recorded for this payout.

##### balanceType (string)

Payer account type. Default: BALANCE.

##### accountNumber (string)

Payer account number.

##### region (string)

Payer's country/region. ISO 3166 two-letter code.

##### phone (string)

Payer's phone number.

##### email (string)

Payer's email address.

##### name (UserName)

Payer's legal name. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

##### address (Address)

Payer's mailing address. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### beneficiary (Beneficiary)

Beneficiary information recorded for this payout.

##### referenceBeneficiaryId (string)

External beneficiary reference ID assigned by your system. Use this only if you want to declare recipient info/quota for CNY settlement.

##### region (string)

Beneficiary's country/region if beneficiaryId/referenceBeneficiaryId is not provided. ISO 3166 two-letter code.

##### phone (string)

Beneficiary's phone number.

##### email (string)

Beneficiary's email address.

##### city (string)

Beneficiary's city.

##### address (string)

Beneficiary's street address.

##### accountType (string)

Beneficiary account type. See [AccountType](https://docs.worldfirst.com/wfdocs/api-sdk/beneficiaries_overview.md#OvdvT).

##### entityType (string)

Beneficiary entity type if beneficiaryId/referenceBeneficiaryId is not provided.

##### relationType (string)

Relationship between payer and beneficiary if beneficiaryId/referenceBeneficiaryId is not provided.

##### beneficiaryId (string)

Beneficiary ID.

##### bankDetails (BankDetail)

Bank account details of the recipient.

###### accountNumber (string)

Bank account number.

###### iban (string)

International Bank Account Number (IBAN). Used for SEPA and IBAN-based transfers.

###### bankBIC (string)

SWIFT/BIC code of the receiving bank.

###### routingNumber (string)

Local clearing routing number (e.g., ABA routing number for ACH transfers).

###### bankName (string)

Receiving bank name.

###### bankLocalName (string)

Bank name in local language.

###### branchBankName (string)

Branch bank name.

###### bankBranchCode (string)

Bank branch code.

###### bankAccountLocalName (string)

Account holder's name in local language.

###### bankAddress (string)

Bank's address.

###### beneficiaryDepositType (string)

Beneficiary deposit category.

###### cardClientCode (string)

Beneficiary ID document type.

###### cardClientId (string)

Beneficiary ID document number.

###### beneficiaryTIN (string)

Beneficiary Tax Identification Number (TIN).

###### beneficiaryAccountNumberType (string)

Beneficiary account number type.

##### walletDetails (WalletDetail)

E-wallet account details.

###### walletAccountType (string)

Wallet account type. See [WalletAccountType](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#TpMpT).

###### accountNumber (string)

Wallet account number.

###### walletBrandName (string)

Wallet brand. See [WalletBrandName](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#lZBBs).

###### iban (string)

IBAN for the wallet account, if applicable.

#### feeAmount (Amount)

Total service fee charged for this payout. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### feeItemList (array)

Itemized fee breakdown. Returned when multiple fee components apply.

##### feeItemType (string)

Fee item type. See [FeeItemType](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#gOAUt).

##### feeItemAmount (Amount)

Fee amount for this item. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### originalFeeRate (string)

Original fee rate before any promotional discounts.

#### feeRate (string)

Actual fee rate after promotional discounts are applied.

#### originalFeeAmount (Amount)

Original service fee before promotional discounts. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### discountFeeAmount (Amount)

Promotional fee reduction amount. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### returnedAmount (Amount)

Amount returned to the payer. Returned when status is RETURNED. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### returnedAt (datetime)

Timestamp when the funds were returned to the payer. Returned when status is RETURNED. ISO 8601 extended format. See [Data Types](https://docs.worldfirst.com/wfdocs/api-sdk/data_types.md).

#### promotionList (array)

Active promotions applied to this payout.

##### promotionName (string)

Promotion name.

##### promotionType (string)

Promotion type.

-   `FEE_DISCOUNT`: Service fee discount.

##### activeTime (datetime)

Promotion activation time. ISO 8601 extended format.

##### expiredTime (datetime)

Promotion expiration time. ISO 8601 extended format.

#### fvtPreference (string)

Full Value Transfer preference of the payout.

-   `NEED_FVT`: Request Full Value Transfer.

#### oboPreference (string)

On-Behalf-Of routing preference of the payout.

-   `NEED_OBO`: Route the payout on behalf of the specified payer.
-   `NO_OBO`: Do not use On-Behalf-Of routing.

#### paymentType (string)

Payment channel type used for this payout.

-   `LOCAL`: Local clearing.
-   `CROSS`: Cross-border wire transfer via SWIFT.

#### paymentNetwork (string)

Specific clearing network used. See [PaymentNetwork](https://docs.worldfirst.com/wfdocs/api-sdk/payouts_overview.md#UFKUW).

#### reference (string)

Bank transfer reference text.

#### transferMemo (string)

Internal transfer memo.

#### additionalInfo (PayoutAdditionalInfo)

Supplementary business fields for this payout.

##### needMigrateMaterial (boolean)

Whether settlement materials were migrated.

## Request headers and authentication

Set the headers for the application's authentication mode. RSA requests use `Client-Id`, `Request-Time`, and `Signature`. Verify the signature against the raw response before parsing it. For delegated accounts, send either `account-id` or `access-token` as specified by the endpoint, at most one per request. See the [common authentication guide](../../../common/README.md).

The client sends a single request. The caller validates business parameters against this contract and handles idempotent retries or asynchronous polling. Avoid logging full requests, full responses, card numbers, CVVs, tokens, download URLs, or RFI materials.

## JSON request example

```json
{
  "id": "20260808BATCH00001",
  "limit": 20,
  "status": "FAILED"
}
```

## JSON response example

```json
{
  "result": {
    "resultCode": "SUCCESS",
    "resultStatus": "S",
    "resultMessage": "success"
  },
  "items": [
    {
      "requestId": "req_item_20260808_0003",
      "itemId": "item_20260808_0003",
      "status": "FAILED",
      "businessSceneCode": "THIRD_PARTY_PAYOUT",
      "payer": {
        "balanceType": "BALANCE",
        "region": "SG"
      },
      "beneficiary": {
        "accountType": "BANK_ACCOUNT",
        "beneficiaryId": "ben_****0003"
      },
      "sourceAmount": {
        "value": 300000,
        "currency": "USD"
      },
      "payoutAmount": {
        "value": 300000,
        "currency": "USD"
      },
      "feeAmount": {
        "value": 500,
        "currency": "USD"
      },
      "purposeCode": "SAL",
      "reference": "PAYROLL-2026-08-003",
      "failureCode": "INSUFFICIENT_BALANCE",
      "failureMessage": "Insufficient balance to fund this payout. Top up the account and create a new batch for the failed items."
    }
  ],
  "nextCursor": "eyJpdGVtU2VxIjoyMH0="
}
```

## Integration

Follow the [common integration guide](../../../common/README.md) to send the HTTPS request with your chosen language's HTTP client.
