# Global Distribution Module (Payout)

## Official documentation

- [WorldFirst Developer Document - Payout](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/payout)
- [consultPayout](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_payout) | [createPayout](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_payout) | [inquiryPayout](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_payout) | [notifyPayout](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_payout)

## Endpoints


| Endpoint         | Directory              | Description                                                             |
| ------------ | ----------------- | ---------------------------------------------------------------- |
| Counselling | `consult-payout/` | Call consultPayout interface, consulting fees, check card template, get cross-currency FXQote |
| Create Payout     | `create-payout/`  | Call createPayout interface, payout to bank card or e-wallet                   |
| Query payout Results | `inquiry-payout/` | Call inquiryPayout interface, query payout order status                          |
| Payout, call the results. | `notify-payout/`  | Receive notifyPayout callback, WorldFirst proactively informs transfer results                   |

## Integration workflow

### Same-currency payouts

1. Call createPayout Launch e-dispatch
2. Call inquiryPayout poll final status when responding to `resultCode=PROCESSING`
3. Also receive via `transferNotifyUrl` asynchronous notification

### Cross-currency payouts

1. Call consultPayout to get the FX quote (quoteId).
2. `transferToDetail.transferQuote.quoteId` for sending quoteId into createPayout
3. Call inquiryPayout poll final status when responding to `resultCode=PROCESSING`

## Field reference

The full nested object field definition can be found in [field-reference.md](field-reference.md).

## Implementation notes

- Choose exactly one of the five supported payment methods.
  - Card Details Mode (BANK_ACCOUNT_DETAIL) - Send Bankcard details directly
  - Card token mode (BENEFICIARY_TOKEN) - use bound token from beneficial
  - Alipay Account Details Mode (ALIPAY_CN_DETAIL) - Payout to Alipay Account
  - Linked payment purse mode (REFERENCE_ALIPAY_CN) - paid wallets sent from association
  - Wallet Account Mode (WALLET_ACCOUNT_DETAIL) - Issued to Wallet Account
- Specify exactly one of `transferFromAmount.value` and `transferToAmount.value`.
- When the receiving currency is CNY, `businessSceneCode` must be filled in
- Cross-currence payout must first call consultPayout to fetch quoteId, quoteId has exit time (quoteExpiryTime)
- inquiryPayout has two layers of results: `result` (API Call Level) and `transferResult` (payout order level)
- Poll strategy: maximum 7 times, exponential backoff (5/10/20/40/80/160/320 minutes)

## Integration

Press [common integration guide](../common/README.md) Configure HTTPS and authenticate, and open the target `GUIDE.md` with `payloads.schema.json` from the interface list.
