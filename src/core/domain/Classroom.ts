import { Entity } from "./Entity";
import { Student, StudentStatus } from "./Student";
import { Teacher } from "./Teacher";

export enum ClassroomStatus {

  NEW = "NEW",
  ACTIVE = "ACTIVE",
  RUNNING = "RUNNING",
  COMPLETED = "COMPLETED"
}

export interface ClassroomProps {
  name: string;
  capacity: number;
  teacherId: string;
  studentIds?: string[];
  status?: ClassroomStatus; // Trạng thái lớp học
}

export class Classroom extends Entity<ClassroomProps> {
  public readonly name: string;
  public readonly capacity: number;
  public teacherId: string;
  public studentIds: string[];
  public status: ClassroomStatus;

  constructor(id: string, props: ClassroomProps) {
    super(id, new Date());
    this.name = props.name;
    this.capacity = props.capacity;
    this.teacherId = props.teacherId;
    this.studentIds = props.studentIds || [];
    this.status = props.status || (this.teacherId ? ClassroomStatus.ACTIVE : ClassroomStatus.NEW);
    
  }

  // --- LOGIC NHẬP HỌC ---
  public enrollStudent(student: Student): void {
    // 1. Check đầy lớp
    if (this.studentIds.length >= this.capacity) {
      throw new Error("Classroom is full!");
    }

    // 2. Check đã có trong lớp chưa
    if (this.studentIds.includes(student.id)) {
      throw new Error("Student already in class");
    }

    // 3. Check điều kiện (Vẫn giữ logic Balance và Status vì nó hay)
    if (student.balance <= 100) {
        throw new Error("Insufficient balance.");
    }
    if (student.status !== StudentStatus.WAITLISTED) {
        throw new Error("Student is not in WAITLISTED status.");
    }

    // OK thì thêm ID vào mảng
    this.studentIds.push(student.id);
  }

  // --- LOGIC RÚT HOC SINH RA KHOI LỚP ---
  public withdrawStudent(studentId: string): void {
    // Kiểm tra xem có trong lớp không
    if (!this.studentIds.includes(studentId)) {
      throw new Error("Student is not in this classroom.");
    }

    // Xóa ID khỏi mảng (Lọc lấy những người KHÁC studentId này)
    this.studentIds = this.studentIds.filter(id => id !== studentId);
  }

  public assignTeacher(teacher: Teacher): void {
    // Business Rule: Có thể check xem giáo viên có đủ bằng cấp không (nếu muốn)
    // Business Rule: Một lớp chỉ có 1 giáo viên (ghi đè giáo viên cũ)
    this.teacherId = teacher.id; 
  }


}