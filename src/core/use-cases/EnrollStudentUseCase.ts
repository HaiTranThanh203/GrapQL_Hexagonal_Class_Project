import {
  IEnrollStudent,
  EnrollStudentInput,
} from "../ports/driving/IEnrollStudent";
import { IStudentRepository } from "../ports/driven/IStudentRepository";
import { IClassroomRepository } from "../ports/driven/IClassroomRepository";

export class EnrollStudentUseCase implements IEnrollStudent {
  constructor(
    private readonly studentRepo: IStudentRepository,
    private readonly classroomRepo: IClassroomRepository
  ) {}

  async execute(input: EnrollStudentInput): Promise<void> {
    const { studentId, classroomId } = input;

    // 1. Lấy dữ liệu từ DB
    const student = await this.studentRepo.findById(studentId);
    if (!student) throw new Error(`Student with ID ${studentId} not found`);
    const classroom = await this.classroomRepo.findById(classroomId);

    if (!classroom)
      throw new Error(`Classroom with ID ${classroomId} not found`);

    // 2. LOGIC NGHIỆP VỤ (DOMAIN)
    // Hàm này trong Domain sẽ tự check:
    // - Lớp có đang OPEN không? (Có giáo viên chưa?)
    // - Lớp có đầy không?
    // - Học sinh có đủ tiền (balance > 100) không?
    // - Học sinh có đang WAITLISTED không?
    classroom.enrollStudent(student);
    student.enrollClass();

    // 3. Lưu lại (Persistence)
    // Chỉ cần lưu classroom vì danh sách ID học sinh nằm trong classroom
    await this.classroomRepo.save(classroom);
  }
}
