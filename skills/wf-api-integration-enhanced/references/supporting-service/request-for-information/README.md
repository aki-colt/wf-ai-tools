# Supporting information RFI (Request for Information) Module

Official specification: [Overview](https://docs.worldfirst.com/wfdocs/api-sdk/request_for_information_overview). Check date: 2026-11-18.

## Endpoints

| Endpoint | GUIDE Path | Endpoint |
|---|---|---|
| `retrieve_an_rfi` | [retrieve-an-rfi/GUIDE.md](retrieve-an-rfi/GUIDE.md) | `POST /api/open/v1/rfis/query` |
| `response_to_an_rfi` | [response-to-an-rfi/GUIDE.md](response-to-an-rfi/GUIDE.md) | `POST /api/open/v1/rfis/respond` |
| `list_rfis` | [list-rfis/GUIDE.md](list-rfis/GUIDE.md) | `POST /api/open/v1/rfis/list` |

## Integration workflow and scope

- List returns only the summary. Retrieve must get questions, press questions[].id to fill answers[]. questionId, without auditKey replacing ID. auditKey to open string.
- Answer only in ACTION_REQUIRED status. Successful entry ANSWERED pending review does not amount to CLOSED. Re-entry after review ACTION_REQUIRED. Only expiresAt will expire.
- Answers are 1-50 items. Provide files/text/textList by answerType. Annexes up to 10 and up to 7 MB each, text lists up to 20 items.
- The attachments are uploaded using the existing File module and the returns id/fileName are mapd as fileId/fileName. Only answer the service-end request and complete the required=true entry.
- query request only id. recspond none requestId. Repeated reply RFI to non ACTION_REQUIRED returns RFI_INVALID_STATUS without side effects. Overtime before retrieve confirms status, and then decide whether to make a replacement, and not to falsify success.
- The proxy account is set up on a single request `account-id` header. The list request 's `accountId` is used for filtering. The `access-token` header may be used in accordance with the endpoint rule when authorized by the OAuth. Each request sends up to one of these two heads.
- The PROCESS_FAIL document for error processing in specific GUIDE. RFI allows later retrying, without applying other module-coded tactical machines.

## Integration

Configure HTTPS and authentication using the [common integration guide](../../common/README.md). Read the endpoint's `GUIDE.md` and adjacent `payloads.schema.json` for request and response rules.

## Enum reference


### RfiStatus

|  |  |
| --- | --- |
| Value | Description |
| `ACTION_REQUIRED` | Awaiting the merchant's answer. Set when the RFI is created or reopened after a rejected answer. |
| `ANSWERED` | The merchant has answered; awaiting review by the requesting party. |
| `CLOSED` | Terminal state. The requesting party approved the answer or closed the RFI. |
| `EXPIRED` | Terminal state. Reached only when an RFI with an `expiresAt` deadline passes its deadline. |

### RfiType

|  |  |
| --- | --- |
| Value | Description |
| `KYC_RFI` | Information request raised during the KYC process. |
| `KYC_ONGOING_CDD_RFI` | Information request raised during ongoing customer due diligence (Ongoing CDD). |

### AnswerType

|  |  |
| --- | --- |
| Value | Description |
| `ATTACHMENT` | File-upload question. The answer must provide the `files` field. |
| `TEXT` | Free-text question. The answer must provide the `text` field. |
| `TEXTLIST` | Text-list question. The answer must provide the `textList` field. |
