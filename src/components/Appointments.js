import React, { useState } from "react";
import doctors from "../data";
import Navbar from "./Navbar";
import "./Dashboard.css";

function Appointments() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [date, setDate] = useState("");

  const bookAppointment = () => {
    if (!date || !selectedDoctor) return alert("Select doctor and date");

    const newAppointment = {
      id: Date.now(),
      doctor: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date
    };

    const existing = JSON.parse(localStorage.getItem("appointments")) || [];

    const updated = [...existing, newAppointment];

    localStorage.setItem("appointments", JSON.stringify(updated));
    alert("Appointment booked!");

    setDate("");
    setSelectedDoctor(null);
  };

  return (
    <>
      <Navbar />

      <div className="appointments-container">
        <h2 className="heading">Book Appointment</h2>

        <div className="doctor-list">
          {doctors.map((d) => (
            <div
              className={`doctor-card ${selectedDoctor?.id === d.id ? "active" : ""}`}
              key={d.id}
              onClick={() => setSelectedDoctor(d)}
            >
              <img src={d.image} alt={d.name} />
              <h3>{d.name}</h3>
              <p>{d.specialty}</p>
            </div>
          ))}
        </div>

        <div className="booking-box">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button onClick={bookAppointment}>Book Now</button>
        </div>
      </div>
    </>
  );
}

export default Appointments;
