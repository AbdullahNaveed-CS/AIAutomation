<p align="center"><a href="https://shiny-gaufre-6596f3.netlify.app/"><img src="pictures/banner.svg" alt="AIAutomation by Abdullah Naveed: a city by a river at sunset, where every building is one project" width="100%"></a></p>

<p align="center">
<a href="https://shiny-gaufre-6596f3.netlify.app/"><img src="pictures/button-website.svg" alt="Open the live website"></a>
<a href="https://shiny-gaufre-6596f3.netlify.app/flood-decision-system/website/index.html"><img src="pictures/button-flood.svg" alt="Try the flood demo"></a>
<a href="https://shiny-gaufre-6596f3.netlify.app/skill-up-youth/website/index.html"><img src="pictures/button-course.svg" alt="Start a free course"></a>
<a href="seizure-finder"><img src="pictures/button-brain.svg" alt="See the brain project"></a>
</p>

<p align="center"><img src="pictures/numbers.svg" alt="8 projects, 15 automations to import and run, 120 free chapters that work offline, 26 percent less error in one saved smoke forecast test" width="100%"></p>

<p align="center"><a href="https://github.com/AbdullahNaveed-CS/AIAutomation/actions/workflows/checks.yml"><img src="https://github.com/AbdullahNaveed-CS/AIAutomation/actions/workflows/checks.yml/badge.svg" alt="Checks"></a> <a href="LICENSE"><img src="https://img.shields.io/badge/licence-Apache%202.0-0f6f5c?style=flat-square" alt="Apache 2.0 licence"></a> <a href="CODE_OF_CONDUCT.md"><img src="https://img.shields.io/badge/code%20of%20conduct-be%20kind-5d6472?style=flat-square" alt="Code of conduct"></a> <a href="CITATION.cff"><img src="https://img.shields.io/badge/cite-CITATION.cff-5d6472?style=flat-square" alt="How to cite"></a></p>

I build tools that answer a real question in Pakistan. Where is the smoke coming from? Who needs help first in a flood? How can someone learn when the power is off? What does this brain test mean?

<p align="center"><img src="pictures/projects-city.svg" alt="Abdullah Naveed: nine projects, drawn as a city where the lights come on one by one" width="100%"></p>

## How I build

**Say what it cannot do.** Every project here carries its own limits in writing — which data is invented for practice, where a model failed, what a number does not prove. A tool that hides its limits is not finished, it is only confident.

**A claim needs its source.** In [ScalePairs](scalepairs) this is enforced by the code itself: offer the database a measurement with no quotation from the paper and it raises an error instead of storing it.

**A person decides.** The software suggests. The doctor signs the EEG report. The official chooses the relief camp. The last decision is never the machine's.

**It has to work in a power cut.** [Skill Up Youth](skill-up-youth) runs offline, because that is the week a student actually has time to study.

<p align="center"><img src="pictures/how.svg" alt="Ask a real question, collect open data, test against a simple rule, say how sure it is, and let a person decide" width="100%"></p>

## Projects

