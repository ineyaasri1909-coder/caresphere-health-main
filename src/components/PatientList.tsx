import React, { useEffect, useState } from "react";

// Type for patient (adjust based on your backend schema)
type Patient = {
  _id: string;
  age: number;
  disease: string;
  medication: string;
  doctorAssigned?: string;
};

const PatientList: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from backend
    fetch("http://localhost:8080/api/patients")
      .then((res) => res.json())
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching patients:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading patients...</p>;

  return (
    <div>
      <h2>Patient List</h2>
      {patients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <ul>
          {patients.map((p) => (
            <li key={p._id}>
              Age: {p.age}, Disease: {p.disease}, Medication: {p.medication}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PatientList;