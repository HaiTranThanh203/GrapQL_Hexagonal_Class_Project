import { Classroom } from "../../domain/Classroom";

export interface IClassroomRepository {
  findById(id: string): Promise<Classroom | null>;
  save(classroom: Classroom): Promise<void>;
  findAll(): Promise<Classroom[]>;
}