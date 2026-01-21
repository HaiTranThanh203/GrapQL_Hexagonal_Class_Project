
import { Classroom, ClassroomStatus } from "../../core/domain/Classroom";
import { ClassroomModel } from "./database/schemas/ClassroomSchema";
import { IClassroomRepository } from "../../core/ports/driven/IClassroomRepository";


export class MongoClassroomRepository implements IClassroomRepository {

  private toDomain(doc: any): Classroom {
    return new Classroom(doc._id, {
      name: doc.name,
      capacity: doc.capacity,
      // Nếu teacherId trong DB là null/undefined thì truyền vào là undefined
      teacherId: doc.teacherId, 
      studentIds: doc.studentIds || [],
      status: doc.status as ClassroomStatus
    });
  }

  async findById(id: string): Promise<Classroom | null> {
    const doc = await ClassroomModel.findById(id).lean();
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async findAll(): Promise<Classroom[]> {
    const docs = await ClassroomModel.find().lean();
    return docs.map(doc => this.toDomain(doc));
  }

  async save(classroom: Classroom): Promise<void> {
    await ClassroomModel.findByIdAndUpdate(
      classroom.id,
      {
        _id: classroom.id,
        name: classroom.name,
        capacity: classroom.capacity,
        teacherId: classroom.teacherId, // Có thể null
        studentIds: classroom.studentIds,
        status: classroom.status,
        createdAt: classroom.createdAt
      },
      { upsert: true, new: true }
    );
  }
}