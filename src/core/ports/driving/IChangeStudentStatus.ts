export interface ChangeStatusInput {
  studentId: string;
}

// Interface hỗ trợ 3 hành động
export interface IChangeStudentStatus {
  putOnHold(input: ChangeStatusInput): Promise<void>;
  dropOut(input: ChangeStatusInput): Promise<void>;
  activate(input: ChangeStatusInput): Promise<void>;
  changeWaitlisted(input: ChangeStatusInput): Promise<void>;
}