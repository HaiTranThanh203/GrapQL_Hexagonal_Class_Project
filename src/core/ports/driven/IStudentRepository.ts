import { Student } from "../../domain/Student";

export interface IStudentRepository {

  findById(id: string): Promise<Student | null>;
  
  save(student: Student): Promise<void>;

  delete(id: string): Promise<void>;
  
}