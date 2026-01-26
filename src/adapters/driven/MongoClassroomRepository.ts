
import { Classroom, ClassroomStatus } from "../../core/domain/Classroom";
import { ClassroomModel } from "./database/schemas/ClassroomSchema";
import { IClassroomRepository, PaginatedClassrooms } from "../../core/ports/driven/IClassroomRepository";
import mongoose from 'mongoose';
import { Student } from "../../core/domain/Student";
import { StudentModel } from "./database/schemas/StudentSchema";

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

  async findAll(skip: number, limit: number): Promise<PaginatedClassrooms> {
    const [docs, total] = await Promise.all([
    ClassroomModel.find().skip(skip).limit(limit).lean(), // Lấy 10 thằng
    ClassroomModel.countDocuments()                       // Đếm xem tổng có bao nhiêu thằng
  ]);

  return {
    data: docs.map(doc => this.toDomain(doc)),
    total: total
  };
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
  async withdrawStudent(classroom: Classroom, student: Student): Promise<void> {
    // 1. Khởi tạo Session từ mongoose global (hoặc từ connection nếu bạn inject)
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // 2. Update Classroom (Xóa ID học sinh khỏi mảng studentIds)
      // Sửa lỗi: Dùng trực tiếp 'ClassroomModel' đã import, không dùng 'this.classroomModel'
      await ClassroomModel.updateOne(
        { _id: classroom.id },
        { $pull: { studentIds: student.id } }, 
        { session } // Quan trọng: Gắn session vào
      );

      // 3. Update Student (Đổi status và xóa classId)
      // Sửa lỗi: Dùng 'StudentModel' đã import
      // Ở đây ta update trực tiếp vào DB dựa trên ID của student truyền vào
      await StudentModel.updateOne(
        { _id: student.id },
        { 
          $set: { 
            status: 'LEFT',   // Hoặc trạng thái mà domain quy định
            classId: null     // Xóa liên kết lớp học
          } 
        },
        { session }
      );

      // 4. Nếu mọi thứ ngon lành -> Commit
      await session.commitTransaction();
      
      // (Optional) Log ra cho sướng
      console.log(`✅ Transaction Success: Student ${student.id} withdrawn from Class ${classroom.id}`);

    } catch (error) {
      // 5. Nếu lỗi -> Rollback sạch sẽ
      console.error("❌ Transaction Failed, Rolling back...", error);
      await session.abortTransaction();
      throw error; // Ném lỗi ra ngoài để UseCase hoặc Resolver bắt được
    } finally {
      // 6. Luôn luôn phải kết thúc session
      session.endSession();
    }
  }
}