<table>
<tr><td colspan="2" align="center"><a href="scalepairs"><img src="scalepairs/.github/banner.svg" alt="ScalePairs: a flask is evenly mixed, a 5 litre tank is not" width="100%"></a><br><b>ScalePairs:</b> will a yeast strain that works in a flask still work in a factory tank? Every number one click from the sentence it came from. <b><a href="scalepairs">See the project</a></b></td></tr>
<tr><td colspan="2" align="center"><b>New</b><br><a href="seizure-finder"><img src="seizure-finder/pictures/tour.webp" alt="A tour of the Seizure finder: four doors, a turning 3D brain, brain waves and lessons" width="100%"></a><br><b>Seizure finder:</b> explains brain waves in simple Urdu and English, after a doctor has signed. Research with invented data. <b><a href="seizure-finder">See the project</a></b></td></tr>
<tr><td width="50%" valign="top"><a href="flood-decision-system"><img src="flood-decision-system/pictures/banner.svg" alt="Pakistan Flood Decision System" width="100%"></a><br>Turns a river forecast into a relief plan with camps, routes and boats. <b><a href="https://shiny-gaufre-6596f3.netlify.app/flood-decision-system/website/index.html">Live demo</a></b></td>
<td width="50%" valign="top"><a href="lahore-smoke-watch"><img src="lahore-smoke-watch/pictures/banner.svg" alt="Lahore Smoke Watch" width="100%"></a><br>Finds where the smoke in Lahore may come from, every hour. <b><a href="https://shiny-gaufre-6596f3.netlify.app/lahore-smoke-watch/index.html">Results</a></b></td></tr>
<tr><td valign="top"><a href="solar-automation"><img src="solar-automation/pictures/banner.svg" alt="Solar automation" width="100%"></a><br>Reads customer emails, estimates solar output and books visits.</td>
<td valign="top"><a href="healthcare-ai"><img src="healthcare-ai/pictures/banner.svg" alt="Healthcare AI" width="100%"></a><br>Books clinic visits by text or voice, in the patient's language.</td></tr>
<tr><td valign="top"><a href="data-and-messaging-agents"><img src="data-and-messaging-agents/pictures/banner.svg" alt="Data and messaging agents" width="100%"></a><br>Send a CSV on Telegram and get a full report back.</td>
<td valign="top"><a href="study-abroad-consultancy"><img src="study-abroad-consultancy/pictures/banner.svg" alt="Study abroad consultancy" width="100%"></a><br>Matches students with universities from official US data.</td></tr>
<tr><td colspan="2" align="center"><a href="skill-up-youth"><img src="skill-up-youth/pictures/tour.webp" alt="Skill Up Youth: two students learn on a rooftop at night" width="70%"></a><br><b>Skill Up Youth:</b> five free courses that also work in a power cut. <b><a href="https://shiny-gaufre-6596f3.netlify.app/skill-up-youth/website/index.html">Open the website</a></b></td></tr>
</table>

