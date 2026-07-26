import { Link } from "react-router-dom";
import LeadForm from "../components/LeadForm";

const Home = () => (
  <main className="site-shell">
    <nav className="navbar navbar-expand bg-white border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">
          LeadDesk
        </Link>
        <Link className="btn btn-outline-primary btn-sm" to="/login">
          Admin
        </Link>
      </div>
    </nav>

    <section className="py-4 py-lg-5">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center text-lg-start">
            <span className="badge text-bg-primary-subtle text-primary border border-primary-subtle mb-3">
              Client Enquiry Portal
            </span>
            <h1 className="display-5 fw-bold mb-3 home-title">
              Capture every project lead in one clean desk.
            </h1>
            <p className="lead text-secondary mb-4">
              Share your requirements and budget. The team will review your
              enquiry and follow up with the right next step.
            </p>
            <div className="row g-3">
              <div className="col-12 col-sm-4">
                <div className="metric-box">
                  <strong>Fast</strong>
                  <span>Submission</span>
                </div>
              </div>
              <div className="col-12 col-sm-4">
                <div className="metric-box">
                  <strong>Clear</strong>
                  <span>Budgets</span>
                </div>
              </div>
              <div className="col-12 col-sm-4">
                <div className="metric-box">
                  <strong>Simple</strong>
                  <span>Follow-up</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h4 mb-3">Start a conversation</h2>
                <LeadForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default Home;
