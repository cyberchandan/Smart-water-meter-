import { useState } from "react";
import "./ReportIssue.css";

export default function ReportIssue() {
  const [submitted, setSubmitted] = useState(false);

  const [tickets, setTickets] = useState([
    {
      id: "TKT-9921",
      issue: "Bill Discrepancy",
      status: "Resolved",
    },
    {
      id: "TKT-9840",
      issue: "Meter Display Error",
      status: "Closed",
    },
    {
      id: "TKT-9320",
      issue: "Meter Display Error",
      status: "Closed",
    },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTicket = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      issue: "New Issue Submitted",
      status: "Pending",
    };

    setTickets([newTicket, ...tickets]);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);

    e.target.reset();
  };

  return (
    <div className="report-issue">
      <h2>Report an Issue</h2>

      <div className="issue-grid">
        {/* LEFT FORM */}
        <div className="issue-card">
          <h3>New Grievance</h3>

          {submitted && (
            <div className="success-msg">
              ✅ Ticket submitted successfully!
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label>Issue Category</label>
            <select required>
              <option>Meter Fault</option>
              <option>Billing Issue</option>
              <option>Water Leakage</option>
              <option>Low Pressure</option>
              <option>Other</option>
            </select>

            <label>Description</label>
            <textarea
              rows="4"
              placeholder="Describe your issue"
              required
            ></textarea>

            <label>Attachment (optional)</label>
            <input type="file" />

            <button type="submit" className="submit-btn">
              Submit Ticket
            </button>
          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="issue-side">
          <div className="help-card">
            <h4>Need Help Immediately?</h4>
            <p>24/7 Helpline</p>
            <strong>1800-123-4567</strong>
          </div>

          <div className="tickets-card">
            <h4>Recent Tickets</h4>

            {tickets.map((t) => (
              <div className="ticket" key={t.id}>
                <span>{t.id}</span>
                <span>{t.issue}</span>
                <span
                  className={`status ${
                    t.status === "Pending" ? "pending" : "green"
                  }`}
                >
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
