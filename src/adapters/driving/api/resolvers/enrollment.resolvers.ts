// src/infrastructure/driving/graphql/resolvers/enrollment.resolvers.ts
import { MyContext } from "../context";

export const enrollmentResolvers = {
  Mutation: {
    enrollStudent: async (_: any, { input }: any, context: MyContext) => {
      // Mapping thẳng vào Use Case Enrollment
      await context.useCases.enrollStudent.execute(input);
      return true;
    },
    withdrawStudent: async (_: any, args: any, context: MyContext) => {
      // Mapping thẳng vào Use Case Withdraw
      await context.useCases.withdrawStudent.execute(args);
      return true;
    },
  }
};