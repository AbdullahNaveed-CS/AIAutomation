<p align="center"><img src="pictures/banner.svg" alt="Study abroad consultancy: from a student form to matched universities" width="100%"></p>

# Study abroad consultancy

This n8n system helps students who want to study in the United States. A student fills in one form and gets matching universities, scholarships and visa steps by email.

## How it works

<p align="center"><img src="pictures/consultancy.svg" alt="A student fills in a form, missing details are requested, universities come from US College Scorecard, two agents write about scholarships and visas, and the student gets an email." width="100%"></p>

1. A student answers 15 questions about grades, budget and goals.
2. If something important is missing, the system asks for it.
3. It finds universities in **College Scorecard**, the official US government data, so tuition and acceptance rates are not invented by AI.
4. One agent searches for scholarships. Another writes the application and F-1 visa steps.
5. The student gets an email, and the advisor gets everything in Google Sheets. If there is no good match, a person is told.

**Size:** 31 nodes. **File:** `Complete consultancy agency.json`

## Set it up

1. In n8n, open **Workflows → Import from File** and choose the file.
2. Connect Gmail, Google Sheets, OpenAI and SerpApi.
3. Add a free [api.data.gov](https://api.data.gov/signup/) key for College Scorecard.
4. Change the sheet links to your own sheets.
5. Fill in the form yourself first, and read the email it sends.

## Limits

- Scholarships and visa rules change. Students must check the official websites.
- AI can make mistakes. An advisor should read the advice before a student acts on it.

[Back to all projects](../README.md)
