export const studentLifecycleTypeDefs = `#graphql
input ChangeStudentStatusInput {
    studentId: ID!
    status: String!
}
type ChangeStatusResponse {
  success: Boolean!
  message: String!
  # Bạn có thể thêm id để biết vừa sửa ai
  studentId: ID
}    
 extend type Mutation {
        changeStudentStatus(input: ChangeStudentStatusInput!): ChangeStatusResponse
    }
`;