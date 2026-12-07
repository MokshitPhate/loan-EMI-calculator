// EMI = P * r * (1+r)^n / ((1+r)^n - 1)
// P = loan amount, r = monthly rate, n = number of months
export function calculateEmi(amount, annualRate, months) {
  const r = annualRate / 12 / 100;

  let emi;
  if (r === 0) {
    emi = amount / months; // no interest, just split evenly
  } else {
    const growth = Math.pow(1 + r, months);
    emi = (amount * r * growth) / (growth - 1);
  }

  const totalPayable = emi * months;
  const totalInterest = totalPayable - amount;
  return { emi, totalPayable, totalInterest };
}

// returns an object of error messages, empty if everything is fine
export function validate(amount, annualRate, months) {
  const errors = {};

  if (amount === "" || isNaN(amount)) {
    errors.amount = "Enter a loan amount";
  } else if (Number(amount) < 1000) {
    errors.amount = "Amount must be at least 1,000";
  }

  if (annualRate === "" || isNaN(annualRate)) {
    errors.rate = "Enter an interest rate";
  } else if (Number(annualRate) < 0 || Number(annualRate) > 50) {
    errors.rate = "Rate must be between 0 and 50";
  }

  if (months === "" || isNaN(months)) {
    errors.tenure = "Enter a tenure";
  } else if (!Number.isInteger(Number(months)) || Number(months) < 1 || Number(months) > 360) {
    errors.tenure = "Tenure must be a whole number of months, 1 to 360";
  }

  return errors;
}
