import { Classroom } from "../../domain/Classroom";

export interface IGetClassroom {
  getById(id: string): Promise<Classroom | null>;
  getAll(): Promise<Classroom[]>;
}