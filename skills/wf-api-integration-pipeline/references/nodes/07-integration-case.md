# Step 7 · Plan acceptance tests

> Corresponds to Harness step `integration_case` (skill: wf-integration-case).

**Goal.** Retrieve the required Developer Center acceptance cases for the application. Build a one-to-one plan that orders cases by business dependencies and translates the server's description into pass criteria for each step.
**Completion criteria.** The customer has confirmed the plan and the plan file is saved.

## Requirements

1. **Use the server as the sole source.** Run `acceptance cases` first. Never invent cases from code, documentation, templates, or conversation history.
2. **Preserve one-to-one coverage.** Include every server case with the original `caseOrderId`, even if it seems irrelevant or duplicated. Include all listed steps and their original `nodeDefineId` values. Keep the case and step counts unchanged.
3. **Preserve step order.** Keep each case's steps in ascending order of the server's `step` field. Only the order between cases may change.
4. **Translate the pass criteria.** Derive `expect` solely from `description`, `checkPoints`, and `expectedResults` for the step. Keep the server's conditions unchanged.
5. **Use customer-visible results.** Keep internal resultCodeIds such as `IPAY_RS_*` out of `expect`. Use verifiable outcomes such as `resultStatus=S`, a returned `payoutId`, or `PROCESSING`. Use the current server data for all assertions.

## Step 1: Pulling is required

```bash
worldfirst acceptance cases --client-id <ClientId> --json
```

`data` contains `caseCount` and `cases[]`. Each case includes `caseOrderId`, `caseDefineId`, `groupName`, `name`, `description`, `status`, `flowOrderId`, `interfaceUrl`, and `steps[]`. Each step includes `nodeDefineId`, `step`, `name`, `nodeType`, `description`, `checkPoints`, `expectedResults`, `interfaceUrl`, `requestMethod`, and `status`. The server already filters the required cases and customer-actionable steps. Use the complete returned set.

- Command failed (no login, application is not authorized, network error): stop after explanation (no login  finish CLI authorization. Apply unauthorised  `worldfirst login --reauth` ticking application), never switch to other sources for example.
- `caseCount=0`: Inform "Developer Center that the application has not yet been generated, please continue with the interface selection and case initialization of the Developer Center", stop.

## Step 2: Sorting by operational relevance

Order the cases by business data flow. Resources, records, and quotes from upstream cases become inputs or verification data for downstream cases. Follow the usual workflow using only the cases returned by the server. Skip missing stages without inventing cases.

| The scene's main line. | Execute by Case Order |
|---|---|
| Payments / Transfers | Check balance  preparation for lock price / status pre-payment  Create payment  Query payment  Current review  Status check |
| On-the-shelf exchange | quitte setlement setlement  Balance review |
| forward foreign exchange | Create forward  Forward query  Setlement |
| Cardholder and Card | Create cardholdr — open card — card queries — card transactions |
| Global recording account | Opening account  Account query (update/ close) |
| Collections / Accounts | Check the ledger. Check the bill list. |

- `execOrder` Numbering continues from 1 to overwrite all cases, do not repeat.
- Reliance sequences. Undependable lines behind the main line, press `groupName` to gather, to facilitate the client's continuous operation by module.
- The case already `status=FINISH` is also retained (1:1) and may be placed at the end.
- `scenario` Fill out the business scene name, and try to be as close to each other as possible for the same scene.

## Step 3: step by step translation pass conditions

Use the step's `description`, `checkPoints[]`, and `expectedResults[].description`. `successTip` can supply extra context. Write one or two sentences in Chinese describing the action and what constitutes a pass. For example, specify that creating the payout succeeds when the response contains `resultStatus=S`, includes `payoutId`, and reports `PROCESSING` or `SUCCESS` if the server lists those conditions.

- The status given in the service-end description, the field value is kept as it is, and no more stringent or looser.
- If the description is vague, only those parts that are translated can be noted at the end "based on the interface document response note." Description is empty. "Calming the interface document response statement to determine the call success (the service does not provide a more detailed checkpoint).

## Step 4: Self-check (article-by-article check before presentation)

- Scheme Case = `caseCount`. Each `caseOrderId` from CLI returns, no repetition, no omissions, no creation.
- Number of steps per case = number of service end `steps`, `nodeDefineId` pools are identical.
- `execOrder` is a continuous integer of 1.N.
- Each `expect` is not empty and does not contain internal result numbers.

## Step 5: Presentation of the programme and recognition

Summarize the ordering, including the required case count, the main business sequence, and independent cases. Group by scenario in a read-only table with execution order, case name, step names, and pass criteria. Ask the customer to confirm or request adjustments.

Allowed adjustments **There are only two types.**:

- Reorder the execution order (e.g. "check state before transfer")  Rehearsal `execOrder`, re-show the complete scheme.
- Adjust scene classification or translation language Update `scenario` / `expect`, re-show complete scheme.

Decline requests to add, delete, merge, or split cases, to add or remove steps, or to change the server's pass criteria. Explain that the Developer Center determines the case set, steps, and conditions. Offer to adjust case order instead. Keep every `caseOrderId` and `nodeDefineId` unchanged.

## Step 6: Conservation scheme

After the customer confirms, run `acceptance cases` again and repeat the one-to-one check from step 4. Rebuild the plan from the latest results if the server's case list has changed. If the check passes, save the plan and update the progress file with `acceptance.planFile`, `acceptance.confirmedAt`, and the step status `DONE`.

### Plan file

Path `<Workspace-Root>/.worldfirst/acceptance-plan.json`. Only the value added of AI (order, scenario, condition). Use an example, describe, describe, and use the most recent return of the service 's end when defining fields such as the interface path, and not rewrite here:

```json
{
  "clientId": "SANDBOX_XXXXXXXX",
  "confirmedAt": "2026-11-19T11:00:00+08:00",
  "caseCount": 2,
  "cases": [
    {
      "caseOrderId": "<server caseOrderId as returned>",
      "execOrder": 1,
      "scenario": "single payout happy path",
      "name": "<server case name for display>",
      "steps": [
        { "nodeDefineId": "<server nodeDefineId as returned>", "name": "<step name>", "expect": "<pass criteria translated from the server description>" }
      ]
    }
  ]
}
```

Saved Output Summary: All Ns are identified as having to perform test cases (consistent with Development Center), show the execution order by table, scenario, by example, step. Ask whether to enter the execution integration case.

## Scope

- Client requests to delete or merge the case: refuse by the words above, and offer "reordering the execution" instead.
- Clients ask business rules questions other than service-end usage: state that "the details are based on the WorldFirst official document", do not make up, or change the list of cases accordingly.
