// DTO cho việc rút lui
export interface WithdrawStudentInput {
  classroomId: string;
  studentId: string;
}

// Interface của Use Case
export interface IWithdrawStudent {
  execute(input: WithdrawStudentInput): Promise<void>;
}