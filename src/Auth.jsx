
import { useState } from "react";

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const userEmail = email.trim().toLowerCase();

    if (!userEmail || !password) {
      setError("Please fill all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (isRegister) {
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }

      const user = {
        name: name.trim(),
        email: userEmail,
      };

      localStorage.setItem(
        "studyTrackAccount",
        JSON.stringify(user)
      );

      alert("Demo account created successfully!");

      setIsRegister(false);
      setPassword("");
    } else {
      const savedUser = JSON.parse(
        localStorage.getItem("studyTrackAccount") || "null"
      );

      if (!savedUser || savedUser.email !== userEmail) {
        setError("Demo account not found. Please register.");
        return;
      }

      onLogin(savedUser);
    }
  };

  const switchForm = () => {
    setIsRegister(!isRegister);
    setError("");
    setPassword("");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1 className="auth-logo">📚 StudyTrack</h1>

        <p className="auth-subtitle">
          Manage your studies. Achieve your goals.
        </p>

        <div className="auth-tabs">

          <button
            className={!isRegister ? "auth-active" : ""}
            onClick={() => {
              setIsRegister(false);
              setError("");
              setPassword("");
            }}
          >
            Login
          </button>

          <button
            className={isRegister ? "auth-active" : ""}
            onClick={() => {
              setIsRegister(true);
              setError("");
              setPassword("");
            }}
          >
            Register
          </button>

        </div>

        <h2>
          {isRegister ? "Create Account" : "Welcome Back!"}
        </h2>

        <form onSubmit={handleSubmit} className="auth-form">

          {isRegister && (
            <>
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Demo Password</label>

          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter demo password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button type="submit" className="auth-submit">
            {isRegister ? "Create Account" : "Login"}
          </button>

        </form>

        <p className="auth-switch">

          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <button onClick={switchForm}>
            {isRegister ? "Login" : "Register"}
          </button>

        </p>

        <p className="auth-subtitle">
          Frontend demo only. Do not use a real password.
        </p>

      </div>
    </div>
  );
}

export default Auth;
