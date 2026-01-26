// src/infrastructure/driving/graphql/typeDefs/classroom.typeDefs.ts

export const classroomTypeDefs = `#graphql
  input CreateClassroomInput {
    name: String!
    capacity: Int!
  }
  type ClassroomResponse {
  data : [Classroom]
  totalCount: Int!
  page : Int!
  pageSize : Int!
  }   

  extend type Query {
    getAllClassrooms(page: Int = 1, pageSize: Int = 10): ClassroomResponse
    getClassroomById(id: ID!): Classroom
  }

  extend type Mutation {
    createClassroom(input: CreateClassroomInput!): String
    assignTeacher(classroomId: ID!, teacherId: ID!): Boolean
  }
`;