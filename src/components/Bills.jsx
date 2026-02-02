import "./Bills.css";

const payments = [
  {
    id: "TXN-001",
    date: "12 Jan 2025",
    amount: "₹450.00",
    status: "Paid",
  },
  {
    id: "TXN-002",
    date: "12 Dec 2024",
    amount: "₹420.00",
    status: "Paid",
  },
  {
    id: "TXN-003",
    date: "12 Nov 2024",
    amount: "₹480.00",
    status: "Paid",
  },
  {
    id: "TXN-004",
    date: "12 Oct 2024",
    amount: "₹500.00",
    status: "Pending",
  },
];

export default function Bills() {
  return (
    <div className="bills">
      <h2>Bills & Payments</h2>

      {/* SUMMARY CARDS */}
      <div className="bill-cards">
        <div className="bill-card highlight">
          <p>Current Due Amount</p>
          <h3>₹0.00</h3>
          <button className="pay-btn">Pay Now</button>
        </div>

        <div className="bill-card">
          <p>Last Payment</p>
          <h3>₹450.00</h3>
        </div>

        <div className="bill-card">
          <p>Avg Monthly Bill</p>
          <h3>₹450.00</h3>
        </div>
      </div>

      {/* PAYMENT HISTORY */}
      <h3 className="section-title">Payment History</h3>

      <div className="table-wrapper">
        <table className="payment-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Invoice</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.date}</td>
                <td>{p.amount}</td>
                <td>
                  <span
                    className={`status ${
                      p.status === "Paid" ? "paid" : "pending"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td>
                  <button className="invoice-btn">Download</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
