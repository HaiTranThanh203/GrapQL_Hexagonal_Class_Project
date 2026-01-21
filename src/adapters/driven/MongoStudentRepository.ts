import { Student, StudentStatus } from "../../core/domain/Student";
import { StudentModel } from "./database/schemas/StudentSchema";
import { IStudentRepository } from "../../core/ports/driven/IStudentRepository";

export class MongoStudentRepository implements IStudentRepository {
  
  // Hàm chuyển đổi: Mongo Document -> Domain Entity
  // Vì em muốn đơn giản, ta map 1-1, tên trường giống nhau
 private toDomain(doc: any): Student {
  return new Student(doc._id, {
    // --- Các field từ Person ---
    name: doc.name,
    email: doc.email,
    phoneNumber: doc.phoneNumber, // <--- THÊM MỚI
    address: doc.address,         // <--- THÊM MỚI
    dateOfBirth: doc.dateOfBirth,

    // --- Các field của Student ---
    studentCode: doc.studentCode,
    gpa: doc.gpa,
    balance: doc.balance,
    status: doc.status as StudentStatus,
  });
}

  async findById(id: string): Promise<Student | null> {
    // .lean() giúp query nhanh hơn, trả về object JS thuần thay vì Mongoose Document
    console.log("🔍 Đang tìm học sinh với ID:", id);
    const doc = await StudentModel.findById(id).lean(); 
    if (!doc) {
    console.log("❌ Không tìm thấy trong DB!"); // <--- Thêm dòng này
    return null;
  }
  console.log("✅ Đã tìm thấy:", doc.name);
    return this.toDomain(doc);
  }

  async save(student: Student): Promise<void> {
  await StudentModel.findByIdAndUpdate(
    student.id,
    {
      _id: student.id,
      name: student.name,
      email: student.email,
      phoneNumber: student.phoneNumber, // <--- Nhớ lưu cái này xuống
      address: student.address,         // <--- Nhớ lưu cái này xuống
      dateOfBirth: student.dateOfBirth,
      studentCode: student.studentCode,
      gpa: student.gpa,
      balance: student.balance,
      status: student.status,
    },
    { upsert: true, new: true }
  );
}
  async delete(id: string): Promise<void> {
    await StudentModel.findByIdAndDelete(id);
  } 
}