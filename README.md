<p align="center"><img src="pictures/banner.svg" alt="AIAutomation: AI agents and environmental data pipelines, by Abdullah Naveed" width="100%"></p>

**AIAutomation** is where I build automation that does real work: finding where smoke comes from in Lahore, answering patients, handling customer emails and turning raw data into reports. Every system here is an [n8n](https://n8n.io) workflow you can import and run.

[Lahore Smoke Watch](#lahore-smoke-watch) · [Other systems](#other-systems) · [Run it yourself](#run-it-yourself) · [Limits](#what-it-cannot-do) · [About me](#about-me)

## Lahore Smoke Watch

Most air apps say "wear a mask". This project asks a different question: **where is the smoke coming from, and where should someone look first?**

Every hour it joins free satellite, weather and ground data for a 5 × 5 grid over Lahore, ranks the worst places, suggests a likely cause and says how sure it is.

### The 12-hour forecast beat both simple methods

| Method | Average error (MAE, µg/m³) | RMSE |
|---|---:|---:|
| **My model (ridge regression)** | **30.4** | **37.6** |
| Same hour yesterday (seasonal) | 40.9 | 53.8 |
| "It stays the same" (persistence) | 48.7 | 61.1 |

The error was **26% lower than the best simple method**. This is one saved run from 18 November 2026: trained on 1,054 hours and tested on the 340 hours after them, in time order. The numbers are in the [data file](lahore-smoke-watch/data).

### How it works

```mermaid
flowchart LR
  A[NASA FIRMS<br/>fires] --> D
  B[Open-Meteo CAMS<br/>air and weather] --> D
  C[OpenAQ<br/>ground sensors] --> D
  E[OpenStreetMap<br/>kilns and factories] --> D
  D[Find and rank<br/>hotspots] --> G[Officer dashboard]
  D --> H[Google Sheets<br/>and email briefing]
  B --> F[12-hour<br/>PM2.5 forecast]
  F --> G
  F --> H
```

| Workflow | Runs | What it does |
|---|---|---|
| 1. Data pipeline and hotspots | Every hour | Checks the data, groups fires, looks upwind and ranks 25 cells |
| 2. 12-hour forecast | Every 3 hours | Trains the model again and compares it with two simple methods |
| 3. Kilns and factories | Every week | Maps industrial sites (223 in the saved data) |
| 4. Ground sensors | Every hour | Reads up to 30 active PM2.5 stations |
| 5. Officer dashboard | When opened | A light page with no scripts, made for weak internet |
| 6. Sheets and email | 07:00 and 18:00 | Saves six tables and sends a plain-language summary |

<table><tr>
<td width="36%" valign="top"><img src="lahore-smoke-watch/email-dashboard-1.png" alt="Email briefing with ranked smoke hotspots, likely causes and a map of the Lahore grid"></td>
<td valign="top"><img src="lahore-smoke-watch/n8n-workflow.png" alt="The hourly pipeline in n8n: collect open data, rank hotspots, store results and send an alert"><br><br>
<b>The email briefing</b> is written for people who are not scientists. It says what the air is like, where to look first, and how sure the system is.<br><br>
<b>The pipeline</b> collects, ranks, stores and alerts. If one source fails, it writes that down and carries on.<br><br>
Read the full idea in the <a href="lahore-smoke-watch/Abdullah_Naveed_Research_Proposal_Final.pdf">research proposal</a>.</td>
</tr></table>

## Other systems

| System | What it does | Built with |
|---|---|---|
| [**Clinic assistant**](healthcare-ai) | Patients send text, voice, photos or PDFs on Telegram. It checks times and books, moves or cancels visits. | Telegram, Gemini, Calendar, Sheets |
| [**BrainGuard AI**](healthcare-ai) | Turns an assessment form into a clear record for a clinician to read | AI agent, Sheets, Gmail |
| [**Solar company**](business-automation) | Sorts customer emails, estimates solar output and handles bookings (134 nodes) | Gmail, NREL PVWatts, Calendar |
| [**Study in the US**](business-automation) | Checks a student's details, then finds matching universities, scholarships and visa steps | Forms, US government data, AI agents |
| [**Data analyst**](data-and-messaging-agents) | Send a file on Telegram or Gmail and get cleaning, statistics, outliers, forecasts and a report | Telegram, Gmail, JavaScript |
| [**Chat agent**](data-and-messaging-agents) | Answers questions about sales records, with memory and tools | OpenAI, Sheets |

## Run it yourself

1. In n8n, open **Workflows → Import from File** and choose a `.json` file.
2. Add your own accounts and keys. This project has none inside: look for `YOUR_NASA_FIRMS_MAP_KEY` and `YOUR_NREL_API_KEY`.
3. Point the Google Sheets steps to your own sheets.

<details>
<summary><b>More steps for Lahore Smoke Watch</b></summary>

1. Make six n8n data tables: `smoke_observations`, `smoke_fires`, `smoke_hotspots`, `smoke_forecasts`, `smoke_facilities`, `smoke_pull_log`.
2. Import the six files from `lahore-smoke-watch/workflows`.
3. Get free keys for [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/api/map_key/) and [OpenAQ](https://openaq.org), and connect Google Sheets and Gmail.
4. In workflow 6, set your own email address and sheet.
5. Run workflows 3 and 4 once, then turn all six on.

</details>

## What it cannot do

- Causes are **estimates from rules**. In the briefing shown here, 22 of 25 hotspots were "not clear yet". A person must check the place before anyone acts.
- The forecast result comes from one saved run. It needs a full winter of testing.
- Lahore Smoke Watch is an independent student project, not a government service.
- The healthcare workflows are prototypes. They do not diagnose, and they need privacy and safety checks before real patients use them.

## About me

I am **Abdullah Naveed**, a computer science student from Gujranwala, Pakistan, and the founder of [Skill Up Youth](https://github.com/AbdullahNaveed-CS), an NGO that gives free courses to young people without steady internet or electricity.

Have an idea, or found a mistake? [Open an issue](https://github.com/AbdullahNaveed-CS/AIAutomation/issues).
