import { rootTypeDefs } from "./root.typeDefs";
import { enrollmentTypeDefs } from "./enrollment.typeDefs";
import { classroomTypeDefs } from "./classroom.typeDefs";
import { studentLifecycleTypeDefs } from "./student-lifecycle.typeDefs";

// Xuất ra một mảng các string
export const typeDefs = [
  rootTypeDefs,
  enrollmentTypeDefs,
  classroomTypeDefs,
  studentLifecycleTypeDefs
];