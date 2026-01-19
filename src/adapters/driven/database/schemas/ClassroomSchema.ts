import mongoose, { Schema } from "mongoose";

const ClassroomSchema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  capacity: { type: Number, required: true },
  teacherId: { type: String, required: false }, // Có thể null (DRAFT)
  studentIds: [{ type: String }], // Mảng các ID học sinh
  status: { type: String, required: true, default: "NEW" },
  createdAt: { type: Date, default: Date.now }
});

export const ClassroomModel = mongoose.model("Classroom", ClassroomSchema);