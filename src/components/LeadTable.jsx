import StatusToggle from "./StatusToggle";

const formatDate = (value) => {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
};

const LeadTable = ({ leads, onStatusChange, onDelete, updatingId }) => {
  if (!leads.length) {
    return (
      <div className="text-center border rounded bg-white p-5">
        <h2 className="h5 mb-2">No leads found</h2>
        <p className="text-secondary mb-0">New enquiries will appear here.</p>
      </div>
    );
  }

  return (
    <>
      <div className="d-none d-lg-block table-responsive border rounded bg-white">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Budget</th>
              <th>Message</th>
              <th>Status</th>
              <th>Created</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id || lead.id}>
                <td className="fw-semibold">{lead.name}</td>
                <td>
                  <a href={`mailto:${lead.email}`}>{lead.email}</a>
                </td>
                <td>{lead.budgetRange}</td>
                <td className="message-cell">{lead.message}</td>
                <td style={{ minWidth: "145px" }}>
                  <StatusToggle
                    value={lead.status || "New"}
                    disabled={updatingId === (lead._id || lead.id)}
                    onChange={(status) => onStatusChange(lead, status)}
                  />
                </td>
                <td>{formatDate(lead.createdAt)}</td>
                <td className="text-end">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    type="button"
                    onClick={() => onDelete(lead)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-lg-none lead-card-list">
        {leads.map((lead) => {
          const leadId = lead._id || lead.id;

          return (
            <article className="card lead-card shadow-sm" key={leadId}>
              <div className="card-body">
                <div className="d-flex justify-content-between gap-3 mb-2">
                  <div className="min-w-0">
                    <h2 className="h6 mb-1 text-truncate">{lead.name}</h2>
                    <a className="small text-break" href={`mailto:${lead.email}`}>
                      {lead.email}
                    </a>
                  </div>
                  <span className="badge text-bg-light border align-self-start">
                    {lead.budgetRange}
                  </span>
                </div>

                <p className="text-secondary small mb-3 lead-card-message">
                  {lead.message}
                </p>

                <div className="row g-2 align-items-center">
                  <div className="col-12 col-sm-5">
                    <StatusToggle
                      value={lead.status || "New"}
                      disabled={updatingId === leadId}
                      onChange={(status) => onStatusChange(lead, status)}
                    />
                  </div>
                  <div className="col-6 col-sm-4 text-secondary small">
                    {formatDate(lead.createdAt)}
                  </div>
                  <div className="col-6 col-sm-3 text-end">
                    <button
                      className="btn btn-outline-danger btn-sm"
                      type="button"
                      onClick={() => onDelete(lead)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
};

export default LeadTable;
