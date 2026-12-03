# Step 8 · Run acceptance tests

> Corresponds to Harness Step `case_execution` (Harness is driven by front-end execution panels, AI only logs for determination. Here you are driven by the same rules in the dialogue).

**Goal.** Run each required case in the planned order. The customer's integration sends real sandbox requests. The agent finds each call in the logs and evaluates it against the plan, then checks the Developer Center's server state to confirm a pass.
**Completion criteria.** Every required case returned by `acceptance cases` has `status=FINISH`.

Tell the customer before execution that the agent's assessment is advisory. The Developer Center server determines whether a step passes.

## Precondition

1. The project file `.worldfirst/acceptance-plan.json` exists, and its `caseOrderId` collection is consistent with `acceptance cases`. Otherwise, go back to the integrated instance planning step.
2. The customer's integration must run with **sandbox** credentials from the system design. Make the webhook endpoint reachable for cases that require it. For local development, ask the customer to run `worldfirst listen --app-id <ClientId> --forward-to http://localhost:<port>` in a separate terminal.
3. Use the customer's integration code, such as the running service, an endpoint, or an existing script, for the API call. With explicit consent, you may run an existing entry point in their project. Keep resource commands, `post`, and `trigger` out of the acceptance execution path.

## Step 1: Synchronization progress

Run `worldfirst acceptance cases --client-id <ClientId> --json` and join the server results to the plan by `caseOrderId` and `nodeDefineId`. Use the latest server case names, step order, `interfaceUrl`, `requestMethod`, and status. Read case execution order and pass criteria from the plan. Show cases by `execOrder`, step counts, current status, and remaining failures. If all cases are `FINISH`, continue to Completion.

## Step 2: Execute the current case

Select the case with the lowest `execOrder` whose `status` is not `FINISH`. The customer may select a different case to run first.

1. **Only one case can run per application at a time.** If another case is `PROCESSING`, notify the customer and run `worldfirst acceptance cancel --case-order-id <other-case-order-id> --client-id <ClientId> --json` to free the slot. Completed steps retain their progress.
2. If the current case is not `PROCESSING`, start it with `worldfirst acceptance start --case-order-id <caseOrderId> --client-id <ClientId> --json`. Starting an already running case succeeds idempotently. Steps advance only with an active process.
3. As serviceend `step` ascends, step 3 is implemented for each step that is not `FINISH` for status. After all steps have been adopted, "All steps for example < name > have been notified that the case has passed" and enter the next instance.

## Step 3: Implementing a step

1. Show client: `Steps i/n · <step name>`, target interface `<METHOD> <path>`, pass condition `<expect>`.
2. Write down the start time T0 (current UTC time reduction by 2 minutes, tolerance for clock deviation), and ask the client to launch this call with an integrated code, and tell you when it is done.
3. Query request log:

   ```bash
   worldfirst logs api --app-id <ClientId> --env SANDBOX --start <T0 RFC3339> --size 50 --json
   ```

   Expand `logDateGroups[].logMessages[]`, filter the record of the target interface, process from new to old as requested:
   - Path matching. Strip the scheme, host, query, and leading and trailing slashes. Compare `requestMessage.url` with `interfaceUrl` case-insensitively. An exact match or one path ending in the other is a match.
   - Method matching. Require the methods to match if both sides provide one.
   - Step `interfaceUrl` is not an external path starting with `/` (e.g. an internal interface name or event code) that cannot be matched from the request log: Event encoding step recheck `worldfirst logs notify --app-id <ClientId> --env SANDBOX --start <T0> --json`, whether the notification is delivered, whether the client endpoint should be successful. The rest is directly based on the service end progress of step 5, and the client is informed.
4. No hits on the log: tell the client that "not having caught the call of < METHOD path", point to common reasons (with production or incorrect documentation, wrong gateway address, request failed before reaching the gateway, log slightly delayed), ask the client to confirm and retry, or to re-examine at a moment.
5. **Decision** (Accessing the record of a life by article until one passes):
   - Use the stated pass criteria as the sole basis. Preserve all conditions and add none.
   - Parsing `responseMessage.responseBody` (possibly a transposition JSON string, one layer to be parsed) and asserting a business field under pass conditions. Not based on a field such as top level access or internal result code.
   - Logs clearly belong to other interfaces, or are judged not to pass and indicate missing points when information is insufficient to judge.
   - The client 's conclusions and key basis are first told in one sentence (only relevant fields are taken, not entire dump requests/ response to the report).
6. **Check server for determination through**: Execute `worldfirst acceptance detail --case-order-id <caseOrderId> --client-id <ClientId> --json`, steps to find the `nodeDefineId`:
   - `status=FINISH` This step is adopted, and the next step is taken.
   - If the step is not `FINISH`, allow about 10 seconds for the asynchronous server event and recheck up to 3 times. If it still has not advanced, report the actual status and ask the customer to request another check later. Do not claim it passed.
7. **Decision not adopted**: Description of specific reasons for non-compliance with pass requirements and proposed amendments. After the customer has modified the code and re-launched the call, restart from point 2 of this step (re-record T0).

## Stop and Switch

- Client request to stop: Execute the currently running case `acceptance cancel`, inform the client that the completed step is kept, and continue next time.
- Client requests to switch to another case: first `acceptance cancel` current case, then target one at step 2.

## Completed

Once again `acceptance cases`, all cases are required `status=FINISH` timebook step `DONE`: inform that "all must have been passed" and ask whether to enter the submission for publication. List if there are still unpassed examples, and continue.
