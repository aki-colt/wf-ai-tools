# Card management module

Official specification: [Overview](https://docs.worldfirst.com/wfdocs/api-sdk/cards_management_overview). Check date: 2026-11-18.

## Endpoints

| Endpoint | GUIDE Path | Endpoint |
|---|---|---|
| `create_a_card` | [create-a-card/GUIDE.md](create-a-card/GUIDE.md) | `POST /api/open/v1/issuing/cards/create` |
| `query_a_card` | [query-a-card/GUIDE.md](query-a-card/GUIDE.md) | `POST /api/open/v1/issuing/cards/query` |
| `list_cards` | [list-cards/GUIDE.md](list-cards/GUIDE.md) | `POST /api/open/v1/issuing/cards/list` |
| `query_card_sensitive_info` | [query-card-sensitive-info/GUIDE.md](query-card-sensitive-info/GUIDE.md) | `POST /api/open/v1/issuing/cards/querySensitiveInfo` |
| `update_a_card` | [update-a-card/GUIDE.md](update-a-card/GUIDE.md) | `POST /api/open/v1/issuing/cards/update` |

## Integration workflow and scope

- Creating interfaces currently only supports `cardBrand=MASTERCARD`, `mediaType=VIRTUAL`. The overview of VISA/PHYSICAL is a resource list that does not represent creating interface support. cardholderId is optional, budgetId can only be set when creating.
- email/mobilePhone/billingAddress create default step. PENDING is not activated, should be Queryed to ACTIVE/FAILED. enableSyncActivation/threeDsFrictionless is only for creation request.
- Update must be with requestId and id, only the field to be changed. transactionLimits/authorizationControl is a whole replacement. Only ACTIVE/FROZEN/CANCELLED. Unreversible.
- The limit is divided by currency (up to 5 groups, current USD), with a maximum of 4 cycles per group. rangeAmount is Long mini crisis units, at least 1. Input models do not contain read-only usedAmount/remainAmount.
- The MCC allowlist and denylist are mutually exclusive. `allowedAuthTimes` must be at least 1. Activation must be in the future, and cancellation must be later than activation.
- Normal query returns the mask card number, and sensitive query returns the complete PAN/CVV / value period. Sensitivity responses and any JSON serialization results shall not record logs or write anomalies. toString Fixed desensitization, which must be retained when matching Lombok. The example mask in the response shall not be used as a true return contract.

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Enum reference


### CardStatus

|  |  |
| --- | --- |
| **Value** | **Description** |
| `PENDING` | Card application submitted, awaiting review or production. |
| `ACTIVE` | Card is activated and ready for transactions. |
| `FROZEN` | Card is frozen; transactions are paused and can be resumed. |
| `FAILED` | Card creation failed. Terminal state. |
| `CANCELLED` | Card cancelled. Terminal state. |

### MediaType

|  |  |
| --- | --- |
| **Value** | **Description** |
| `VIRTUAL` | Virtual card. |
| `PHYSICAL` | Physical card. |

### CardBrand

|  |  |
| --- | --- |
| **Value** | **Description** |
| `VISA` | Visa network. |
| `MASTERCARD` | Mastercard network. |

### TransactionInterval

|  |  |
| --- | --- |
| **Value** | **Description** |
| `PER_TRANSACTION` | Per-transaction limit. |
| `DAILY` | Daily limit. |
| `MONTHLY` | Monthly limit. |
| `ALL_TIME` | Lifetime limit for the card. |
