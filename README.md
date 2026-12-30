# Cypress end-to-end tests

[![tests](https://github.com/haiderijazrana/cypress-e2e-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/haiderijazrana/cypress-e2e-tests/actions/workflows/tests.yml)

Tests for [demoblaze.com](https://www.demoblaze.com), a public practice shop, written with Cypress and TypeScript.

## What is tested

| File | Covers | API |
|---|---|---|
| `catalogue.cy.ts` | Product list, category filter, API failure | Real and stubbed |
| `cart.cy.ts` | Buying, totals, removing items, required fields | Real |
| `login.cy.ts` | Login errors and empty fields | Stubbed |
| `known-defects.cy.ts` | Bugs found on the site | Real |

Login is stubbed so the tests need no account on a site other people share.

## Bugs found

- An empty cart can be purchased, for 0 USD.
- The order confirmation shows the previous month. The code prints `getMonth()`, which starts at 0, without adding 1.
- Opening the cart before the home page skips the visitor cookie, so all such visitors share one cart. The tests avoid this by starting on the home page.

## A flaky test and its fix

Some orders failed because the name field was empty. The pop-up form takes focus when its opening animation ends, so text typed before that was lost. The `modalReady` command now waits for that focus instead of using a fixed delay.

## Run it

```bash
npm ci
npm test           # headless
npm run open       # Cypress app
npm run typecheck
```

GitHub Actions runs the four files in parallel and keeps screenshots of failures.
