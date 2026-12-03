# Confirmation Letters Module

## Official documentation

- [WorldFirst Developer Document - Contribution Letters Overview](https://docs.worldfirst.com/wfdocs/api-sdk/confirmation_letters_overview)
- [Create a Confirmation Letter](https://docs.worldfirst.com/wfdocs/api-sdk/create_a_confirmation_letter) | [Query a Confirmation Letter](https://docs.worldfirst.com/wfdocs/api-sdk/query_a_confirmation_letter)

## Endpoints

| Endpoint | Directory | Description | Endpoint |
|------|------|------|----------|
| Can not open message | `create-confirmation-letter/GUIDE.md` | Create confirmation downloading task (asynchronous processing) | `POST /api/open/v1/confirmationLetters/create` |
| Query confirmation | `query-confirmation-letter/GUIDE.md` | Query tasks status, get presignaure download links | `POST /api/open/v1/confirmationLetters/query` |

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Implementation notes

### create_a_confirmation_letter
- `requestId` is the idempotency key. Use a unique value, such as UUID, for each request to prevent duplicate tasks on retries.
- `confirmationLetterType` Two types of support:
  - `STATEMENT_DETAIL_LETTER`: Certificates of transactions based on the records of the status record, to be provided `statementDetailLetterParams`
  - `ACCOUNT_VERIFICATION_LETTER`: global account validation information to be provided `accountVerificationLetterParams`
- `statementDetailLetterParams.electronicallySigned` Default is `false` (no electronic signature)
- `statementDetailLetterParams.language` Default is `EN_GB`, max. 10 characters
- Qus is `PROCESSING` after creation of the task, the result is to be obtained by querying the interface poll

### query_a_confirmation_letter
- `id` The only task identifier to return when creating the task
- Returns `downloadUrl` and `downloadUrlExpiresAt` when task status `SUCCESS`
- Returns `failureCode` and `failureMessage` when task status `FAIL`
- Download links as pre-signatures URL, please finish downloads before expiry

## Enum reference

### ConfirmationLetterType (type of confirmation)
- `STATEMENT_DETAIL_LETTER`: Certificates of transactions based on the records of the status record, to be provided `statementDetailLetterParams`
- `ACCOUNT_VERIFICATION_LETTER`: global account validation information to be provided `accountVerificationLetterParams`

### TaskStatus (Task status)
- `PROCESSING`: Task processing, returns by `create` and `query` interfaces
- `SUCCESS`: Mission successfully completed, `downloadUrl` can be obtained, returned by `query` interface and `confirmationLetters.SUCCESS` webhook
- `FAIL`: The task failed, viewing `failureCode` and `failureMessage` for details, returned by the `query` interface and `confirmationLetters.FAIL` webhook
