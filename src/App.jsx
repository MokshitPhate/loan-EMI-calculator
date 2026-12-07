import { useState } from "react";
import { calculateEmi, validate } from "./emi";
import "./App.css";

function formatMoney(n) {
  return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
}

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [unit, setUnit] = useState("years");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    const months = unit === "years" ? Number(tenure) * 12 : Number(tenure);
    const foundErrors = validate(amount, rate, tenure === "" ? "" : months);

    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      setResult(null);
      return;
    }
    setResult(calculateEmi(Number(amount), Number(rate), months));
  }

  function handleReset() {
    setAmount("");
    setRate("");
    setTenure("");
    setErrors({});
    setResult(null);
  }

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label>
          Loan amount (₹)
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        {errors.amount && <p className="error">{errors.amount}</p>}

        <label>
          Interest rate (% per year)
          <input type="number" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} />
        </label>
        {errors.rate && <p className="error">{errors.rate}</p>}

        <label>
          Tenure
          <div className="row">
            <input type="number" value={tenure} onChange={(e) => setTenure(e.target.value)} />
            <select value={unit} onChange={(e) => setUnit(e.target.value)}>
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
        </label>
        {errors.tenure && <p className="error">{errors.tenure}</p>}

        <div className="buttons">
          <button type="submit">Calculate</button>
          <button type="button" className="secondary" onClick={handleReset}>Reset</button>
        </div>
      </form>

      {result && (
        <div className="result">
          <p>Monthly EMI: <strong>{formatMoney(result.emi)}</strong></p>
          <p>Total interest: <strong>{formatMoney(result.totalInterest)}</strong></p>
          <p>Total payable: <strong>{formatMoney(result.totalPayable)}</strong></p>
        </div>
      )}
    </div>
  );
}
