# 批量代发（Batch Payouts）模块

官方规格：[概览](https://docs.worldfirst.com/wfdocs/api-sdk/batch_payouts_overview)；核对日期：2026-11-18。

## 接口列表

| 接口 | GUIDE 路径 | Endpoint |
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

## 集成流程与边界

- 使用原生 `batchPayouts` 9 个接口，不能用循环单笔代发伪装批量 API。
- 创建空批次（INIT）→ 每次添加 1–10 项（每批最多 100 项）→ 计算 → 全部项通过校验且至少 1 项 → 提交 → 查询批次和逐项结果。添加返回成功也可能包含 INVALID 项。
- `COMPLETED` 仅表示所有项终态，可能部分成功；逐项区分 SUCCESS / FAILED / RETURNED / CANCELLED / REJECTED。不要套用单笔代发的 FAIL / RETURN 枚举。
- 计算金额、费用及汇率仅供预览，不锁定最终执行价格。金额复用 `Amount`（Long 最小货币单位），`clientRate` 使用 BigDecimal。
- 创建批次及添加项分别保留自己的 requestId；重试保持原 ID 与原参数。提交结果未知先查询原批次，禁止换新 ID 重复付款。Service 不自动重试。
- INIT 可增删项、计算及删除草稿；仅 INIT / PENDING_APPROVAL 可取消。PROCESSING 后不能取消；审批在 WF 门户完成，本模块没有审批 API。
- `fvtPreference/oboPreference/paymentType/paymentNetwork` 在批次上设置；paymentType/paymentNetwork 成对提供。项级不能传 transferQuote；businessSceneCode 可由单项覆盖。
- 项结构及各场景必填条件见 [item-scenarios.md](item-scenarios.md)。本模块使用 BatchPayout 前缀领域类，避免覆盖旧单笔代发中字段不同的模型；仅复用 common 的 Amount/Address/UserName/Result。
- List 返回的 itemId 可作为单笔 Query a Payout 的 id。费用子项字段为 feeItemAmount，不是 feeAmount。

## 接入方式

按[通用接入指南](../../common/README.md)配置 HTTPS 和认证，从目标接口的 `GUIDE.md` 及同目录的 `payloads.schema.json` 获取请求和响应规则。

## 枚举参考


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
