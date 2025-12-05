import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import doctorsData, { departments } from "../data";
import DoctorsList from "./DoctorsList";
import AppointmentModal from "./AppointmentModal";
import PatientTable from "./PatientTable";
import "./Dashboard.css";

export default function Dashboard(){
  const [selectedDept, setSelectedDept] = useState(departments[0].id);
  const [appointments, setAppointments] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(()=>{
    const saved = JSON.parse(localStorage.getItem("hc_appointments") || "[]");
    setAppointments(saved);
  },[]);

  const openBooking = (doctor) => {
    setSelectedDoctor(doctor);
    setModalOpen(true);
  };

  const addAppointment = (appt) => {
    // prevent exact duplicate (same doctor + date + time)
    const exists = appointments.find(a => a.doctorId === appt.doctorId && a.date === appt.date && a.time === appt.time);
    if(exists){
      alert("Already booked at this date & time.");
      return false;
    }
    const next = [...appointments, appt];
    setAppointments(next);
    localStorage.setItem("hc_appointments", JSON.stringify(next));
    return true;
  };

  // grouped doctors by selected department
  const doctors = doctorsData.filter(d => d.departmentId === selectedDept);

  // compute status for doctors (Busy if they have appointment today at any time)
  const todayStr = new Date().toISOString().split("T")[0];
  const doctorStatus = (docId) => {
    const hasToday = appointments.find(a => a.doctorId === docId && a.date === todayStr);
    return hasToday ? "Busy" : "Available";
  };

  return (
    <div>
      <Navbar />
      <div className="container dashboard-wrap">
        <aside className="sidebar glass-soft">
          <h3>Departments</h3>
          <ul className="dept-list">
            {departments.map(dep => (
              <li key={dep.id} className={dep.id === selectedDept ? "active" : ""} onClick={()=>setSelectedDept(dep.id)}>
                {dep.name}
              </li>
            ))}
          </ul>
        </aside>

        <main className="main-panel">
          <div className="panel-header">
            <h2>{departments.find(d=>d.id===selectedDept)?.name}</h2>
            <div className="summary">Appointments: <strong>{appointments.length}</strong></div>
          </div>

          <DoctorsList doctors={doctors} statusFn={doctorStatus} onBook={openBooking} />

          <section className="appointments-section">
            <h3>Your Appointments</h3>
            <PatientTable appointments={appointments} />
          </section>
        </main>
      </div>

      {modalOpen && selectedDoctor && (
        <AppointmentModal doctor={selectedDoctor} onClose={()=>setModalOpen(false)} addAppointment={addAppointment} />
      )}
    </div>
  );
}
