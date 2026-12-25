<p align="center"><img src="pictures/banner.svg" alt="Solar automation: an inbox that answers, estimates and books by itself" width="100%"></p>

# Solar automation

A customer writes to a solar company in their own words. This n8n system understands what they want, does the work and answers.

## How it works

<p align="center"><img src="pictures/solar.svg" alt="An email arrives, is sorted into one of 18 types, details are read, an agent handles leads, bookings or support, then the customer gets a reply and the records are updated." width="100%"></p>

| When a customer | The system |
|---|---|
| Sends an address | Finds it on the map and estimates solar output with NREL PVWatts |
| Wants a visit | Checks the calendar, then books, moves or cancels it |
| Has a problem | Finds the customer in the sheet and handles the request by urgency |
| Asks a question | Answers from the list of common questions |
| Offers a partnership | Saves the company and replies |
| Sends spam or private mail | Puts a label on it |

**Size:** 134 nodes. **File:** `Automate entire solar company.json`

## Set it up

1. In n8n, open **Workflows → Import from File** and choose the file.
2. Connect Gmail, Google Sheets, Google Calendar and OpenRouter.
3. Put your free [NREL key](https://developer.nrel.gov/signup/) where it says `YOUR_NREL_API_KEY`.
4. Change the sheet links to your own sheets.
5. Send yourself a test email before you use a real inbox.

## Limits

- AI can misread an email. Check the replies before you let it answer customers alone.
- Solar numbers are estimates and do not replace a site visit.

[Back to all projects](../README.md)
