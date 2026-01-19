import { Teacher } from "src/core/domain/Teacher";
import { ITeacherRepository } from "src/core/ports/driven/ITeacherRepository";
import { TeacherModel } from "./database/schemas/TeacherSchema";


export class MongoTeacherRepository implements ITeacherRepository {

  private toDomain(doc: any): Teacher {
    return new Teacher(doc._id, {
      name: doc.name,
      email: doc.email,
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
        employeeId: teacher.employeeId,
        specialization: teacher.specialization,
        yearsOfExperience: teacher.yearsOfExperience,
        createdAt: teacher.createdAt
      },
      { upsert: true, new: true }
    );
  }
}