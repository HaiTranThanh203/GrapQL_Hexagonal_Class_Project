import { IStudentRepository } from 'src/core/ports/driven/IStudentRepository';
import { IWithdrawStudent, WithdrawStudentInput } from "../ports/driving/IWithdrawStudent";
import { IClassroomRepository } from "../ports/driven/IClassroomRepository";


export class WithdrawStudentUseCase implements IWithdrawStudent {
  constructor(
    private readonly classroomRepo: IClassroomRepository,
    private readonly studentRepo: IStudentRepository
  ) {}

  async execute(input: WithdrawStudentInput): Promise<void> {
    const { studentId, classroomId } = input;

    // 1. Lấy lớp học
    const classroom = await this.classroomRepo.findById(classroomId);
    if (!classroom) throw new Error("Classroom not found");

    // 2. Logic nghiệp vụ (Domain)
    // Hàm này sẽ tìm ID trong mảng và xóa đi
    classroom.withdrawStudent(studentId);
    const student = await this.studentRepo.findById(studentId);
    if (!student) throw new Error("Student not found");
    student.leaveClass();
    // 3. Lưu lại
    await this.classroomRepo.save(classroom);
    await this.studentRepo.save(student);
  }
}