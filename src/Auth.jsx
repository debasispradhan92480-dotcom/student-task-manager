import { useState } from "react";
import "./Auth.css";

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const changeMode = (register) => {
    setIsRegister(register);
    setError("");
    setSuccess("");
    setPassword("");
    setShowPassword(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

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

      changeMode(false);

      setSuccess(
        "Account created successfully! Please sign in."
      );
    } else {
      const savedUser = JSON.parse(
        localStorage.getItem("studyTrackAccount") || "null"
      );

      if (!savedUser || savedUser.email !== userEmail) {
        setError("Account not found. Please register.");
        return;
      }

      onLogin(savedUser);
    }
  };

  return (
    <div className="st-auth-page">

      <div className="st-auth-layout">

        {/* LEFT SIDE */}

        <section className="st-brand-panel">

          <div className="st-brand">

            <img
              src="/studytrack.svg"
              alt=""
              className="st-brand-logo"
            />

            <span>StudyTrack</span>

          </div>

          <div className="st-illustration">

            <img
              src="/study-illustration.svg"
              alt="Illustration of books and study checklist"
            />

          </div>

          <div className="st-brand-content">

            <span className="st-brand-tag">
              YOUR ACADEMIC COMPANION
            </span>

            <h1>
              Plan better.
              <span>Achieve more.</span>
            </h1>

            <p>
              Organize your tasks, stay focused and
              make every study session count.
            </p>

            <div className="st-features">

              <span>✓ Stay focused</span>

              <span>✓ Track progress</span>

              <span>✓ Build habits</span>

            </div>

          </div>

          <div className="st-brand-footer">
            Designed for ambitious students.
          </div>

        </section>

        {/* RIGHT SIDE */}

        <section className="st-form-panel">

          <div className="st-form-card">

            <div className="st-form-header">

              <span className="st-eyebrow">
                YOUR STUDY SPACE
              </span>

              <h2>
                {isRegister
                  ? "Create your account"
                  : "Welcome back!"}
              </h2>

              <p>
                {isRegister
                  ? "Start your journey towards better productivity."
                  : "Let's make today productive."}
              </p>

            </div>

            {/* LOGIN AND REGISTER TABS */}

            <div className="st-tabs">

              <button
                type="button"
                className={!isRegister ? "st-active" : ""}
                aria-pressed={!isRegister}
                onClick={() => changeMode(false)}
              >
                Sign in
              </button>

              <button
                type="button"
                className={isRegister ? "st-active" : ""}
                aria-pressed={isRegister}
                onClick={() => changeMode(true)}
              >
                Register
              </button>

            </div>

            <form
              className="st-form"
              onSubmit={handleSubmit}
            >

              {/* FULL NAME */}

              {isRegister && (

                <div className="st-field">

                  <label htmlFor="st-name">
                    Full name
                  </label>

                  <div className="st-input-box">

                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="8" r="4"/>
                      <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
                    </svg>

                    <input
                      id="st-name"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />

                  </div>

                </div>

              )}

              {/* EMAIL */}

              <div className="st-field">

                <label htmlFor="st-email">
                  Email address
                </label>

                <div className="st-input-box">

                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18"
                      height="14" rx="3"/>
                    <path d="m3 7 9 6 9-6"/>
                  </svg>

                  <input
                    id="st-email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div className="st-field">

                <label htmlFor="st-password">
                  Password
                </label>

                <div className="st-input-box">

                  <svg viewBox="0 0 24 24">
                    <rect x="5" y="10" width="14"
                      height="11" rx="3"/>
                    <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
                  </svg>

                  <input
                    id="st-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 6 characters"
                    autoComplete="off"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="st-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* MESSAGES */}

              {error && (
                <div className="st-error" role="alert">
                  {error}
                </div>
              )}

              {success && (
                <div className="st-success" role="status">
                  {success}
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="st-submit"
              >

                {isRegister
                  ? "Create account"
                  : "Sign in"}

                <span>→</span>

              </button>

            </form>

            <p className="st-switch">

              {isRegister
                ? "Already have an account?"
                : "New to StudyTrack?"}

              <button
                type="button"
                onClick={() => changeMode(!isRegister)}
              >

                {isRegister
                  ? "Sign in"
                  : "Create account"}

              </button>

            </p>

            <div className="st-notice">

              Local account only. Passwords are not
              verified. Do not use a real password.

            </div>

          </div>

        </section>

      </div>

    </div>
  );
}

export default Auth;