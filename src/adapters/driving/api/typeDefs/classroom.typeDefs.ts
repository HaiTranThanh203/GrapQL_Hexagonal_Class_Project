// src/infrastructure/driving/graphql/typeDefs/classroom.typeDefs.ts

export const classroomTypeDefs = `#graphql
  input CreateClassroomInput {
    name: String!
    capacity: Int!
  }

  extend type Query {
    getAllClassrooms: [Classroom]
    getClassroomById(id: ID!): Classroom
  }

  extend type Mutation {
    createClassroom(input: CreateClassroomInput!): String
    assignTeacher(classroomId: ID!, teacherId: ID!): Boolean
  }
`;