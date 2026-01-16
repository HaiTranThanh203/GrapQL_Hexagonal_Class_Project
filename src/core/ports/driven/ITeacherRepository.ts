import { Teacher } from "../../domain/Teacher";

export interface ITeacherRepository {
  findById(id: string): Promise<Teacher | null>;
  save(teacher: Teacher): Promise<void>;

}