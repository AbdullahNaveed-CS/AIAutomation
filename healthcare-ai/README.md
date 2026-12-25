<p align="center"><img src="pictures/banner.svg" alt="Healthcare AI: prototypes for booking visits and checking healthy habits" width="100%"></p>

# Healthcare AI

> [!IMPORTANT]
> These are prototypes. They do not diagnose or treat anyone, and they are not ready for real patients. In an emergency, call your local emergency number.

## Clinic assistant

<p align="center"><img src="pictures/clinic.svg" alt="A patient sends text, voice, a photo or a PDF. The assistant checks doctors and free times, updates the calendar and records, and replies." width="100%"></p>

A patient can book a visit on Telegram in their own language, by typing or speaking.

- **Understands** text, voice messages, photos and PDF files
- **Answers in the patient's language,** including Urdu, English, Arabic and German, and switches when they do
- **Checks** clinics, doctors and free times in Google Sheets
- **Books, moves and cancels** visits in Google Calendar and sends an email
- **Replies** with text or voice

| File | What it is | Nodes |
|---|---|---:|
| `Doctor's appointment agent.json` | The newer version, for appointments | 47 |
| `Doctor's appointment agent (first version).json` | The first version, with Gemini | 46 |

## BrainGuard AI

<p align="center"><img src="pictures/brainguard.svg" alt="Eight questions go to an AI agent, which writes advice with a clear warning, emails the person and saves a record." width="100%"></p>

A person answers eight questions about age, sleep, memory, mood, family history, exercise and stress. The agent emails general advice on healthy habits and says when it is a good idea to see a doctor.

**Its safety rules:** it must never diagnose, name medicines or predict a disease. Every message must say that it does not replace a doctor.

**File:** `BrainGuard AI — Patient Assessment Records.json` (9 nodes)

## Set it up

1. In n8n, open **Workflows → Import from File** and choose a file.
2. **Clinic:** make a Telegram bot with **@BotFather**. Connect Google Calendar, Google Sheets, Gmail, Gemini, OpenAI and OpenRouter.
3. **BrainGuard:** connect Google Sheets, Gmail and OpenRouter.
4. Use your own sheets and **invented patients** for testing.

## Before anyone uses this for real

- Health data is private. It needs consent, safe storage and the health privacy laws of your country.
- BrainGuard's score has not been tested in a medical study.
- A health professional must review the answers, the warnings and the emergency steps.
- Google Sheets is fine for a demo, but it is not a medical record system.

[Back to all projects](../README.md)
