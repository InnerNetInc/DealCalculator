import { useState } from "react";

export default function DealCalculator() {
  const [mode, setMode] = useState("rental");

  const [purchasePrice, setPurchasePrice] = useState(0);
  const [repairs, setRepairs] = useState(0);
  const [closingCosts, setClosingCosts] = useState(0);
  const [rent, setRent] = useState(0);
  const [expenses, setExpenses] = useState(0);

  const [interestRate, setInterestRate] = useState(7);
  const [loanTerm, setLoanTerm] = useState(30);
  const [downPayment, setDownPayment] = useState(20);

  // BRRRR inputs
  const [arv, setArv] = useState(0);
  const [ltv, setLtv] = useState(75);

  const loanAmount = purchasePrice * (1 - downPayment / 100);
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = loanTerm * 12;

  const mortgage = loanAmount
    ? (loanAmount * monthlyRate) /
      (1 - Math.pow(1 + monthlyRate, -numPayments))
    : 0;

  const totalInvestment = purchasePrice + repairs + closingCosts;
  const cashFlow = rent - expenses - mortgage;

  const annualCashFlow = cashFlow * 12;
  const cashOnCash = totalInvestment
    ? (annualCashFlow / totalInvestment) * 100
    : 0;

  const noi = rent * 12 - expenses * 12;
  const capRate = purchasePrice ? (noi / purchasePrice) * 100 : 0;

  // BRRRR calculations
  const refiLoan = arv * (ltv / 100);
  const cashOut = refiLoan - totalInvestment;
  const cashLeft = totalInvestment - refiLoan;

  const dealScore =
    cashFlow > 300 ? "🟢 Great Deal" : cashFlow > 0 ? "🟡 Average" : "🔴 Bad Deal";

  const box = { border: "1px solid #ddd", borderRadius: "10px", padding: "15px", marginBottom: "15px" };
  const input = { width: "100%", padding: "8px", margin: "5px 0", borderRadius: "6px", border: "1px solid #ccc" };

  return (
    <div style={{ maxWidth: "420px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>Deal Calculator</h2>

      {/* Mode Toggle */}
      <div style={box}>
        <button onClick={() => setMode("rental")} style={{ marginRight: "10px" }}>Rental</button>
        <button onClick={() => setMode("brrrr")}>BRRRR</button>
      </div>

      {/* Property */}
      <div style={box}>
        <h3>Property</h3>
        <input style={input} type="number" placeholder="Purchase Price" onChange={(e) => setPurchasePrice(Number(e.target.value))} />
        <input style={input} type="number" placeholder="Repairs" onChange={(e) => setRepairs(Number(e.target.value))} />
        <input style={input} type="number" placeholder="Closing Costs" onChange={(e) => setClosingCosts(Number(e.target.value))} />
      </div>

      {/* Financing */}
      <div style={box}>
        <h3>Financing</h3>
        <input style={input} type="number" placeholder="Down Payment %" onChange={(e) => setDownPayment(Number(e.target.value))} />
        <input style={input} type="number" placeholder="Interest Rate %" onChange={(e) => setInterestRate(Number(e.target.value))} />
        <input style={input} type="number" placeholder="Loan Term" onChange={(e) => setLoanTerm(Number(e.target.value))} />
      </div>

      {/* Income */}
      <div style={box}>
        <h3>Income & Expenses</h3>
        <input style={input} type="number" placeholder="Monthly Rent" onChange={(e) => setRent(Number(e.target.value))} />
        <input style={input} type="number" placeholder="Monthly Expenses" onChange={(e) => setExpenses(Number(e.target.value))} />
      </div>

      {/* BRRRR Section */}
      {mode === "brrrr" && (
        <div style={box}>
          <h3>BRRRR</h3>
          <input style={input} type="number" placeholder="ARV" onChange={(e) => setArv(Number(e.target.value))} />
          <input style={input} type="number" placeholder="Refi LTV %" onChange={(e) => setLtv(Number(e.target.value))} />
        </div>
      )}

      {/* Results */}
      <div style={box}>
        <h3>Results</h3>
        <p>Total Investment: ${totalInvestment.toFixed(0)}</p>
        <p>Mortgage: ${mortgage.toFixed(0)}</p>
        <p>Cash Flow: ${cashFlow.toFixed(0)}</p>
        <p>Cash-on-Cash: {cashOnCash.toFixed(1)}%</p>
        <p>Cap Rate: {capRate.toFixed(1)}%</p>

        {mode === "brrrr" && (
          <>
            <p>Refi Loan: ${refiLoan.toFixed(0)}</p>
            <p>Cash Out: ${cashOut.toFixed(0)}</p>
            <p>Cash Left In Deal: ${cashLeft.toFixed(0)}</p>
          </>
        )}

        <p style={{ fontWeight: "bold" }}>{dealScore}</p>
      </div>

      <button style={{ width: "100%", padding: "10px" }} onClick={() => window.location.reload()}>
        Reset
      </button>
    </div>
  );
}
