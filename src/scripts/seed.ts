import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';

// LƯU Ý: Sửa lại đường dẫn import này cho đúng với máy của bạn
import { StudentModel } from '../adapters/driven/database/schemas/StudentSchema';
import { TeacherModel } from '../adapters/driven/database/schemas/TeacherSchema';
import { ClassroomModel } from '../adapters/driven/database/schemas/ClassroomSchema';   

dotenv.config();

const NUM_STUDENTS = 100;
const NUM_TEACHERS = 10;
const NUM_CLASSES = 5;

// Các trạng thái khớp với Enum trong Domain
const STUDENT_STATUSES = ["WAITLISTED", "ACTIVE", "ON_HOLD", "DROPOUT", "INACTIVE", "FINISHED"];

const seed = async () => {
  console.log('🌱 Starting seed...');

  // 1. Kết nối DB
  const dbUri = process.env.MONGO_URI || 'mongodb://localhost:27017/';
  try {
      await mongoose.connect(dbUri);
      console.log('✅ Connected to MongoDB');
  } catch (error) {
      console.error('❌ Connect Failed', error);
      process.exit(1);
  }

  // 2. Xóa sạch dữ liệu cũ (Clean DB)
  await Promise.all([
    StudentModel.deleteMany({}),
    TeacherModel.deleteMany({}),
    ClassroomModel.deleteMany({})
  ]);
  console.log('🧹 Old data cleared!');

  // 3. Tạo TEACHERS
  const teachers = [];
  for (let i = 0; i < NUM_TEACHERS; i++) {
    teachers.push({
      _id: faker.string.uuid(),
      // --- Person Props ---
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phoneNumber: faker.phone.number(), // Mới thêm
      address: faker.location.streetAddress(), // Mới thêm
      dateOfBirth: faker.date.birthdate({ min: 25, max: 60, mode: 'age' }),

      // --- Teacher Props ---
      employeeId: `GV${1000 + i}`, // GV1000, GV1001...
      specialization: faker.helpers.arrayElement(['Robotics', 'Xart', 'Lập trình', 'Ux Ui', 'AI Agent']),
      yearsOfExperience: faker.number.int({ min: 1, max: 20 }),
    });
  }
  const savedTeachers = await TeacherModel.insertMany(teachers);
  console.log(`👨‍🏫 Created ${NUM_TEACHERS} teachers`);

  // 4. Tạo STUDENTS
  const students = [];
  const studentIds: string[] = []; 
  
  for (let i = 0; i < NUM_STUDENTS; i++) {
    const id = faker.string.uuid();
    studentIds.push(id);
    
    students.push({
      _id: id,
      // --- Person Props ---
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phoneNumber: faker.phone.number(),
      address: faker.location.city(),
      dateOfBirth: faker.date.birthdate({ min: 18, max: 23, mode: 'age' }),

      // --- Student Props ---
      studentCode: `SV${20000 + i}`, // SV20000...
      gpa: faker.number.float({ min: 0, max: 4, multipleOf: 0.1 }),
      balance: faker.number.int({ min: 0, max: 5000 }), 
      status: faker.helpers.arrayElement(STUDENT_STATUSES),
    });
  }
  await StudentModel.insertMany(students);
  console.log(`🎓 Created ${NUM_STUDENTS} students`);

  // 5. Tạo CLASSROOMS
  const classrooms = [];
  // Lấy danh sách ID giáo viên vừa tạo để random gán vào lớp
  const teacherIds = savedTeachers.map(t => t._id);

  for (let i = 0; i < NUM_CLASSES; i++) {
    // Random chọn 1 giáo viên
    const randomTeacherId = faker.helpers.arrayElement(teacherIds);
    
    // Random chọn 20 học sinh từ danh sách trên
    const randomStudents = faker.helpers.arrayElements(studentIds, 20);

    classrooms.push({
      _id: faker.string.uuid(),
      name: `Lớp ${faker.science.chemicalElement().name} ${faker.number.int({min: 1, max: 10})}`, // VD: Lớp Hydrogen 1
      capacity: 40,
      
      // Có giáo viên và học sinh -> Status là OPEN
      teacherId: randomTeacherId, 
      studentIds: randomStudents,   
      status: 'OPEN',
    });
  }
  
  // Tạo thêm 1 lớp chưa có giáo viên (DRAFT) để test
  classrooms.push({
    _id: faker.string.uuid(),
    name: "Lớp Dự Thính (Chưa có GV)",
    capacity: 50,
    teacherId: null,
    studentIds: [],
    status: 'DRAFT'
  });

  await ClassroomModel.insertMany(classrooms);
  console.log(`🏫 Created ${classrooms.length} classrooms`);

  console.log('🎉 Seed completed successfully!');
  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});