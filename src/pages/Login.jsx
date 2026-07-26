import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { error, isAuthenticated, login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setLocalError("");

    try {
      if (mode === "register") {
        await register(form);
      } else {
        await login({
          username: form.username,
          password: form.password,
        });
      }

      navigate("/admin");
    } catch (err) {
      setLocalError(err?.response?.data?.message || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page min-vh-100 d-flex align-items-center py-4 py-sm-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5">
            <div className="card shadow-sm">
              <div className="card-body p-3 p-sm-4 p-md-5">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                  <div>
                    <h1 className="h3 mb-1">LeadDesk</h1>
                    <p className="text-secondary mb-0">Admin access</p>
                  </div>
                  <Link className="btn btn-outline-secondary btn-sm" to="/">
                    Home
                  </Link>
                </div>

                <div className="btn-group w-100 mb-4" role="group">
                  <button
                    className={`btn ${mode === "login" ? "btn-primary" : "btn-outline-primary"}`}
                    type="button"
                    onClick={() => setMode("login")}
                  >
                    Login
                  </button>
                  <button
                    className={`btn ${mode === "register" ? "btn-primary" : "btn-outline-primary"}`}
                    type="button"
                    onClick={() => setMode("register")}
                  >
                    Register
                  </button>
                </div>

                {(localError || error) && (
                  <div className="alert alert-danger">{localError || error}</div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="admin-username">
                      Username
                    </label>
                    <input
                      id="admin-username"
                      className="form-control"
                      value={form.username}
                      onChange={(event) => updateField("username", event.target.value)}
                      required
                    />
                  </div>

                  {mode === "register" && (
                    <div className="mb-3">
                      <label className="form-label" htmlFor="admin-email">
                        Email
                      </label>
                      <input
                        id="admin-email"
                        className="form-control"
                        type="email"
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        required
                      />
                    </div>
                  )}

                  <div className="mb-4">
                    <label className="form-label" htmlFor="admin-password">
                      Password
                    </label>
                    <input
                      id="admin-password"
                      className="form-control"
                      type="password"
                      minLength="8"
                      value={form.password}
                      onChange={(event) => updateField("password", event.target.value)}
                      required
                    />
                  </div>

                  <button className="btn btn-primary w-100" type="submit" disabled={submitting}>
                    {submitting ? "Please wait..." : mode === "register" ? "Create Admin" : "Login"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
