import { Person, PersonProps } from "./Person";

export interface TeacherProps extends PersonProps {
  employeeId: string;      // Mã nhân viên (VD: GV001)
  specialization: string;  // Chuyên môn (Toán, Lý, Hóa...)
  yearsOfExperience: number; // Thâm niên
}

export class Teacher extends Person {
  public readonly employeeId: string;
  public readonly specialization: string;
  public readonly yearsOfExperience: number;

  constructor(id: string, props: TeacherProps) {
    super(id, props);
    this.employeeId = props.employeeId;
    this.specialization = props.specialization;
    this.yearsOfExperience = props.yearsOfExperience;
  }

  // Logic nghiệp vụ: Kiểm tra xem có phải giáo viên "lão làng" không (VD: > 5 năm)
  public isSenior(): boolean {
    return this.yearsOfExperience >= 5;
  }
}