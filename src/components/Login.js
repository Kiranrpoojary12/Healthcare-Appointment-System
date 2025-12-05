import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login(){
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // trivial auth: check localStorage "hc_users"
    const users = JSON.parse(localStorage.getItem("hc_users") || "[]");
    const found = users.find(u => u.email === email && u.password === password);
    if(!found){
      alert("Invalid credentials — register first or check details.");
      return;
    }
    // mark current user
    localStorage.setItem("hc_current", JSON.stringify(found));
    nav("/dashboard");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card glass">
        <h1 className="brand">Aarogya Care</h1>
        <p className="lead">Patient Login</p>

        <form onSubmit={handleLogin} className="auth-form">
          <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input required type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn-primary" type="submit">Login</button>
        </form>

        <p className="small">New here? <Link to="/register">Create account</Link></p>
      </div>
    </div>
  );
}
