<p align="center"><img src="pictures/banner.svg" alt="Data and messaging agents: send a file in a chat, get a full report back" width="100%"></p>

# Data and messaging agents

These agents bring data analysis to people who do not use data tools. Send a CSV file on Telegram, and a report comes back in the same chat.

## Data analyst

<p align="center"><img src="pictures/analysis.svg" alt="A CSV file sent on Telegram is cleaned, studied for statistics, groups and forecasts, then an AI agent writes the report and sends it back." width="100%"></p>

The numbers come from **JavaScript steps**, and the AI only explains them. This matters, because AI models can make mistakes when they calculate by themselves.

| Step | What it does |
|---|---|
| Clean | Removes doubles, fills gaps, checks rules and limits the number of rows |
| Describe | Profiles each column and gives the data a quality score |
| Study | Statistics, correlation, simple regression and groups |
| Warn | Finds outliers in two ways and raises alerts |
| Look ahead | Forecasts from dates in the data |
| Explain | An AI agent writes the findings in plain words |

## Choose a version

| File | Data comes from | Report goes to | Nodes |
|---|---|---|---:|
| `Complete Telegram data analysis workflow.json` | A CSV on Telegram | Telegram | 51 |
| `Complete workflow of data analysis.json` | A Google Sheet, every hour | Gmail | 39 |
| `Complete Telegram + Gmail data analysis workflow.json` | Both | Both | 90 |

The Telegram bot also understands voice messages. If someone types numbers into the chat, it asks for a CSV file and does not guess.

## Sales chat agent

`AI Chat Agent.json` answers questions about a sales sheet, such as "How many refunds were there in January?". It has a calculator, a short memory and tools that search by date, product or status. It follows a public n8n tutorial, and I keep it here as a learning example.

## Set it up

1. In n8n, open **Workflows → Import from File** and choose a file.
2. For Telegram, make a bot with **@BotFather** and connect its token.
3. Connect the AI accounts the file uses: OpenRouter, OpenAI or Gemini.
4. For the Gmail versions, connect Gmail and Google Sheets, then change the sheet and the email address to yours.
5. Test with a small file first.

## Limits

- A strong correlation does not prove a cause.
- Forecasts from little data are weak.
- Parts of the data go to an AI service. Do not send private or personal data without permission.

[Back to all projects](../README.md)
