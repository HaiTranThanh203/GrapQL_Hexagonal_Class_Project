// DTO : Định nghĩa cục dữ liệu đầu vào cho gọn
export interface EnrollStudentInput {
  classroomId: string;
  studentId: string;
}

// Interface của Use Case
export interface IEnrollStudent {
  execute(input: EnrollStudentInput): Promise<void>;
}