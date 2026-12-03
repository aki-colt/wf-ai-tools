# Step 2 Subscription

> Corresponds to Harness Node `webhook` (skill: wf-webhook-setting).

**Objective**: Support for viewing, adding, modifying, deleting subscriptions for the application of the Webhook Event Notification for subscriptions.
**Signing completed**: Apply at least 1 subscription configuration... or apply no subscriptions, the client chooses "not set yet" (remember `SKIPPED`).

## Product restrictions

- A maximum of **5** subscription configurations is applied: no new settings are provided when 5 are in place, leading clients to modify or delete existing configurations.
- An event can only be subscribed to by one subscription configuration: an event that has been configured (`occupied=true`) may not appear in any new or additional options.
- Maximum number of **100** events per subscription configuration.

## Sources

- Current subscription: `webhookConfigs` (`id`, `name`, `url`, `eventGroups[].events[].eventCode` of `worldfirst app overview --app-id <ClientId> --json`.
- Subscriptionable event directory (sole source, no static pocket): `worldfirst webhooks events --app-id <ClientId> --json`, grouped by module. Each event:

| Fields | Usage |
|---|---|
| `moduleName` | English module name, switch to Chinese in the following table for presentation |
| `funcName` / `url` | Event encoding (the same, for example `payouts.SUCCESS`), always based on return raw content (e.g. `FAIL`, `CANCELED` such spelling cannot be rewrited by itself) |
| `interfaceId` | `webhooks subscribe --webhook-id` Required event ID, can only be obtained from here |
| `recommended` | Backends direct access to recommended events based on application of selected options |
| `occupied` | The event is subscribed by another configuration in this application. Exclude it. |
| `selected` | Already subscribed by the specified configuration. This applies when the query includes `--config-id`. |

(Modules not available in the table are used directly in the `moduleName` original name, do not compose Chinese):

| moduleName | Chinese Name | Typical event |
|---|---|---|
| GlobalAccounts | Global recording account | `globalAccounts.ACTIVE/FAILED`  Global account status change notice |
| Balance | Balance management | `balances.CHANGED` Notification of changes in balance |
| Payouts | Global payments | `payouts.SUCCESS/FAILED`  Notification of payment results |
| Beneficiaries | beneficial management | `beneficiaries.ACTIVE/REJECTED` _ BENEFISIARY QUICKING RESULTS |
| Settlement | Foreign exit setlement | `fx.settlements.*`  announcement of results for foreign exchange settlement |
| ForwardDeal | forward foreign exchange | `fx.deals.*`  Forward foreign exchange transaction status/ bond change notice |
| ConfirmationLetter | Documents supporting documents | `confirmationLetters.*`  Notice of completion of document generation |

The event directory does not contain a description in Chinese, produces a description by "module Chinese name + status": SUCCESS  the result was successful, FAILED/FAIL the result failed, CANCELED/CANCELLED  cancelled, PENDING  the process is pending, OVERDUE  overdue, CHANGED  the event has been changed. The failure can be described together (e.g. `payouts.*` unified to "notification of payment results"). The client asks about an event that is not in the directory, and replies that "the event is not open to subscription".

## Step 0: Show Subscriptions

Read `app overview`:

- **Synchronising folder**: Show (name, URL, event number and event code), describe "N subscription configurations" and ask: 1) New subscriptions (to be provided less than 5 times) 2) Modify a subscription 3) The subscriptions have met the need to complete this step. Clients have selected to complete this step `DONE`.
- **No subscriptions**: Enter step 1.

## Step 1: Recommended Event Confirmation (New Process Step 1)

Execute `webhooks events` (one full take), recommended set = `recommended=true` and `occupied=false` events, write down `interfaceId` for each event for use in step 3. Skip this step when the recommended collection is empty (or the recommended event has been subscribed), and go straight to step 2.

`recommended` When all is false, recommend in the bottom of the classification of API that has been integrated: account management GlobalAccounts, Balance. Global payments — Payouts, Beneficiaries. Foreign transaction — Setlement, ForwardDeal. Document and documentation management — ConfirmationLetter. The rest of the classification has no corresponding module.

First: " I recommend the Webhook event that you should subscribe to based on your API integration... " , then group the recommended event by module number (in Chinese + Event Code), description **Select All by Default**, client can reply to the number to be excluded. Option:

