import mongoose, { Schema } from "mongoose";

const StudentSchema = new Schema({
  _id: { type: String, required: true }, // tao generate UUID từ UseCase
  name: { type: String, required: true },
  email: { type: String, required: true },
  studentCode: { type: String, required: true, unique: true },
  gpa: { type: Number, default: 0 },
  balance: { type: Number, default: 0 },
  status: { type: String, required: true }, 
  dateOfBirth: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export const StudentModel = mongoose.model("Student", StudentSchema);