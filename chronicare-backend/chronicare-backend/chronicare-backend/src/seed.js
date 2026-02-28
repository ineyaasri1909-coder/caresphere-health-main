import mongoose from "mongoose";
import dotenv from "dotenv";
import Patient from "./models/Patient.js";
import { connectDB } from "./config/database.js";

dotenv.config();

const patients = [
  { name: "John Doe", age: 60, conditions: ["Diabetes"], riskScore: 80, riskTrend: "worsening", vitals: { bp: "140/90", heartRate: 85, spo2: 95 }, appointments: [] },
  { name: "Jane Smith", age: 55, conditions: ["Hypertension"], riskScore: 65, riskTrend: "stable", vitals: { bp: "135/85", heartRate: 78, spo2: 96 }, appointments: [] },
  // add 8 more patients here
];

const seedDB = async () => {
  await connectDB(process.env.MONGO_URI);
  await Patient.deleteMany();
  await Patient.insertMany(patients);
  console.log("✅ Patients seeded!");
  process.exit();
};

seedDB();