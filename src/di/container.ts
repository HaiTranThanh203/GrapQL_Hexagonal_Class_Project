import { MongoClassroomRepository } from "../adapters/driven/MongoClassroomRepository";
import { MongoStudentRepository } from "../adapters/driven/MongoStudentRepository";
import { MongoTeacherRepository } from "../adapters/driven/MongoTeacherRepository";
import { MyContext } from "../adapters/driving/api/context";
import { AssignTeacherUseCase } from "../core/use-cases/AssignTeacherUseCase";
import { ChangeStudentStatusUseCase } from "../core/use-cases/ChangeStudentStatusUseCase";   
import { CreateClassroomUseCase } from "../core/use-cases/CreateClassroomUseCase";
import { EnrollStudentUseCase } from "../core/use-cases/EnrollStudentUseCase";
import { GetClassroomUseCase } from "../core/use-cases/GetClassroomUseCase";
import { WithdrawStudentUseCase } from "../core/use-cases/WithdrawStudentUseCase";


// Hàm này sẽ được gọi 1 lần duy nhất khi Server start
export const initializeContainer = (): MyContext => {
  
  // --- TẦNG 1: DRIVEN ADAPTERS (REPOSITORIES) ---
  // Khởi tạo các kết nối DB trước
  const classroomRepo = new MongoClassroomRepository();
  const studentRepo = new MongoStudentRepository();
  const teacherRepo = new MongoTeacherRepository();

  // --- TẦNG 2: APPLICATION (USE CASES) ---
  // Tiêm (Inject) các Repo vào Use Case
  const createClassroom = new CreateClassroomUseCase(classroomRepo, teacherRepo);
  const getClassroom = new GetClassroomUseCase(classroomRepo);
  const enrollStudent = new EnrollStudentUseCase(studentRepo, classroomRepo);
  const assignTeacher = new AssignTeacherUseCase(classroomRepo, teacherRepo);
  const withdrawStudent = new WithdrawStudentUseCase(classroomRepo, studentRepo);
  const changeStudentStatus = new ChangeStudentStatusUseCase(studentRepo);

  // --- TẦNG 3: ĐÓNG GÓI (RETURN CONTAINER) ---
  // Trả về đúng cấu trúc mà MyContext yêu cầu
  return {
    useCases: {
      createClassroom,
      getClassroom,
      enrollStudent,
      assignTeacher,
      withdrawStudent,
      changeStudentStatus
    },
    loaders: {
      teacherRepo,
      studentRepo
    }
  };
};