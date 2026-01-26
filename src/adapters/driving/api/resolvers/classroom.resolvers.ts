// src/infrastructure/driving/graphql/resolvers/classroom.resolvers.ts
import { MyContext } from "../context";

export const classroomResolvers = {
  Query: {
    getClassroomById: async (_: any, { id }: any, context: MyContext) => {
      // Mapping 1-1 với Use Case GetClassroom
      return await context.useCases.getClassroom.getById(id);
    },
    getAllClassrooms: async (_: any, args: any, context: MyContext) => {
      const { page, pageSize } = args;
      return await context.useCases.getClassroom.getAll({ page, limit: pageSize });
    },
  },
  Mutation: {
    createClassroom: async (_: any, { input }: any, context: MyContext) => {
      // Mapping 1-1 với Use Case CreateClassroom
      return await context.useCases.createClassroom.execute(input);
    },
     assignTeacher: async (_: any, { classroomId, teacherId }: any, context: MyContext) => {
      await context.useCases.assignTeacher.execute({ classroomId, teacherId });
      return true;
    },
    // changeStatus: async (_: any, { classroomId, status }: any, context: MyContext) => {
    //    // Logic đổi status (bạn cần có usecase này)
    //     // await context.useCases.changeClassroomStatus.execute({ classroomId, status });
    //    return true; 
    // },
  },
  // Field Resolver của Classroom cũng để ở đây vì nó phục vụ việc hiển thị Classroom
  Classroom: {
    teacher: async (parent: any, _: any, context: MyContext) => {
      if (!parent.teacherId) return null;
      return await context.loaders.teacherRepo.findById(parent.teacherId);
    },
    // Giải quyết field "students" (List)
    students: async (parent: any, _: any, context: MyContext) => {
      // parent.studentIds là mảng ["id1", "id2"]
      if (!parent.studentIds || parent.studentIds.length === 0) return [];

      // Map từng ID ra Promise lấy data
      const students = await Promise.all(
        parent.studentIds.map((id: string) => context.loaders.studentRepo.findById(id))
      );
      
      // Lọc bỏ null
      return students.filter(s => s !== null);
       
    }
  }
};