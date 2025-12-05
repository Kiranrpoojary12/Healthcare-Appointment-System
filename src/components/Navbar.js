import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

export default function Navbar(){
  const nav = useNavigate();
  const logout = () => { nav("/login"); };

  return (
    <header className="hc-navbar">
      <div className="hc-left">
        <div className="hc-logo">Aarogya Care</div>
        <div className="hc-sub">Hospital Management</div>
      </div>
      <div className="hc-right">
        <button className="hc-logout" onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
