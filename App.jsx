import { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  // When the interest rate is 0%, EMI is simply principal / tenure.
  if (monthlyRate === 0) return principal / months;

  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [years, setYears] = useState('5');
  const [submitted, setSubmitted] = useState(true);

  const errors = useMemo(() => {
    const next = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const tenure = Number(years);

    if (amount.trim() === '' || !Number.isFinite(principal) || principal <= 0) {
      next.amount = 'Enter a loan amount greater than 0.';
    } else if (principal > 1000000000) {
      next.amount = 'Loan amount must be ₹1,00,00,00,000 or less.';
    }

    if (rate.trim() === '' || !Number.isFinite(annualRate) || annualRate < 0) {
      next.rate = 'Enter a valid interest rate (0% or higher).';
    } else if (annualRate > 100) {
      next.rate = 'Interest rate must be 100% or less.';
    }

    if (years.trim() === '' || !Number.isFinite(tenure) || !Number.isInteger(tenure) || tenure <= 0) {
      next.years = 'Enter tenure as a whole number of years.';
    } else if (tenure > 40) {
      next.years = 'Tenure must be 40 years or less.';
    }

    return next;
  }, [amount, rate, years]);

  const result = useMemo(() => {
    if (Object.keys(errors).length > 0) return null;

    const principal = Number(amount);
    const months = Number(years) * 12;
    const emi = calculateEmi(principal, Number(rate), months);
    const totalPayment = emi * months;

    return {
      emi,
      totalInterest: totalPayment - principal,
      totalPayment,
    };
  }, [amount, rate, years, errors]);

  const showResults = submitted && result;

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="page-shell">
      <section className="calculator-card" aria-labelledby="page-title">
        <div className="intro">
          <span className="eyebrow">PLAN YOUR LOAN</span>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p>Estimate your monthly payment and the total interest on your loan.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="1"
              max="1000000000"
              step="1000"
              inputMode="decimal"
              value={amount}
              onChange={(event) => { setAmount(event.target.value); setSubmitted(true); }}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'amount-error' : undefined}
            />
            {errors.amount && <small className="error" id="amount-error">{errors.amount}</small>}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input
              id="rate"
              type="number"
              min="0"
              max="100"
              step="0.01"
              inputMode="decimal"
              value={rate}
              onChange={(event) => { setRate(event.target.value); setSubmitted(true); }}
              aria-invalid={Boolean(errors.rate)}
              aria-describedby={errors.rate ? 'rate-error' : undefined}
            />
            {errors.rate && <small className="error" id="rate-error">{errors.rate}</small>}
          </div>

          <div className="field">
            <label htmlFor="years">Loan tenure (years)</label>
            <input
              id="years"
              type="number"
              min="1"
              max="40"
              step="1"
              inputMode="numeric"
              value={years}
              onChange={(event) => { setYears(event.target.value); setSubmitted(true); }}
              aria-invalid={Boolean(errors.years)}
              aria-describedby={errors.years ? 'years-error' : undefined}
            />
            {errors.years && <small className="error" id="years-error">{errors.years}</small>}
          </div>

          <button type="submit">Calculate EMI</button>
        </form>

        <section className="results" aria-live="polite" aria-label="EMI results">
          <h2>Your estimate</h2>
          {showResults ? (
            <>
              <div className="emi-result">
                <span>Monthly EMI</span>
                <strong>{currency.format(result.emi)}</strong>
              </div>
              <div className="result-row">
                <span>Total interest</span>
                <strong>{currency.format(result.totalInterest)}</strong>
              </div>
              <div className="result-row">
                <span>Total amount payable</span>
                <strong>{currency.format(result.totalPayment)}</strong>
              </div>
            </>
          ) : (
            <p className="placeholder">Enter valid loan details to see your estimate.</p>
          )}
        </section>
        <p className="disclaimer">This is an estimate for illustration only. Actual EMI may vary based on lender terms, fees and repayment dates.</p>
      </section>
      <footer>Built with React</footer>
    </main>
  );
}
