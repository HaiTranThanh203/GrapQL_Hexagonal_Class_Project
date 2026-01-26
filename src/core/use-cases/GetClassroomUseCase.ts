import { PaginatedClassrooms } from './../ports/driven/IClassroomRepository';
import {
  IClassroomRepository,
} from "../ports/driven/IClassroomRepository";
import { Classroom } from "../domain/Classroom";
import { GetClassroomInput, IGetClassroom, PaginatedClassroomResponse } from "../ports/driving/IGetClassroom";

export class GetClassroomUseCase implements IGetClassroom {
  constructor(private readonly classroomRepo: IClassroomRepository) {}

  // Lấy chi tiết 1 lớp theo ID
  async getById(id: string): Promise<Classroom | null> {
    const classroom = await this.classroomRepo.findById(id);
    if (!classroom) return null;
    return classroom;
  }

  // Lấy danh sách tất cả lớp (dùng cho trang danh sách)
  async getAll(input: GetClassroomInput): Promise<PaginatedClassroomResponse> {
    const { page, limit } = input;
    // Tính toán skip (Bỏ qua bao nhiêu thằng đầu)
    // Ví dụ: Trang 1 -> skip 0. Trang 2 -> skip 10.
    const skip = (page - 1) * limit;
    const {data, total} = await this.classroomRepo.findAll(skip,limit);
    return {
      data: data,
      totalCount: total,
      page: page,
      pageSize: limit
    };
  }
}
