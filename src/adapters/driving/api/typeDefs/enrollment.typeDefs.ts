// src/infrastructure/driving/graphql/typeDefs/enrollment.typeDefs.ts

export const enrollmentTypeDefs = `#graphql
  input EnrollInput {
    classroomId: ID!
    studentId: ID!
  }

  # Dùng từ khóa EXTEND để "ké" vào Mutation gốc
  extend type Mutation {
    enrollStudent(input: EnrollInput!): Boolean
    withdrawStudent(classroomId: ID!, studentId: ID!): Boolean
  }
`;