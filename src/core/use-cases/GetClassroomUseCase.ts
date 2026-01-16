
import { IClassroomRepository } from "../ports/driven/IClassroomRepository";
import { Classroom } from "../domain/Classroom";
import { IGetClassroom } from "../ports/driving/IGetClassroom";

export class GetClassroomUseCase implements IGetClassroom {
  constructor(private readonly classroomRepo: IClassroomRepository) {}

  // Lấy chi tiết 1 lớp theo ID
  async getById(id: string): Promise<Classroom | null> {
    const classroom = await this.classroomRepo.findById(id);
    if (!classroom) return null;
    return classroom;
  }

  // Lấy danh sách tất cả lớp (dùng cho trang danh sách)
  async getAll(): Promise<Classroom[]> {
    return await this.classroomRepo.findAll();
  }
}