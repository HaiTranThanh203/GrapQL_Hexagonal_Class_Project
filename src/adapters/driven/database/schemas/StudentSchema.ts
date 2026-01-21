import mongoose, { Schema } from "mongoose";

const StudentSchema = new Schema({
  _id: { type: String, required: true },
  
  // --- [FIX 1] Các trường từ Class Cha (Person) ---
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // Thêm unique
  phoneNumber: { type: String, required: false },        // Thêm trường này
  address: { type: String, required: false },            // Thêm trường này
  dateOfBirth: { type: Date },

  // --- Các trường riêng của Student ---
  studentCode: { type: String, required: true, unique: true },
  gpa: { type: Number, default: 0 },
  balance: { type: Number, default: 0 },
  
  // --- [FIX 2] Validate Enum ngay tại DB ---
  status: { 
    type: String, 
    required: true,
    enum: ["WAITLISTED", "ACTIVE", "ON_HOLD", "DROPOUT", "INACTIVE", "FINISHED"] 
  },
  
  // Tự động thêm createdAt và updatedAt
}, { timestamps: true }); 

export const StudentModel = mongoose.model("Student", StudentSchema);