import { Student, StudentStatus } from "src/core/domain/Student";
import { StudentModel } from "./database/schemas/StudentSchema";
import { IStudentRepository } from "src/core/ports/driven/IStudentRepository";

export class MongoStudentRepository implements IStudentRepository {
  
  // Hàm chuyển đổi: Mongo Document -> Domain Entity
  // Vì em muốn đơn giản, ta map 1-1, tên trường giống nhau
  private toDomain(doc: any): Student {
    return new Student(doc._id, {
      name: doc.name,
      email: doc.email,
      studentCode: doc.studentCode,
      gpa: doc.gpa,
      balance: doc.balance,
      status: doc.status as StudentStatus, // Ép kiểu string về Enum
      dateOfBirth: doc.dateOfBirth
    });
  }

  async findById(id: string): Promise<Student | null> {
    // .lean() giúp query nhanh hơn, trả về object JS thuần thay vì Mongoose Document
    const doc = await StudentModel.findById(id).lean(); 
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async save(student: Student): Promise<void> {
    // Upsert: Tìm theo ID, có thì update, chưa có thì insert
    await StudentModel.findByIdAndUpdate(
      student.id,
      {
        _id: student.id, // Đảm bảo ID được lưu
        name: student.name,
        email: student.email,
        studentCode: student.studentCode,
        gpa: student.gpa,
        balance: student.balance,
        status: student.status,
        dateOfBirth: student.dateOfBirth,
        createdAt: student.createdAt
      },
      { upsert: true, new: true }
    );
  }
  async delete(id: string): Promise<void> {
    await StudentModel.findByIdAndDelete(id);
  } 
}