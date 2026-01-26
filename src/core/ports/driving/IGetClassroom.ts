import { PaginatedClassrooms } from './../driven/IClassroomRepository';
import { Classroom } from "../../domain/Classroom";
export interface GetClassroomInput {
  page:number;
  limit:number;
}

// Định nghĩa kiểu trả về cho usecase GetClassroom

export interface PaginatedClassroomResponse {
  data : Classroom[];
  totalCount: number;
  page : number;
  pageSize : number;
}
export interface IGetClassroom {
  getById(id: string): Promise<Classroom | null>;
  getAll(input: GetClassroomInput): Promise<PaginatedClassroomResponse>;
}