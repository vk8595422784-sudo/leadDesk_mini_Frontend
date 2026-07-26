import { useState } from "react";
import { useLeads } from "../context/LeadContext";

const initialForm = {
  name: "",
  email: "",
  budgetRange: "$1k-5k",
  message: "",
};

const LeadForm = () => {
  const { createLead } = useLeads();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSuccess("");
    setError("");

    try {
      await createLead(form);
      setForm(initialForm);
      setSuccess("Thanks. Your enquiry has been submitted.");
    } catch (err) {
      setError(err?.response?.data?.message || "Unable to submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="lead-name">
            Name
          </label>
          <input
            id="lead-name"
            className="form-control"
            type="text"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="lead-email">
            Email
          </label>
          <input
            id="lead-email"
            className="form-control"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            required
          />
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="lead-budget">
            Budget Range
          </label>
          <select
            id="lead-budget"
            className="form-select"
            value={form.budgetRange}
            onChange={(event) => updateField("budgetRange", event.target.value)}
            required
          >
            <option value="<$1k">Less than $1k</option>
            <option value="$1k-5k">$1k - $5k</option>
            <option value="$5k-10k">$5k - $10k</option>
            <option value="$10k+">$10k+</option>
          </select>
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="lead-message">
            Message
          </label>
          <textarea
            id="lead-message"
            className="form-control"
            rows="5"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            required
          />
        </div>
      </div>

      <button
        className="btn btn-primary w-100 mt-4"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
};

export default LeadForm;
