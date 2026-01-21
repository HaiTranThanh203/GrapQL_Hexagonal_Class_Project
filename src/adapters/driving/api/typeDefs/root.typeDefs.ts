// src/infrastructure/driving/graphql/typeDefs/root.typeDefs.ts

export const rootTypeDefs = `#graphql
  # 1. Khai báo các Object dùng chung (Entity)
  type Teacher {
  id: ID!
  name: String!
  email: String!
  employeeId: String!
  specialization: String!
  yearsOfExperience: Int!
  createdAt: String!
}

type Student {
    id: ID!
    name: String!
    email: String!
    studentCode: String!
    gpa: Float!
    balance: Float!
    status: String!
    dateOfBirth: String
    createdAt: String!
}

type Classroom {
    id: ID!
    name: String!
    capacity: Int!
    teacher: Teacher 
    students: [Student]
    status: String!
    createdAt: String!
}

  # 2. Khai báo khung sườn rỗng cho Query và Mutation
  # Để các file khác có thể "extend" (bám vào)
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }
`;