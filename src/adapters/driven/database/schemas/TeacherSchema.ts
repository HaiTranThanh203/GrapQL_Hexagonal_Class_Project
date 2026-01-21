import mongoose, { Schema } from "mongoose";

const TeacherSchema = new Schema({
  _id: { type: String, required: true },
  
  // --- [FIX 1] Các trường từ Class Cha (Person) ---
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // Thêm unique
  phoneNumber: { type: String, required: false },        // Thêm trường này
  address: { type: String, required: false },            // Thêm trường này
  dateOfBirth: { type: Date },                           // Thêm trường này

  // --- Các trường riêng của Teacher ---
  employeeId: { type: String, required: true, unique: true },
  specialization: { type: String, required: true },
  yearsOfExperience: { type: Number, default: 0 },

}, { timestamps: true });

export const TeacherModel = mongoose.model("Teacher", TeacherSchema);