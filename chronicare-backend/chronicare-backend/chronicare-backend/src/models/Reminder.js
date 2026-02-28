import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
  message: String,
  time: Date,
});

export default mongoose.model("Reminder", reminderSchema);