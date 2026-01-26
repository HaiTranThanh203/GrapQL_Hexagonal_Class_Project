import { Person, PersonProps } from "./Person";

// 1. Định nghĩa danh sách trạng thái
export enum StudentStatus {
  WAITLISTED = "WAITLISTED", // Đang chờ xếp lớp
  ACTIVE = "ACTIVE",         // Đang học
  ON_HOLD = "ON_HOLD",       // Bảo lưu
  DROPOUT = "DROPOUT",       // Bỏ học
  INACTIVE = "INACTIVE",     // Ngưng hoạt động
  FINISHED = "FINISHED",     // Đã tốt nghiệp/Hoàn thành
}

export interface StudentProps extends PersonProps {
  studentCode: string;
  gpa: number;
  balance: number;
  status: StudentStatus; // 2. Thêm vào Props
}

export class Student extends Person {
  public readonly studentCode: string;
  public gpa: number;
  public balance: number;
  public status: StudentStatus; // 3. Thêm vào Class

  constructor(id: string, props: StudentProps) {
    super(id, props);
    this.studentCode = props.studentCode;
    this.gpa = props.gpa;
    this.balance = props.balance;
    this.status = props.status; // 4. Gán giá trị
  }

  public isExcellentStudent(): boolean {
    return this.gpa >= 8.0;
  }
  // 1. Khi rút khỏi lớp -> Quay về WAITLISTED
  public leaveClass(): void {
    if (this.status === StudentStatus.DROPOUT) {
       throw new Error("Cannot change status. Student has already dropped out.");
    }
    this.status = StudentStatus.WAITLISTED;
  }

  // 2. Nghỉ ngang (Dropout)
  public dropOut(): void {
    this.status = StudentStatus.DROPOUT;
    
  }

  // 3. Bảo lưu (On Hold)
  public putOnHold(): void {
     if (this.status !== StudentStatus.ACTIVE) {
       throw new Error("Only ACTIVE students can be put on hold.");
     }
     this.status = StudentStatus.ON_HOLD;
  }
  
  // 4. Kích hoạt lại (Re-activate)
  public reactivate(): void {
      this.status = StudentStatus.WAITLISTED; 
  }

  public enrollClass(): void {
    if (this.status !== StudentStatus.WAITLISTED) {
      throw new Error("Only WAITLISTED students can enroll in a class.");
    }
    this.status = StudentStatus.ACTIVE;
  }
  public changeWaitlisted(): void {
    this.status = StudentStatus.WAITLISTED;
  } 
}