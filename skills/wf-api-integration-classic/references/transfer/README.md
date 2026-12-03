# WorldFirst Transfer Module (Transfer)

## Official documentation

- [WorldFirst Developer Document - Transfer](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/transfer)
- [consultTransfer](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/consult_transfer) | [createTransfer](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/create_transfer) | [inquiryTransfer](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/inquiry_transfer) | [notifyTransfer](https://developers.worldfirst.com/docs/alipay-worldfirst/worldfirst_enterprise_service/notify_transfer)

## Endpoints

| Endpoint | Directory | Description |
|------|------|------|
| Consultancy transfers | `consult-transfer/` | Call consultTransfer interface to get information on exchange rate, feed etc. before transfer |
| Home-to-house transfers | `create-transfer/` | Call createTransfer interface, transfer between WorldFirst accounts |
| Query transfer results | `inquiry-transfer/` | Call inquiryTransfer interface, query transfer results |
| Notification of transfer results | `notify-transfer/` | Receive notifyTransfer callback, process transfer results notifications from WorldFirst |

## Integration workflow

1. Call consultTransfer Advisory Transfer Information (optional)
2. Call createTransfer Launch Transfer
3. Call inquiryTransfer poll final status when responding to `resultCode=PROCESSING`
4. Transfer results are also sent through notifyTransfer asynchronous notifications, and the integrator needs to be able to call back to the interface to receive the notifications.

## Implementation notes

- Transfer to an aneurysm interface, `PROCESSING` status must poll
- `transferRequestId` is the idempotency key. Reusing ID with a different body returns `REPEAT_REQ_INCONSISTENT`.
- `businessSceneCode` Required `MULTI_ACCOUNT_TRANSFER`
- `value` for Amount is Long, mini crisis units (2 decimal currency x 100, 0 decimal currency x 1)

## Integration

Press [common integration guide](../common/README.md) Configure HTTPS and authenticate, and open the target `GUIDE.md` with `payloads.schema.json` from the interface list.
