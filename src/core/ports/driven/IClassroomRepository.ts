import { Student } from "src/core/domain/Student";
import { Classroom } from "../../domain/Classroom";


export interface PaginatedClassrooms {
  data: Classroom[];
  total: number;
}
export interface IClassroomRepository {
  findById(id: string): Promise<Classroom | null>;
  save(classroom: Classroom): Promise<void>;
  findAll(skip: number, limit: number): Promise<PaginatedClassrooms>;
  withdrawStudent(classroom: Classroom, student: Student): Promise<void>;
}