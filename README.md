This project was scaffolded using [Angular CLI](https://github.com/angular/angular-cli) version 19.0.1.

## Accounts Receivable App

An application for managing invoices.

The following tools and libraries are used in the project:

1. [Angular](https://angular.dev)
1. [TailwindCSS](https://www.tailwindcss.com)
1. [Playwright](https://playwright.dev)

## Prerequisites

You will need to [install Node.js](https://nodejs.org/en/download/package-manager) to run this project.

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in the development mode.<br>
Open [http://localhost:4200](http://localhost:4200) to view it in the browser.

### `npm test`

Runs all test files (`.spec.ts`) in the project.<br>

### `npm run test:e2e`

Runs the end-to-end tests using [Playwright](https://playwright.dev).<br>

## Project Todos

Please perform your work as though you were delivering it to a paying client and deploying it into production. We care more about the quality of your solution than necessarily how far you get.

> [!NOTE]
>
> If you receive alternative instructions from a Test Double Agent for this project, then stick to what they said.

## Feature Work: Invoice Currency Conversion

Our customer would like to convert the invoices show page dollar values into different currencies. For example, when a user selects yen from the currency dropdown in user preferences and saves it, the invoice details page should display all amounts in yen with proper formatting.

We have found and forked a currency conversion service here: `src/services/currencyApi.ts`

**Notes:**
- The currency conversion service is unreliable and fails frequently - you cannot modify this service
- Yen does not use decimals and the yen sign postfixes the amount (eg 1000 ¥)
- We should respond with a notification if the currency service is down and render the page in USD.

**Product Owner Notes:**

- You will need to implement a way to compute the totals for the invoice, these values are currently hardcoded.
- The invoice page is used once a month to generate an invoice and we should always use the current exchange rate as it changes frequently.

Example below (user has selected EUR as preferred currency):

```
+-------------------------------------------------------------------------------+
| Invoice Time                                                                  |
| a project by test double                                   [Add New Invoice]  |
+-------------------------------------------------------------------------------+
| Home / Invoices / 6ba7b810-9dad-11d1-80b4-00c04fd430c8                        |
+-------------------------------------------------------------------------------+
|                                                                               |
| +------------+  +-----------------------------------------------------------+ |
| | CircleCi   |  |                   New Relic Invoice                       | |
| |            |  |                                                           | |
| | New Relic  |  | Attn: Matan <Matan@new-relic.com>                         | |
| |            |  | Due Date: 10/20/2020                                      | |
| |            |  | Notes: Send weekly invoices.                              | |
| |            |  |                                                           | |
| |            |  | Projects                                                  | |
| |            |  | +-------------------------------------------------------+ | |
| |            |  | | Name          Description         Price    Qty  Total | | |
| |            |  | | Video Software Subscription...    €128      1   €128  | | |
| |            |  | | Heroku        Monthly server...   €256      1   €256  | | |
| |            |  | +-------------------------------------------------------+ | |
| |            |  |                                                           | |
| |            |  | Services                                                  | |
| |            |  | +-------------------------------------------------------+ | |
| |            |  | | Name              Description     Price    Qty  Total | | |
| |            |  | | Software Dev.     Refactor...     €137      8   €1096 | | |
| |            |  | | Software Dev.     Extract...      €137     12   €1644 | | |
| |            |  | | Software Dev.     Deploy...       €137      9   €1233 | | |
| |            |  | +-------------------------------------------------------+ | |
| |            |  |                                                           | |
| |            |  | Total: €4,357                                             | |
| |            |  |                                                           | |
| +------------+  +-----------------------------------------------------------+ |
|                                                                               |
+-------------------------------------------------------------------------------+
```
