import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register(){
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("hc_users") || "[]");
    // simple duplicate email check
    if(users.find(u => u.email === email)){
      alert("Email already registered. Please login.");
      return;
    }
    const user = { id: Date.now(), name, email, password };
    users.push(user);
    localStorage.setItem("hc_users", JSON.stringify(users));
    localStorage.setItem("hc_current", JSON.stringify(user));
    alert("Registration successful!");
    nav("/dashboard");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card glass">
        <h1 className="brand">Aarogya Care</h1>
        <p className="lead">Create an account</p>

        <form onSubmit={handleRegister} className="auth-form">
          <input required placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
          <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input required type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn-primary" type="submit">Register</button>
        </form>

        <p className="small">Already registered? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}
