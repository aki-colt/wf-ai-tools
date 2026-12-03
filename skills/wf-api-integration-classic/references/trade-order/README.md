# Transaction Management Module

## Official documentation

- [WorldFirst Developer Document - Trade Order](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/trade_order)
- [submitTradeOrder](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/submit_trade_order) | [inquiryTradeOrder](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_trade_order) | [notifyTradeOrder](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_trade_order)

## Pre-Generation Question (MUST ASK)

**Yes.** Ask the user before generating the code:

**What business scenes do you need to support?**

| Scenario | Description | Interface to be generated |
|------|------|---------------|
| PAY_INTO_CHINA B2C FX conversion | Upload B2C transaction order for FX conversion | All three interfaces: submitTradeOrder, inquiryTradeOrder, notifyTradeOrder |
| CREATE_B2B_ORDERS (B2B order association) | Uploading B2B order association funds | Only submitTradeOrder |
| Both. | Generate a full package | All three interfaces, inquiryTradeOrder and notifyTradeOrder labels only apply to PAY_INTO_CHINA |

## Endpoints

| Endpoint | Directory | Description |
|------|------|------|
| Submit transaction | `submit-trade-order/` | Call submitTradeOrder interface, upload transaction order (B2C/ B2B) |
| Query order result | `inquiry-trade-order/` | Call inquiryTradeOrder interface, query upload results (PAY_INTO_CHINA only) |
| Trade order notification | `notify-trade-order/` | Processing WF Astral callback notifications (only PAY_INTO_CHINA) |

## Integration workflow

### PAY_INTO_CHINA B2C FX conversion

1. Call submitTradeOrder Upload transaction order (sceneCode=`PAY_INTO_CHINA`)
2. If resultStatus = U (UNKNOWN_EXCEPTION), use former requestId to try again
3. Call inquiryTradeOrder (using the same requestId) if you need to actively query the result
4. Or receive the WF asynchronous callback through notifyUrl.

### CREATE_B2B_ORDERS (B2B order association)

1. Call submitTradeOrder Upload order (sceneCode=`CREATE_B2B_ORDERS`)
2. Fetching in response acceptOrderId

## Field reference

The full nested object field definition can be found in [field-reference.md](field-reference.md).

## Implementation notes

- sceneCode Decides that required field collection: PAY_INTO_CHINA to be sent merchant/seller/buyer. CREATE_B2B_ORDERS to be sent bizContractInfo/isUsedForExchange
- tradeOrders ceiling: B2C Up to 100, B2B up to 10, exceeding the number of instalments required
- inquiryTradeOrder Must use the same submitTradeOrder as requestId
- Verify the signature before processing notifyTradeOrder. If verification fails, withhold SUCCESS.
- notifyTradeOrder uses requestId as its idempotency key to prevent duplicate processing.
- tradeCountry / deliverCountry cannot be BY (Belarus) or RU (Russian Federation)

## Integration

Press [common integration guide](../common/README.md) Configure HTTPS and authenticate, and open the target `GUIDE.md` with `payloads.schema.json` from the interface list.
