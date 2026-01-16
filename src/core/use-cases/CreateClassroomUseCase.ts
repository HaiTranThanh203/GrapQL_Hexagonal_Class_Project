import {
  ICreateClassroom,
  CreateClassroomInput,
} from "../ports/driving/ICreateClassroom";
import { IClassroomRepository } from "../ports/driven/IClassroomRepository";
import { ITeacherRepository } from "../ports/driven/ITeacherRepository";
import { Classroom } from "../domain/Classroom";
import { v4 as uuidv4 } from "uuid";

export class CreateClassroomUseCase implements ICreateClassroom {
  constructor(
    private readonly classroomRepo: IClassroomRepository,
    private readonly teacherRepo: ITeacherRepository
  ) {}

  async execute(input: CreateClassroomInput): Promise<string> {
    // 1. Chỉ kiểm tra giáo viên NẾU input có teacherId
    if (input.teacherId) {
      const teacher = await this.teacherRepo.findById(input.teacherId);
      if (!teacher) throw new Error("Teacher not found");
    }

    const newId = uuidv4();

    // 2. Tạo Class (Domain sẽ tự quyết định status là DRAFT hay OPEN)
    const classroom = new Classroom(newId, {
      name: input.name,
      capacity: input.capacity,
      teacherId: input.teacherId || "",
      studentIds: [],
    });

    await this.classroomRepo.save(classroom);

    return newId;
  }
}
