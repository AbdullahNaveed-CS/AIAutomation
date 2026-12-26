<p align="center"><img src="pictures/banner.svg" alt="Lahore Smoke Watch: a map of 25 cells over Lahore with real PM2.5 readings from 18 November 2026" width="100%"></p>

# Lahore Smoke Watch

Lahore Smoke Watch looks for the **source** of smoke, not only the level. Every hour it joins free satellite, weather and ground data, ranks 25 areas and tells people where to look first.

[See it as a web page](https://shiny-gaufre-6596f3.netlify.app/lahore-smoke-watch/index.html) · [Results](#results) · [How it works](#how-it-works) · [Set it up](#set-it-up) · [Limits](#limits) · [Research proposal](Abdullah_Naveed_Research_Proposal_Final.pdf)

## Results

<p align="center"><img src="pictures/forecast.svg" alt="Average forecast error in µg/m³. My model 30.4, same hour yesterday 40.9, it stays the same 48.7. Lower is better." width="100%"></p>

The model made **26% less error** than the best simple method. It is a small ridge regression that uses past PM2.5, wind, temperature, humidity and the hour of the day. I tested it on 340 later hours that it had not seen.

This is one saved run, from 18 November 2026. You can check it in the [data file](data).

## How it works

<p align="center"><img src="pictures/flow.svg" alt="Fires, weather, ground sensors and maps of factories are checked, compared with the wind and ranked. The results go to a dashboard, an email and Google Sheets." width="100%"></p>

| File | Runs | Job |
|---|---|---|
| **1. Data pipeline and hotspots** | Every hour | Reads fires, air and weather for 25 cells and ranks them |
| **2. 12-hour forecast** | Every 3 hours | Trains again and compares itself with two simple methods |
| **3. Kilns and factories** | Every week | Reads industrial places from OpenStreetMap |
| **4. Ground sensors** | Every hour | Reads up to 30 active stations from OpenAQ |
| **5. Officer dashboard** | When opened | Shows everything on one light page with no scripts |
| **6. Sheets and email** | 07:00 and 18:00 | Saves six tables and sends the briefing |

**How a cause is chosen.** The system checks for fires upwind and industrial places nearby, then gives a confidence level. When the signs are weak, it says "not clear yet".

**When a source fails.** The failure is written to a log and the rest carries on. In the saved data, the map service failed twice, and the log shows it.

## What people receive

<table><tr>
<td width="50%" valign="top"><img src="pictures/email.webp" alt="A slow look through the email briefing: air quality now, ranked hotspots, likely causes and a map"></td>
<td width="50%" valign="top"><img src="pictures/email-2.webp" alt="Second part of the email briefing"></td>
</tr></table>

## Set it up

1. In n8n, make six data tables: `smoke_observations`, `smoke_fires`, `smoke_hotspots`, `smoke_forecasts`, `smoke_facilities`, `smoke_pull_log`.
2. Import the six files from [`workflows`](workflows).
3. Get a free [NASA FIRMS key](https://firms.modaps.eosdis.nasa.gov/api/map_key/) and put it in workflow 1, where it says `YOUR_NASA_FIRMS_MAP_KEY`.
4. Get a free [OpenAQ](https://openaq.org) key, and connect Google Sheets and Gmail.
5. In workflow 6, write your own email address and sheet ID.
6. Run workflows 3 and 4 once, then turn all six on.

## Limits

- **Causes are estimates.** In the last saved check, 3 of 25 hotspots looked industrial and 22 were "not clear yet". Someone must visit before any action.
- **The map is incomplete.** Of 223 industrial places found, only 1 was marked as a brick kiln. Many real kilns are missing from OpenStreetMap.
- **The forecast needs more time.** One run is a good start, not proof for a whole winter.
- This is an independent student project, not a government service.

[Back to all projects](../README.md)
