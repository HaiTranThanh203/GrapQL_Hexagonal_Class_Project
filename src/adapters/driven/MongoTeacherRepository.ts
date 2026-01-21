import { Teacher } from "../../core/domain/Teacher";
import { ITeacherRepository } from "../../core/ports/driven/ITeacherRepository";
import { TeacherModel } from "./database/schemas/TeacherSchema";


export class MongoTeacherRepository implements ITeacherRepository {

  private toDomain(doc: any): Teacher {
  return new Teacher(doc._id, {
    // --- Các field từ Person ---
    name: doc.name,
    email: doc.email,
    phoneNumber: doc.phoneNumber, // <--- THÊM MỚI
    address: doc.address,         // <--- THÊM MỚI
    dateOfBirth: doc.dateOfBirth, // <--- THÊM MỚI

    // --- Các field của Teacher ---
    employeeId: doc.employeeId,
    specialization: doc.specialization,
    yearsOfExperience: doc.yearsOfExperience
  });
}

  async findById(id: string): Promise<Teacher | null> {
    const doc = await TeacherModel.findById(id).lean();
    if (!doc) return null;
    return this.toDomain(doc);
  }

 async save(teacher: Teacher): Promise<void> {
  await TeacherModel.findByIdAndUpdate(
    teacher.id,
    {
      _id: teacher.id,
      name: teacher.name,
      email: teacher.email,
      phoneNumber: teacher.phoneNumber, // <--- Save
      address: teacher.address,         // <--- Save
      dateOfBirth: teacher.dateOfBirth, // <--- Save
      employeeId: teacher.employeeId,
      specialization: teacher.specialization,
      yearsOfExperience: teacher.yearsOfExperience,
    },
    { upsert: true, new: true }
  );
}
}