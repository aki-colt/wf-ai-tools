# Catch payout (Batch Payouts) module

Official specification: [Overview](https://docs.worldfirst.com/wfdocs/api-sdk/batch_payouts_overview). Check date: 2026-11-18.

## Endpoints

| Endpoint | GUIDE Path | Endpoint |
|---|---|---|
| `create_a_batch_payout` | [create-a-batch-payout/GUIDE.md](create-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/create` |
| `add_items_to_a_batch_payout` | [add-items-to-a-batch-payout/GUIDE.md](add-items-to-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/addItems` |
| `remove_items_from_a_batch_payout` | [remove-items-from-a-batch-payout/GUIDE.md](remove-items-from-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/removeItems` |
| `list_batch_payout_items` | [list-batch-payout-items/GUIDE.md](list-batch-payout-items/GUIDE.md) | `POST /api/open/v1/batchPayouts/listItems` |
| `calculate_a_batch_payout` | [calculate-a-batch-payout/GUIDE.md](calculate-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/calculate` |
| `submit_a_batch_payout` | [submit-a-batch-payout/GUIDE.md](submit-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/submit` |
| `query_a_batch_payout` | [query-a-batch-payout/GUIDE.md](query-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/query` |
| `delete_a_batch_payout` | [delete-a-batch-payout/GUIDE.md](delete-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/delete` |
| `cancel_a_batch_payout` | [cancel-a-batch-payout/GUIDE.md](cancel-a-batch-payout/GUIDE.md) | `POST /api/open/v1/batchPayouts/cancel` |

## Integration workflow and scope

- Use native `batchPayouts` 9 interfaces, cannot use loop single payout to disguise batch API.
- Create empty batch (INIT)  Add 1–10 items (up to 100 items per batch)  Calculate all items verified and submitted at least 1 item  Query batch and item by item results. Adding a return success may also contain INVALID item.
- `COMPLETED` only indicates that all entries final status may be partially successful. Distinguishing SUCCESS/ FAILED/ RETURNED/ CANCELLED/ REJECTED. Do not apply the single payout FAIL/ RETURN list.
- Calculate the amount, cost and exchange rate for preview only, without locking in the final execution price. Amount reuse `Amount` (Long mini crisis unit), `clientRate` use BigDecimal.
- Create batch and add items to keep their requestId. Retry to keep ID and original parameters. Submit results unknownly search for original batch, prohibit new ID duplicate payments. Service does not try again automatically.
- INIT Additional entries, calculation and deletion of drafts. Only INIT / PENDING_APPROVAL may be cancelled. PROCESSING may not be cancelled. Approval is completed at the WF portal, and this module is not approved API.
- `fvtPreference/oboPreference/paymentType/paymentNetwork` Set up on batch ... paymentType/paymentNetwork as pairs of supply ... Division level cannot be passed transferQuote. businessSceneCode may be covered by a single item.
- See [item-scenarios.md](item-scenarios.md) for item structure and scenario-specific required fields. Use the BatchPayout prefix on domain types to avoid conflicts with existing single-payout types whose fields differ. Reuse only the common Amount/Address/UserName/Result type.
- List returned itemId as a single id for Query a Payout. Cost sub-field is feeItemAmount, not feeAmount.

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Enum reference


### BatchPayoutStatus

|  |  |
| --- | --- |
| **Value** | **Description** |
| `INIT` | Draft. Items can be added, removed, or re-priced; the batch itself can be deleted. |
| `PENDING_APPROVAL` | Submitted and awaiting an approver in the WF business/enterprise portal. |
| `PROCESSING` | Accepted for processing. Rates are locked, funds are held per item, and payouts are being dispatched. |
| `COMPLETED` | All items reached a terminal state (partial success is possible). |
| `REJECTED` | Batch was rejected by an approver. |
| `CANCELLED` | Batch was withdrawn or automatically cancelled after approval timed out. |

### BatchPayoutItemStatus

|  |  |
| --- | --- |
| **Value** | **Description** |
| `INIT` | Item is queued in the draft batch, awaiting submission or approval. |
| `INVALID` | Item failed pre-submission validation. Correct or remove the item before submitting the batch; every remaining item must be valid. |
| `PENDING_APPROVAL` | Item was submitted and its batch is awaiting approval. |
| `PROCESSING` | A payout order was created. Pass the item's `itemId` as `id` to Query a Payout for its latest status. |
| `CANCELLED` | Item was cancelled along with its batch when the batch was withdrawn, or removed while the batch was `INIT`. |
| `REJECTED` | Item was rejected along with its batch. |
| `SUCCESS` | Payout succeeded. |
| `FAILED` | Execution failed after submission; see `failureCode` / `failureMessage`. |
| `RETURNED` | Payout was dispatched but subsequently returned. |
