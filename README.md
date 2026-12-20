# Loan EMI Calculator

A small responsive React application that calculates monthly loan EMI, total interest, and total payment.

## Features
- Inputs for loan amount, annual interest rate, and tenure in years
- Inline validation for invalid values
- Live EMI and interest calculation
- Handles a 0% interest rate
- Responsive layout

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build for production

```bash
npm run build
```

## EMI formula

For a monthly interest rate greater than zero:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

- `P` = loan principal
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = number of monthly instalments

When the interest rate is 0%, EMI is `P / n`.