[ScalePairs](#scalepairs) · [Seizure finder](#seizure-finder) · [Flood system](#pakistan-flood-decision-system) · [Smoke Watch](#lahore-smoke-watch) · [Agents](#ai-agents) · [Quick start](#quick-start) · [Limits](#what-it-cannot-do) · [About me](#about-me)

<p align="center"><img src="pictures/river.svg" alt="" width="100%"></p>

<p align="center"><img src="pictures/river.svg" alt="" width="100%"></p>

## ScalePairs

A yeast strain is designed in a flask of 20 millilitres, where every cell meets the same sugar. Production happens in a tank where mixing takes minutes, so cells travel through zones of plenty and scarcity, and the fuel-making machinery is often the first thing they abandon. Teams find this out only after the scale-up run, which costs months.

ScalePairs asks a narrower question than the field usually asks: **do the published pairs even exist?** One rule holds the whole thing together — **a value may only be stored with a quotation from its source.** No quotation, no value, refused by the code itself.

<p align="center"><a href="scalepairs"><img src="scalepairs/results/scale_pair_funnel.png" alt="Of 11,110 published results, 247 are candidate scale pairs on volume alone, and none records the feeding mode" width="100%"></a></p>

All 11,110 published results in the open ImpactDB were counted on 28 December 2026. **247** are candidate scale pairs. **None** of them records the feeding mode, so **none can be confirmed** — a flask run in batch against a tank run fed-batch measures the feeding strategy, not the vessel. That turns an open-ended project into a bounded one: 247 pairs in 179 papers, one fact to read from each. **[See the project](scalepairs)**

## Seizure finder

<p align="center"><a href="seizure-finder"><img src="seizure-finder/pictures/banner.svg" alt="Seizure finder: brain waves in simple words, checked by a doctor" width="100%"></a></p>

An EEG is a test of the brain, and its report is hard to read. This website has four doors: patient and family, doctor, student, and office. The software suggests, **the doctor signs, and only then the patient reads the result** in Urdu or English.

<p align="center"><img src="seizure-finder/pictures/flow.svg" alt="File, software, doctor, signature, then patient and family" width="100%"></p>

All waves and people in it are invented. In our own practice test the false-alarm limit held in one group and failed in a new one, and the page says so. The code is locked for now. **[See the project](seizure-finder)**

## Pakistan Flood Decision System

<p align="center"><a href="flood-decision-system"><img src="flood-decision-system/pictures/home.webp" alt="A 3D model of Dadu district turns while flood water spreads over it day by day" width="100%"></a></p>

A flood forecast says that water is coming. This system answers the next question: **who needs help first, and how do we reach them?** It finds the people in danger, the roads and hospitals that may be cut off, and plans camps, boats and supplies. Officials get an animated dashboard, and the public gets a simple Urdu page.

It is a prototype for Dadu, Sindh. **The flood shown here is invented for practice.** The borders, the river line and the total number of people are real.

**[Open the live demo](https://shiny-gaufre-6596f3.netlify.app/flood-decision-system/website/index.html)** · [See the code](flood-decision-system)

<p align="center"><img src="pictures/river.svg" alt="" width="100%"></p>

## Lahore Smoke Watch

Most air apps say "wear a mask". This project asks a different question: **where is the smoke coming from, and where should someone look first?**

Every hour it joins free satellite, weather and ground data for a 5 × 5 grid over Lahore, ranks the worst places, suggests a likely cause and says how sure it is.

### The 12-hour forecast beat both simple methods

<p align="center"><img src="lahore-smoke-watch/pictures/forecast.svg" alt="Average forecast error in µg/m³. My model 30.4, same hour yesterday 40.9, it stays the same 48.7. Lower is better." width="100%"></p>

The error was **26% lower than the best simple method**. This is one saved run from 18 November 2026: trained on 1,054 hours and tested on the 340 hours after them, in time order. The numbers are in the [data file](lahore-smoke-watch/data).

### How it works

<p align="center"><img src="lahore-smoke-watch/pictures/flow.svg" alt="Fires, weather, ground sensors and maps of factories are checked, compared with the wind and ranked. The results go to a dashboard, an email and Google Sheets." width="100%"></p>

| Workflow | Runs | What it does |
|---|---|---|
| 1. Data pipeline and hotspots | Every hour | Checks the data, groups fires, looks upwind and ranks 25 cells |
| 2. 12-hour forecast | Every 3 hours | Trains the model again and compares it with two simple methods |
| 3. Kilns and factories | Every week | Maps industrial places (223 in the saved data) |
| 4. Ground sensors | Every hour | Reads up to 30 active PM2.5 stations |
| 5. Officer dashboard | When opened | A light page with no scripts, made for weak internet |
| 6. Sheets and email | 07:00 and 18:00 | Saves six tables and sends a plain-language summary |

<table><tr>
<td width="36%" valign="top"><img src="lahore-smoke-watch/pictures/email.webp" alt="A slow look through the email briefing with ranked smoke hotspots, likely causes and a map of the Lahore grid"></td>
<td valign="top"><img src="lahore-smoke-watch/pictures/pipeline.webp" alt="A slow look over the hourly pipeline in n8n: collect open data, rank hotspots, store results and send an alert"><br><br>
<b>The email briefing</b> is written for people who are not scientists. It says what the air is like, where to look first, and how sure the system is.<br><br>
<b>The pipeline</b> collects, ranks, stores and alerts. If one source fails, it writes that down and carries on.<br><br>
See the <a href="lahore-smoke-watch">full project page</a> or the <a href="lahore-smoke-watch/Abdullah_Naveed_Research_Proposal_Final.pdf">research proposal</a>.</td>
</tr></table>

<p align="center"><img src="pictures/river.svg" alt="" width="100%"></p>

## AI agents

<p align="center"><a href="healthcare-ai"><img src="healthcare-ai/pictures/clinic.svg" alt="How the clinic assistant works, from a patient message to a booked visit" width="100%"></a></p>

| System | What it does | Built with |
|---|---|---|
| [**Clinic assistant**](healthcare-ai) | Patients send text, voice, photos or PDFs on Telegram. It checks times and books, moves or cancels visits. | Telegram, Gemini, Calendar, Sheets |
| [**BrainGuard AI**](healthcare-ai) | Turns eight answers about sleep, memory and mood into general advice. Never a diagnosis. | AI agent, Sheets, Gmail |
| [**Solar automation**](solar-automation) | Sorts customer emails, estimates solar output and handles bookings (134 nodes) | Gmail, NREL PVWatts, Calendar |
| [**Study abroad consultancy**](study-abroad-consultancy) | Checks a student's details, then finds matching universities, scholarships and visa steps | Forms, US government data, AI agents |
| [**Data analyst**](data-and-messaging-agents) | Send a CSV on Telegram and get cleaning, statistics, outliers, a forecast and a report | Telegram, Gmail, JavaScript |
| [**Chat agent**](data-and-messaging-agents) | Answers questions about a sales sheet. A learning example from a public tutorial. | OpenAI, Sheets |

<p align="center"><img src="pictures/river.svg" alt="" width="100%"></p>

## Quick start

**See it working now, with nothing to install.** Open the [live website](https://shiny-gaufre-6596f3.netlify.app/). No internet later? Download the project and open `skill-up-youth/website/offline.html`. It is the whole learning site in one file.

**Run the automations.** You need [Docker](https://docs.docker.com/get-started/get-docker/).

1. In the project folder, run `docker compose up`, then open `http://localhost:5678`.
2. In n8n, choose **Import from File** and pick a `.json` file.
3. Add your own accounts and keys. There are none inside: look for `YOUR_NASA_FIRMS_MAP_KEY`, `YOUR_NREL_API_KEY` and `your-email@example.com`.
4. Point the Google Sheets steps to your own sheets.

To see results without running anything, open the [saved Lahore data](lahore-smoke-watch/data).

<details>
<summary><b>More steps for Lahore Smoke Watch</b></summary>

1. Make six n8n data tables: `smoke_observations`, `smoke_fires`, `smoke_hotspots`, `smoke_forecasts`, `smoke_facilities`, `smoke_pull_log`.
2. Import the six files from `lahore-smoke-watch/workflows`.
3. Get free keys for [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/api/map_key/) and [OpenAQ](https://openaq.org), and connect Google Sheets and Gmail.
4. In workflow 6, set your own email address and sheet.
5. Run workflows 3 and 4 once, then turn all six on.

</details>

## Where the code is

| Part | Written as | Place |
|---|---|---|
| Automations | n8n workflows (JSON) with JavaScript steps | [`lahore-smoke-watch/workflows`](lahore-smoke-watch/workflows), [`solar-automation`](solar-automation), [`study-abroad-consultancy`](study-abroad-consultancy), [`data-and-messaging-agents`](data-and-messaging-agents), [`healthcare-ai`](healthcare-ai) |
| Flood model, planner and server | Python | [`flood-decision-system/flood`](flood-decision-system/flood) |
| Flood dashboard | HTML, CSS and JavaScript | [`flood-decision-system/website`](flood-decision-system/website) |
| Seizure finder | HTML, CSS, JavaScript and Python, locked | [`seizure-finder`](seizure-finder) |
| Learning website | HTML, CSS and JavaScript | [`skill-up-youth/src`](skill-up-youth/src) |
| Student accounts | PostgreSQL rules for Supabase | [`supabase-setup.sql`](skill-up-youth/supabase-setup.sql) |
| Portfolio website | HTML and CSS | [`index.html`](index.html) |
| Site builder, pictures and checks | Python | [`build.py`](skill-up-youth/build.py), [`tools/pictures.py`](tools/pictures.py), [`tools/check.py`](tools/check.py) |

GitHub does not count JSON as code, so the language bar does not show the 15 workflows. They are most of the automation work here.

## What it cannot do

- Causes are **estimates from rules**. In the briefing shown here, 22 of 25 hotspots were "not clear yet". A person must check the place before anyone acts.
- The forecast result comes from one saved run. It needs a full winter of testing.
- The flood system has run only with practice data. It must not be used in a real flood.
- The Seizure finder learned only from invented brain waves. It must not be used for a patient.
- Lahore Smoke Watch is an independent student project, not a government service.
- The healthcare workflows are prototypes. They do not diagnose, and they need privacy and safety checks before real patients use them.

## Using this work

This repository is licensed under the **[Apache License 2.0](LICENSE)**. You may use,
change and build on anything here, including commercially, as long as my name stays with
it. There is no warranty: read [what it cannot do](#what-it-cannot-do) before trusting any
number from it in a real decision.

If this work helps your research or your report, please cite it. GitHub reads
[`CITATION.cff`](CITATION.cff), so the **Cite this repository** button on the right of this
page gives you a ready reference in BibTeX or APA.

Open data used by these projects stays under its own terms, named in each project.

| | |
|---|---|
| Help with the code | [CONTRIBUTING.md](CONTRIBUTING.md) |
| How we treat each other | [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) |
| Report something unsafe, privately | [SECURITY.md](SECURITY.md) |
| What changed, and when | [CHANGELOG.md](CHANGELOG.md) |

## About me

I am **Abdullah Naveed**, a computer science student from Gujranwala, Pakistan, and the founder of [Skill Up Youth](skill-up-youth), an NGO that gives free courses to young people without steady internet or electricity.

Have an idea, or found a mistake? [Open an issue](https://github.com/AbdullahNaveed-CS/AIAutomation/issues). You can also read [how to help](CONTRIBUTING.md), the [security notes](SECURITY.md) and the [list of changes](CHANGELOG.md).

<p align="center"><img src="pictures/end.svg" alt="The last decision is always yours. Abdullah Naveed, Gujranwala, Pakistan" width="100%"></p>
