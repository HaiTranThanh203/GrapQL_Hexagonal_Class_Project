import { IClassroomRepository } from "../ports/driven/IClassroomRepository";
import { ITeacherRepository } from "../ports/driven/ITeacherRepository";
import { AssignTeacherInput, IAssignTeacher } from "../ports/driving/IAssignTeacher";


export class AssignTeacherUseCase implements IAssignTeacher {
  constructor(
    private readonly classroomRepo: IClassroomRepository,
    private readonly teacherRepo: ITeacherRepository
  ) {}

  async execute(input: AssignTeacherInput): Promise<void> {
    const { classroomId, teacherId } = input;

    // 1. Lấy dữ liệu
    const classroom = await this.classroomRepo.findById(classroomId);
    const teacher = await this.teacherRepo.findById(teacherId);

    if (!classroom) throw new Error("Classroom not found");
    if (!teacher) throw new Error("Teacher not found");

    // 2. Logic nghiệp vụ (Domain)
    classroom.assignTeacher(teacher);

    // 3. Lưu
    await this.classroomRepo.save(classroom);
    
    console.log(`👨‍🏫 Assigned teacher ${teacher.name} to class ${classroom.name}`);
  }
}