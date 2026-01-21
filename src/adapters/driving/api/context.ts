// Import các Interface Use Case (Cổng vào)
import { ICreateClassroom } from "../../../core/ports/driving/ICreateClassroom";
import { IGetClassroom } from "../../../core/ports/driving/IGetClassroom"; 
import { IEnrollStudent } from "../../../core/ports/driving/IEnrollStudent";
import { IAssignTeacher } from "../../../core/ports/driving/IAssignTeacher";
import { IWithdrawStudent } from "../../../core/ports/driving/IWithdrawStudent";
import { IChangeStudentStatus } from "../../../core/ports/driving/IChangeStudentStatus"; 

// Import các Interface Repository (Cổng ra - dùng cho Field Resolver)
import { ITeacherRepository } from "../../../core/ports/driven/ITeacherRepository";
import { IStudentRepository } from "../../../core/ports/driven/IStudentRepository";

export interface MyContext {
  // 1. Nhóm Use Cases: Dùng cho các Query/Mutation chính
  // NHÓM 1: USE CASES (Các hành động nghiệp vụ)
  // Gom hết vào object useCases để gõ context.useCases. là nó gợi ý ra hết
  useCases: {
    // > Module Classroom
    createClassroom: ICreateClassroom;
    getClassroom: IGetClassroom;
    assignTeacher: IAssignTeacher;

    // > Module Enrollment
    enrollStudent: IEnrollStudent;
    withdrawStudent: IWithdrawStudent;
    
    // > Module Student Lifecycle
    changeStudentStatus: IChangeStudentStatus;
  };

  // NHÓM 2: LOADERS / REPOSITORIES (Dùng để lấy dữ liệu phụ trợ)
  // Thường dùng trong Field Resolver (vd: từ classroom lấy ra teacher)
  loaders: {
    teacherRepo: ITeacherRepository;
    studentRepo: IStudentRepository;
  };
  
  // NHÓM 3: AUTH (Thông tin người đang đăng nhập - Sau này sẽ cần)
  currentUser?: {
    id: string;
    role: 'ADMIN' | 'USER';
  };
}