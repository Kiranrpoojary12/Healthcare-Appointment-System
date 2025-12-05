import React from "react";
import "./Dashboard.css";

function PatientTable({ appointments }) {
  return (
    <table className="patient-table">
      <thead>
        <tr>
          <th>Doctor</th>
          <th>Specialty</th>
          <th>Date</th>
        </tr>
      </thead>

      <tbody>
        {appointments.map((a) => (
          <tr key={a.id}>
            <td>{a.doctor}</td>
            <td>{a.specialty}</td>
            <td>{a.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PatientTable;
