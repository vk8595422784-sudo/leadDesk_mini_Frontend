import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import LeadTable from "../components/LeadTable";
import SearchBar from "../components/SearchBar";
import { useAuth } from "../context/AuthContext";
import { useLeads } from "../context/LeadContext";

const Admin = () => {
  const { logout, user } = useAuth();
  const {
    clearError,
    deleteLead,
    error,
    fetchLeads,
    leads,
    loading,
    updateLead,
  } = useLeads();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    fetchLeads().catch(() => {});
  }, [fetchLeads]);

  const filteredLeads = useMemo(() => {
    const search = query.trim().toLowerCase();

    return leads.filter((lead) => {
      const matchesStatus =
        statusFilter === "All" || (lead.status || "New") === statusFilter;
      const matchesSearch =
        !search ||
        [lead.name, lead.email, lead.message, lead.budgetRange]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(search));

      return matchesStatus && matchesSearch;
    });
  }, [leads, query, statusFilter]);

  const totals = useMemo(
    () => ({
      all: leads.length,
      new: leads.filter((lead) => (lead.status || "New") === "New").length,
      contacted: leads.filter((lead) => lead.status === "Contacted").length,
      closed: leads.filter((lead) => lead.status === "Closed").length,
    }),
    [leads],
  );

  const handleStatusChange = async (lead, status) => {
    const id = lead._id || lead.id;
    setUpdatingId(id);

    try {
      await updateLead(id, { status });
    } finally {
      setUpdatingId("");
    }
  };

  const handleDelete = async (lead) => {
    const id = lead._id || lead.id;
    await deleteLead(id);
  };

  return (
    <main className="admin-page min-vh-100">
      <nav className="navbar navbar-expand-lg bg-white border-bottom">
        <div className="container-fluid px-3 px-md-4">
          <Link className="navbar-brand fw-bold text-primary" to="/">
            LeadDesk
          </Link>
          <div className="d-flex align-items-center gap-3">
            <span className="text-secondary small d-none d-sm-inline">
              {user?.username || "Admin"}
            </span>
            <button
              className="btn btn-outline-secondary btn-sm"
              type="button"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <section className="container-fluid px-3 px-md-4 py-4">
        <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-4">
          <div>
            <h1 className="h3 mb-1">Lead Dashboard</h1>
            <p className="text-secondary mb-0">
              Review enquiries and keep every conversation moving.
            </p>
          </div>
          <button
            className="btn btn-primary align-self-stretch align-self-lg-auto"
            type="button"
            onClick={fetchLeads}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-6 col-lg-3">
            <div className="summary-tile">
              <span>Total</span>
              <strong>{totals.all}</strong>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="summary-tile">
              <span>New</span>
              <strong>{totals.new}</strong>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="summary-tile">
              <span>Contacted</span>
              <strong>{totals.contacted}</strong>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="summary-tile">
              <span>Closed</span>
              <strong>{totals.closed}</strong>
            </div>
          </div>
        </div>

        <div className="row g-3 align-items-center mb-3">
          <div className="col-lg-8">
            <SearchBar value={query} onChange={setQuery} />
          </div>
          <div className="col-lg-4">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger d-flex justify-content-between align-items-start gap-3">
            <span>{error}</span>
            <button
              className="btn-close flex-shrink-0"
              type="button"
              onClick={clearError}
              aria-label="Close"
            />
          </div>
        )}

        {loading && !leads.length ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <LeadTable
            leads={filteredLeads}
            updatingId={updatingId}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}
      </section>
    </main>
  );
};

export default Admin;
