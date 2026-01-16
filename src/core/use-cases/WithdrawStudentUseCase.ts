import { IWithdrawStudent, WithdrawStudentInput } from "../ports/driving/IWithdrawStudent";
import { IClassroomRepository } from "../ports/driven/IClassroomRepository";

export class WithdrawStudentUseCase implements IWithdrawStudent {
  constructor(
    private readonly classroomRepo: IClassroomRepository
  ) {}

  async execute(input: WithdrawStudentInput): Promise<void> {
    const { studentId, classroomId } = input;

    // 1. Lấy lớp học
    const classroom = await this.classroomRepo.findById(classroomId);
    if (!classroom) throw new Error("Classroom not found");

    // 2. Logic nghiệp vụ (Domain)
    // Hàm này sẽ tìm ID trong mảng và xóa đi
    classroom.withdrawStudent(studentId);

    // 3. Lưu lại
    await this.classroomRepo.save(classroom);
    
  }
}