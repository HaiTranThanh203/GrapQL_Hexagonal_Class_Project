export interface AssignTeacherInput {
  classroomId: string;
  teacherId: string;
}

export interface IAssignTeacher {
  execute(input: AssignTeacherInput): Promise<void>;
}