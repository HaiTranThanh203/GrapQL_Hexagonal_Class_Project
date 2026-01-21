// src/infrastructure/driving/graphql/resolvers/index.ts
import { classroomResolvers } from "./classroom.resolvers";
import { enrollmentResolvers } from "./enrollment.resolvers";
import { studentLifecycleResolvers } from "./student-lifecycle.resolvers";

export const resolvers = {
  Query: {
    ...classroomResolvers.Query,
    // ... các query của file khác nếu có
  },
  Mutation: {
    ...classroomResolvers.Mutation,
    ...enrollmentResolvers.Mutation,
    ...studentLifecycleResolvers.Mutation,
  },
  // Gộp field resolvers
  Classroom: classroomResolvers.Classroom,
};