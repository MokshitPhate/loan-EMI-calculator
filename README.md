# Loan EMI Calculator

A small React app that calculates the monthly EMI and total interest for a loan.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5173. To run the tests: `npm test`.

## What it does

- Takes loan amount, yearly interest rate and tenure (in years or months)
- Validates the input and shows an error under the field that is wrong
- Shows monthly EMI, total interest and total payable

## Formula

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

P is the loan amount, r is the monthly interest rate (yearly rate / 12 / 100) and n is the number of months. If the rate is 0, EMI is just P / n.

## Validation rules

- Amount: at least 1,000
- Rate: 0 to 50 (%)
- Tenure: whole number of months, 1 to 360 (30 years)

## Tests

`src/emi.test.js` covers the formula (including 0% interest) and the validation cases like empty fields, negative rate, decimal months and tenure over 360.

## Files

- `src/emi.js` – calculation and validation
- `src/App.jsx` – the form and result
- `src/App.css` – styles
