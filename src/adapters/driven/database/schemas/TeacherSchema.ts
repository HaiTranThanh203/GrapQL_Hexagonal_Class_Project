import mongoose, { Schema } from "mongoose";

const TeacherSchema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  employeeId: { type: String, required: true, unique: true },
  specialization: { type: String, required: true },
  yearsOfExperience: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export const TeacherModel = mongoose.model("Teacher", TeacherSchema);