<p align="center"><img src="pictures/banner.svg" alt="Pakistan Flood Decision System: from flood forecast to relief plan" width="100%"></p>

# Pakistan Flood Decision System

A flood forecast tells people that water is coming. This project asks the next question: **who needs help first, and how do we reach them?**

It turns a river forecast into a relief plan with camps, routes, boats and supplies. It starts with one district: Dadu in Sindh.

> [!WARNING]
> **Practice data only. Do not use it for a real flood.** The borders, the river line and the total number of people are real. The flood, villages, roads, hospitals, schools and every score are invented. Always follow NDMA and PDMA. In danger in Sindh, call Rescue **1122** or PDMA **1736**.

**[Open the live demo](https://shiny-gaufre-6596f3.netlify.app/flood-decision-system/website/index.html)** · [See it move](#see-it-move) · [How it works](#how-it-works) · [Start](#start-in-5-minutes) · [Real data](#use-real-data) · [How it decides](#how-it-decides) · [Limits](#what-it-cannot-do-yet)

## See it move

<p align="center"><img src="pictures/home.webp" alt="A 3D model of Dadu turns while flood water spreads over it day by day" width="100%"></p>

**The relief plan.** Trucks and boats take people to dry camps. Close a road or add boats, and the plan changes in about a second.

<p align="center"><img src="pictures/plan.webp" alt="A map with moving trucks and boats, tents, and the number of people helped" width="100%"></p>

**The river.** It climbs a pole with four levels: normal, high, very high and extreme.

<p align="center"><img src="pictures/river.webp" alt="A river rises beside a measuring pole while it rains" width="100%"></p>

<table><tr>
<td width="50%" valign="top"><img src="pictures/people.webp" alt="Rows of little people, with those in danger in red"><br><b>Who is in danger</b><br>Out of every 100 people in each area, and the 10 places that need help most.</td>
<td width="50%" valign="top"><img src="pictures/losses.webp" alt="Roads, hospitals, schools and farms in danger, with a map"><br><b>What we may lose</b><br>Roads, hospitals, schools and farms, and the places that are cut off.</td>
</tr><tr>
<td valign="top"><img src="pictures/trust.webp" alt="Test scores and a map of right and wrong squares"><br><b>Can we trust it</b><br>Floods it found, false alarms, and how old the data is.</td>
<td valign="top"><img src="pictures/water.webp" alt="A map of the district with the places where flood water may go" width="100%"><br><b>Where the water goes</b><br>Seven days on one map, with the land and the people in danger. The public also gets a simple page in their own language.</td>
</tr></table>

## How it works

<p align="center"><img src="pictures/flow.svg" alt="Data becomes a flood chance, then the impact, then a relief plan for officials and the public" width="100%"></p>

- **A fair test:** the 2022 flood is hidden from the model. If the model does not beat a simple rule, the simple rule is used.
- **An exact planner:** Google OR-Tools finds the best plan. The fast planner in the browser is tested against it.
- **People decide:** an official opens every camp, a second person checks every report, and every action is written down.
- **Open about gaps:** the dashboard shows the range, the false alarms and the people that the plan does not reach.

## Start in 5 minutes

You need Python 3.12 or newer. The practice data needs no internet and no keys.

```
cd flood-decision-system
pip install -r requirements.txt
python run.py sample
python add_user.py YOURNAME admin
uvicorn flood.api:app --port 8000
```

Open `http://localhost:8000` and log in. The Urdu page, `http://localhost:8000/urdu.html`, needs no login.

Run the 29 tests with `python -m pytest -q tests`. The planner test also needs [Node](https://nodejs.org).

## Use real data
1. Delete everything in `data/made`.
2. Go to data.humdata.org, search "UNOSAT Pakistan flood", and download the flood shape files for dates in 2022, 2023, 2024 and 2025. Put each in `data/raw/floodmaps` and name it by its date, like `2022-08-29.zip`. At least three different years are needed, and 2022 is the test year. Use only maps that cover all of Dadu, because a square without water is counted as dry.
3. Run `python run.py all`. It downloads the river, rain, people, land, height, roads, hospitals and schools. No key is needed.
4. After that, run `python run.py daily` each day.
5. If you want PostgreSQL with PostGIS, set `DATABASE_URL=postgresql+psycopg://USER:PASSWORD@HOST/flood` and run `python -m flood.db`. Never write the password in a file. The server uses the same database for users, plans and reports. Without it, it uses a small file.

With real data only schools are used as camp places, with room for 500 people each unless you set `school_places`. Check the room of every school.

Read the scores on the page "Can we trust it" before you believe any plan.

## Another district
Copy `settings/dadu.toml`, for example to `muzaffargarh.toml`. Change the borders, river line, tehsil ids, census numbers and river point. Then run with `DISTRICT=muzaffargarh`. Practice data works only for Dadu.

## How it decides
- **River level:** the flow is compared with the largest flow of every year since 1984 (Gumbel fit for floods of 2, 5 and 20 years).
- **Flood chance:** four ways are compared: a simple rule, logistic regression, Random Forest, XGBoost. The best is chosen without looking at 2022. Then 2022 is the test. If the model does not beat the simple rule, the simple rule is used.
- **When a square counts as flooded:** from the chance that gave the best match in the other years, not from 50%.
- **People in danger:** the sum of chance x people. It is an average, not a head count.
- **Need:** people in danger x weight (cut off +0.5, hospital over 60 minutes away +0.3, small and far +0.2). These weights are a choice. Officials should check them.
- **Plan:** it reaches the most need with the camps, tents, seats and boat hours you have. Small, far villages get at least 60% of their fair share. `flood/plan.py` finds the exact answer with OR-Tools. The website uses a fast search that stayed within 1% of it in 8 different cases.
- **Dry place:** it must stay under the flood line on all 7 days, also with the high forecast.

## Files
`flood/collect.py` downloads · `grid.py` squares · `sample.py` practice data · `risk.py` flood chance and test · `impact.py` people, roads, need · `plan.py` relief plan · `export.py` website files · `api.py` server, login, record · `db.py` and `schema.sql` PostGIS · `website/` dashboard and Urdu page · `tests/` · `docs/functions.md` all 56 functions · `docs/user_test.md` test with 5 officials

## What it cannot do yet

- It has never run with real data. The downloaders are written but not tested with the real sources.
- It has not been compared with the official reports of August 2022.
- It looks at big river floods only. In 2022, water also came to Dadu from the hill streams in the west.
- A disaster officer and a fluent Urdu reader have not checked it yet.
- Voice, Sindhi and backup are not built. See [all 56 functions](docs/functions.md) and the [test with officials](docs/user_test.md).

## Data and thanks

Borders: [geoBoundaries](https://www.geoboundaries.org) (CC BY 4.0). River line: [Natural Earth](https://www.naturalearthdata.com). People: Pakistan census 2023. The downloaders are written for Open-Meteo and GloFAS, UNOSAT flood maps, WorldPop, OpenStreetMap, ESA WorldCover and Copernicus DEM. Water, food and toilets follow the Sphere minimum standards.

[Back to all projects](../README.md)
