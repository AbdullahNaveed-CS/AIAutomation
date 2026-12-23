# Security

## Report a problem

Found a security problem? [Open an issue](https://github.com/AbdullahNaveed-CS/AIAutomation/issues) that says only which folder it is in. **Do not write the details, a key or anyone's personal data in the issue.** I will reply and arrange a private way to talk.

## Before you use a workflow

- **Use your own keys.** Keep them in n8n credentials, never in a workflow file. Two keys were once saved in this project's history, so treat any key you find there as unsafe.
- **Keep your sheets private.** Set every connected Google Sheet to "Restricted".
- **Check who gets the emails.** Replace `your-email@example.com` with an address you own.
- **Healthcare:** these workflows are prototypes. Test them with invented patients only. Real patient data needs consent, access control and a review by a qualified person first.
- **AI steps can be wrong or be tricked** by text inside an email or a file. Keep a person in charge of anything that sends, books or deletes.

## What is checked

Every change runs [`tools/check.py`](tools/check.py), which looks for common key formats and personal email addresses. It cannot find every kind of secret.
