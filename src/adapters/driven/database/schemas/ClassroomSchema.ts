import mongoose, { Schema } from "mongoose";

const ClassroomSchema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  capacity: { type: Number, required: true },
  teacherId: { type: String, required: false }, 
  studentIds: [{ type: String }],
  
  // --- [FIX 3] Sửa default status thành DRAFT cho khớp logic ---
  status: { type: String, required: true, default: "NEW" },
  
}, { timestamps: true });

export const ClassroomModel = mongoose.model("Classroom", ClassroomSchema);