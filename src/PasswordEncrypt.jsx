import React, { useState } from 'react';
import bcrypt from 'bcryptjs';
import './auth.css';

const PasswordEncrypt = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // --- SIGNUP ---
  const handleSignup = (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Please enter email & password");

    const hashedPassword = bcrypt.hashSync(password, 10);

    localStorage.setItem("user", JSON.stringify({ email, hashedPassword }));

    alert("Signup successful!");
  };

  // --- LOGIN ---
  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) return alert("No user found. Sign up first.");

    bcrypt.compare(password, savedUser.hashedPassword, (err, match) => {
      if (match) alert("Login successful!");
      else alert("Wrong password!");
    });
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-card">
        <h2 className="title">Welcome</h2>

        <form className="auth-form">
          <input
            type="email"
            className="input"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="input"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="button-row">
            <button className="btn signup-btn" onClick={handleSignup}>
              Sign Up
            </button>
            <button className="btn login-btn" onClick={handleLogin}>
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PasswordEncrypt;
