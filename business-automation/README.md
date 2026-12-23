<p align="center"><img src="pictures/banner.svg" alt="Business automation: emails, bookings and student advice that run by themselves" width="100%"></p>

Two complete n8n systems. One runs the inbox of a solar company. The other helps students who want to study in the United States.

## Solar company

<p align="center"><img src="pictures/solar.svg" alt="An email arrives, is sorted into one of 18 types, details are read, an agent handles leads, bookings or support, then the customer gets a reply and the records are updated." width="100%"></p>

A customer writes an email in their own words. The system understands what they want and answers.

| When a customer | The system |
|---|---|
| Sends an address | Finds it on the map and estimates solar output with NREL PVWatts |
| Wants a visit | Checks the calendar, then books, moves or cancels it |
| Has a problem | Finds the customer in the sheet and handles the request by urgency |
| Asks a question | Answers from the list of common questions |
| Offers a partnership | Saves the company and replies |
| Sends spam or private mail | Puts a label on it |

**Size:** 134 nodes. **File:** `Automate entire solar company.json`

## Study in the United States

<p align="center"><img src="pictures/consultancy.svg" alt="A student fills in a form, missing details are requested, universities come from US College Scorecard, two agents write about scholarships and visas, and the student gets an email." width="100%"></p>

1. A student answers 15 questions about grades, budget and goals.
2. If something important is missing, the system asks for it.
3. It finds universities in **College Scorecard**, the official US government data, so tuition and acceptance rates are not invented by AI.
4. One agent searches for scholarships. Another writes the application and F-1 visa steps.
5. The student gets an email, and the advisor gets everything in Google Sheets. If there is no good match, a person is told.

**Size:** 31 nodes. **File:** `Complete consultancy United States agency.json`

## Set it up

1. In n8n, open **Workflows → Import from File** and choose a file.
2. **Solar:** connect Gmail, Google Sheets, Google Calendar and OpenRouter. Put your free NREL key where it says `YOUR_NREL_API_KEY`.
3. **Study:** connect Gmail, Google Sheets, OpenAI and SerpApi, and add a free [api.data.gov](https://api.data.gov/signup/) key.
4. Change the sheet links to your own sheets.
5. Send yourself a test email before you use a real inbox.

## Limits

- AI can misread an email. Check the replies before you let it answer customers alone.
- Solar numbers are estimates and do not replace a site visit.
- Scholarships and visa rules change. Students must check the official websites.

[Back to all projects](../README.md)
