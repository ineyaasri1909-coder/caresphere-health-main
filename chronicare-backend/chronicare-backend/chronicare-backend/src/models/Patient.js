import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  age: Number,
  disease: String,
  medication: String,
  doctorAssigned: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
});

export default mongoose.model("Patient", patientSchema);