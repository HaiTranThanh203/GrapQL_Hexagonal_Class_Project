export interface CreateClassroomInput {
  name: string;
  capacity: number;
  teacherId?: string;
}

export interface ICreateClassroom {
  execute(input: CreateClassroomInput): Promise<string>;
}
