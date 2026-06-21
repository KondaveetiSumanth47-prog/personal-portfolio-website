import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const AuthPage = () => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user =
        mode === "login"
          ? await login({ email: form.email, password: form.password })
          : await register(form);
      navigate(user.role === "ADMIN" ? "/admin" : "/market");
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-layout">
      <form className="panel auth-card" onSubmit={submit}>
        <div className="segmented">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        {mode === "register" && (
          <label className="form-label">
            Name
            <input
              className="form-control"
              name="name"
              value={form.name}
              onChange={updateField}
              required
            />
          </label>
        )}
        <label className="form-label">
          Email
          <input
            className="form-control"
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            required
          />
        </label>
        <label className="form-label">
          Password
          <input
            className="form-control"
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            required
            minLength={6}
          />
        </label>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
        </button>
        <p className="demo-note">Demo: user@shopez.com / user123 or admin@shopez.com / admin123</p>
      </form>
    </section>
  );
};

export default AuthPage;
