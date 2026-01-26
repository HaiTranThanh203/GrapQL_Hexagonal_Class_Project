import { IStudentRepository } from "../ports/driven/IStudentRepository";
import { ChangeStatusInput, IChangeStudentStatus } from "../ports/driving/IChangeStudentStatus";


export class ChangeStudentStatusUseCase implements IChangeStudentStatus {
  constructor(private readonly studentRepo: IStudentRepository) {}

  // Hàm private để đỡ phải viết lặp lại logic tìm kiếm
  private async getStudent(id: string) {
    const student = await this.studentRepo.findById(id);
    if (!student) throw new Error("Student not found");
    return student;
  }

  async putOnHold(input: ChangeStatusInput): Promise<void> {
    const student = await this.getStudent(input.studentId);
    student.putOnHold(); // Gọi Domain
    await this.studentRepo.save(student);
    
  }

  async dropOut(input: ChangeStatusInput): Promise<void> {
    const student = await this.getStudent(input.studentId);
    student.dropOut(); // Gọi Domain
    await this.studentRepo.save(student);
  
  }

  async activate(input: ChangeStatusInput): Promise<void> {
    const student = await this.getStudent(input.studentId);
    student.reactivate(); // Gọi Domain
    await this.studentRepo.save(student);
   
  }
  async changeWaitlisted (input: ChangeStatusInput): Promise<void> {
    const student = await this.getStudent(input.studentId);
    student.changeWaitlisted(); // Gọi Domain
    await this.studentRepo.save(student);
   
  } 
}