# Loan EMI Calculator

A small, responsive loan EMI calculator built with React and Vite.

## Features
- Inputs for loan amount, annual interest rate and tenure in years
- Input validation with clear inline error messages
- Calculates monthly EMI, total interest and total amount payable
- Handles a 0% interest rate
- Responsive layout and accessible form labels/results

## Run locally
1. Install Node.js (LTS recommended).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build
Run `npm run build` to create a production build in the `dist` folder.

## EMI formula
For a monthly interest rate `r`, principal `P`, and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

The monthly rate is the annual rate divided by 12 and by 100. If the rate is 0%, EMI is `P / n`.

## Notes
This calculator provides an estimate only. Actual loan repayments may differ due to lender-specific fees, rate changes, and repayment terms.
