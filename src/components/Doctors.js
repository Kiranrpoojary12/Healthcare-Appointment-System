import React, { useState } from "react";
import "./Doctors.css";

const Doctors = ({ onSelectDoctor }) => {
  const [selectedDept, setSelectedDept] = useState("Cardiology");

  const departments = ["Cardiology", "Neurology", "Orthopedics", "Dermatology", "Pediatrics"];

  const doctorsData = {
    Cardiology: [
      {
        id: 1,
        name: "Dr. Arjun Rao",
        status: "Available",
        image: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      {
        id: 2,
        name: "Dr. Keerthi Shetty",
        status: "Busy",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
      }
    ],
    Neurology: [
      {
        id: 3,
        name: "Dr. Manish Kumar",
        status: "Absent",
        image: "https://randomuser.me/api/portraits/men/91.jpg"
      },
      {
        id: 4,
        name: "Dr. Anusha Pai",
        status: "Available",
        image: "https://randomuser.me/api/portraits/women/65.jpg"
      }
    ],
    Orthopedics: [
      {
        id: 5,
        name: "Dr. Praveen Acharya",
        status: "Busy",
        image: "https://randomuser.me/api/portraits/men/22.jpg"
      },
      {
        id: 6,
        name: "Dr. Megha Hegde",
        status: "Available",
        image: "https://randomuser.me/api/portraits/women/12.jpg"
      }
    ],
    Dermatology: [
      {
        id: 7,
        name: "Dr. Sahana Nayak",
        status: "Available",
        image: "https://randomuser.me/api/portraits/women/33.jpg"
      },
      {
        id: 8,
        name: "Dr. Raghav Bhat",
        status: "Absent",
        image: "https://randomuser.me/api/portraits/men/43.jpg"
      }
    ],
    Pediatrics: [
      {
        id: 9,
        name: "Dr. Divya Rao",
        status: "Busy",
        image: "https://randomuser.me/api/portraits/women/73.jpg"
      },
      {
        id: 10,
        name: "Dr. Varun Shetty",
        status: "Available",
        image: "https://randomuser.me/api/portraits/men/63.jpg"
      }
    ]
  };

  const statusColor = (status) => {
    if (status === "Available") return "green";
    if (status === "Busy") return "orange";
    return "red";
  };

  return (
    <div className="doctors-container">
      <h2 className="doctor-heading">Select Department</h2>

      <div className="department-buttons">
        {departments.map((dept) => (
          <button
            key={dept}
            className={`dept-btn ${selectedDept === dept ? "active" : ""}`}
            onClick={() => setSelectedDept(dept)}
          >
            {dept}
          </button>
        ))}
      </div>

      <h3 className="doctor-heading">{selectedDept} Doctors</h3>

      <div className="doctors-grid">
        {doctorsData[selectedDept].map((doc) => (
          <div key={doc.id} className="doctor-card">
            <img src={doc.image} alt={doc.name} className="doctor-img" />
            <h4>{doc.name}</h4>
            <p className="doctor-status" style={{ color: statusColor(doc.status) }}>
              ● {doc.status}
            </p>

            <button
              className="book-btn"
              disabled={doc.status !== "Available"}
              onClick={() => onSelectDoctor(doc)}
            >
              {doc.status === "Available" ? "Book Appointment" : "Not Available"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;