1. Confirm subscription to these events, enter name and configuration URL
2. Events that continue to add other categories
3. Apply never set subscriptions: not set Webhook. Otherwise: discard this addition

- Select 1 § Selected events are final lists, enter step 3. Clients remove all events from the list by prompting "please select at least one event to continue" and reconfirming them.
- Option two: enter step two.
- "Not set for the time being" notes this step as `SKIPPED`, informs the client that subscriptions can be made at any time, and asks if the security settings are in place.
- "Forget the new one" confirms waiver, returns step 0 to show the existing subscriptions.

## Step 2: Select Module  Select Events (Add Process Step 2)

1. Lists all modules for "There are still Subscriptionable Events" (with "N Subscription Events"), and select the modules for the client.
2. List all unsubscribeed `occupied=false` events by selected module, **Default not selected**, up to 4 modules per module, with client selection.
3. After at least one, the final list = step 1 has been selected (if any) + this step has been selected, entering step 3.

When the client wants to "all", select all available subscriptions for all modules (excluding occupied, no more than 100).

## Step 3: Nam and URL, execute subscriptions

1. Clients are requested to confirm subscription name and receipt URL:
   - Name 3–30 characters (letters, numbers, Chinese, underlined), only. Recommended name: Single Category "WF_ "+ keyword + " Event Notification". Double Categorization with two keywords. Three and more "WF_ "+ Keyword + "Composite Event Notification".
   - URL must be a valid http/https address, a POST notification for receiving WorldFirst. When a customer has no public Internet address for the time being, the intended address may be filled in and the caller ' s `worldfirst listen --app-id <ClientId> --forward-to http://localhost:<Port>` forward the Sandbox notification to the local (see cli.md " debugging tool " ).
2. Converting the final event list to an event ID: directly reused `webhooks events` returned `interfaceId` (subscription changes occurred during the period, or retraced when the result was not available). When an event is not available ID, indicate that it is not for the time being to subscribe to and remove it from the list, **No speculation or history ID**.
3. Repeat "Name, URL, N Event", after customer confirmation execute:

   ```bash
   worldfirst webhooks subscribe --app-id <ClientId> --name "<name>" --url <URL> --webhook-id <event-ids> --json
   ```

4. **Success**: Update the subscription relationship according to the returned `config`, display it on a table, inform "subscribe success". This step `DONE`, ask the client whether to continue adding it or enter the security settings.
5. **Failed**: Explain the reason (name repeated, URL illegal, event occupied, exceeding number limit, etc.), re-examine name / URL or adjust the list of events until success.

## Modify Subscriptions (clients say "modify X" or select changes at step 0)

1. Position the configuration from `app overview` ID, name, URL and current event.
2. Ask the customer to choose an action. 1) Add events. 2) Remove events. 3) Change the name or URL. 4) Delete the subscription. 5) Cancel the change.
3. **Add Events**: Execute `webhooks events --app-id <ClientId> --config-id <config-id> --json`, first list the module "events with this configuration not subscribed to and not occupied by another configuration" and then list the additional events by the selected module (default not selected). Execute after confirmation `webhooks subscribe --app-id <ClientId> --config-id <config-id> --webhook-id <Full-amount-of-current-event-ID-+-new-event-ID>`.
4. **Remove Event**: Numbering of the configuration of the current subscription, requesting the client to give the number to delete, displaying the retention list and confirming, executable `webhooks subscribe --app-id <ClientId> --config-id <config-id> --webhook-id <Keep-Event-ID>`. The retention list cannot be empty. To delete all of it, delete the entire subscription.
5. **Change Name or URL**: Show present value, collect new values and confirm and execute `webhooks subscribe --app-id <ClientId> --config-id <config-id> [--name "<new-name>"] [--url <new-URL>]`.
6. **Delete Full Subscription**: Explicit notification that these events are no longer accepted, client confirmation will be executed `WF_CLIENT_ID=<ClientId> worldfirst webhooks delete --id <config-id> --yes --json`.
7. **Discard Changes**: Confirming waiver, displaying original subscription.
8. The latest subscriptions are displayed after each change has been successful.

## Scope

- Clients don't know which events they're going to subscribe to, and brief them on the purpose of each type of event.
- Clients change their minds, allowing them to go back to the previous steps to change their choices.
- If `webhooks events` or `app overview` fails, explain the actual cause, such as network access or authorization, and suggest retrying. Never invent event codes or IDs.
