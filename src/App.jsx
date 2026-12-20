import React, { useMemo, useState } from 'react';

const money = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10');
  const [years, setYears] = useState('5');

  const errors = {
    amount: amount === '' || !Number.isFinite(Number(amount)) || Number(amount) <= 0
      ? 'Enter a loan amount greater than 0.' : '',
    rate: rate === '' || !Number.isFinite(Number(rate)) || Number(rate) < 0 || Number(rate) > 100
      ? 'Enter an annual interest rate from 0 to 100.' : '',
    years: years === '' || !Number.isFinite(Number(years)) || Number(years) <= 0 || Number(years) > 30
      ? 'Enter a tenure greater than 0 and up to 30 years.' : '',
  };

  const result = useMemo(() => {
    if (errors.amount || errors.rate || errors.years) return null;
    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(years) * 12;
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * (1 + monthlyRate) ** months /
        ((1 + monthlyRate) ** months - 1);
    const totalPayment = emi * months;
    return { emi, totalInterest: totalPayment - principal, totalPayment };
  }, [amount, rate, years]);

  return (
    <main className="page">
      <section className="calculator">
        <div className="intro">
          <span className="eyebrow">SIMPLE FINANCE TOOL</span>
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly instalment and total interest in seconds.</p>
        </div>

        <div className="content">
          <div className="fields">
            <label>
              Loan amount (₹)
              <input type="number" min="1" step="1000" value={amount}
                onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 500000" />
              {errors.amount && <small className="error">{errors.amount}</small>}
            </label>

            <label>
              Annual interest rate (%)
              <input type="number" min="0" max="100" step="0.1" value={rate}
                onChange={(e) => setRate(e.target.value)} placeholder="e.g. 10" />
              {errors.rate && <small className="error">{errors.rate}</small>}
            </label>

            <label>
              Loan tenure (years)
              <input type="number" min="0.1" max="30" step="0.5" value={years}
                onChange={(e) => setYears(e.target.value)} placeholder="e.g. 5" />
              {errors.years && <small className="error">{errors.years}</small>}
            </label>
          </div>

          <section className="results" aria-live="polite">
            <span className="result-label">YOUR MONTHLY EMI</span>
            <div className="emi">{result ? money(result.emi) : '—'}</div>
            <div className="result-row">
              <span>Total interest</span>
              <strong>{result ? money(result.totalInterest) : '—'}</strong>
            </div>
            <div className="result-row">
              <span>Total payment</span>
              <strong>{result ? money(result.totalPayment) : '—'}</strong>
            </div>
            {!result && <p className="hint">Enter valid values to see your calculation.</p>}
          </section>
        </div>
        <p className="note">Estimate only. Actual EMI may vary based on lender terms and fees.</p>
      </section>
    </main>
  );
}