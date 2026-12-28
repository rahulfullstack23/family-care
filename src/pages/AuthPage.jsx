import { useState } from "react";

function AuthPage({ onLogin, onSignup }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((oldForm) => ({ ...oldForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!isLogin && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      if (isLogin) await onLogin(form.email, form.password);
      else await onSignup(form.email, form.password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function changeMode() {
    setIsLogin((oldValue) => !oldValue);
    setForm({ email: "", password: "", confirmPassword: "" });
    setError("");
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-icon">+</div>
          <h1>FamilyCare</h1>
          <p>Care for your loved ones</p>
        </div>

        <h2>{isLogin ? "Welcome back" : "Create your account"}</h2>
        <p className="muted auth-intro">
          {isLogin ? "Log in to manage your family's records." : "Sign up to start using FamilyCare."}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email address
            <input type="email" name="email" value={form.email} onChange={handleChange}
              placeholder="you@example.com" required />
          </label>
          <label>Password
            <input type="password" name="password" value={form.password} onChange={handleChange}
              placeholder="Enter password" minLength="6" required />
          </label>
          {!isLogin && (
            <label>Confirm password
              <input type="password" name="confirmPassword" value={form.confirmPassword}
                onChange={handleChange} placeholder="Enter password again" minLength="6" required />
            </label>
          )}
          {error && <p className="error-message">{error}</p>}
          <button className="primary-button full-button" type="submit" disabled={loading}>
            {loading ? "Please wait..." : isLogin ? "Login" : "Create account"}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button type="button" onClick={changeMode}>{isLogin ? "Sign up" : "Login"}</button>
        </p>
      </div>
    </main>
  );
}

export default AuthPage;
