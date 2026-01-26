// src/infrastructure/driving/graphql/resolvers/student-lifecycle.resolvers.ts
import { MyContext } from "../context";

export const studentLifecycleResolvers = {
  Mutation: {
    changeStudentStatus: async (_: any, { input }: any, context: MyContext) => {
      // Tạo input object đúng chuẩn Use Case yêu cầu
      const { studentId, status } = input;

      // Thử fix nhanh dựa trên log (tôi đoán lỗi ở đây)
      // Có thể args chính là { studentId, status } chứ không phải { input: { studentId, status } }

      // SWITCH CASE: Dựa vào status gửi lên để gọi hàm tương ứng
      switch (status) {
        case "ON_HOLD":
          await context.useCases.changeStudentStatus.putOnHold({ studentId });
          break;

        case "DROPOUT":
          await context.useCases.changeStudentStatus.dropOut({ studentId });
          break;

        case "ACTIVE":
          // Lưu ý: Trong Use Case bạn đặt tên là "activate" nhưng input Status là "ACTIVE"
          await context.useCases.changeStudentStatus.activate({ studentId });
          break;
        case "WAITLISTED":
          await context.useCases.changeStudentStatus.changeWaitlisted({ studentId });
          break;  

        default:
          throw new Error(
            `Invalid status: ${status}. Supported status: ON_HOLD, DROPOUT, ACTIVE`,
          );
      }
      const message = `Thành công! Học sinh ${studentId} đã chuyển sang trạng thái ${status}`;

      return {
        success: true,
        message: message,
        studentId: studentId,
      }; // Trả về thành công
    },
  },
};
