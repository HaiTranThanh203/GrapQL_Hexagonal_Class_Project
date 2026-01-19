export const typeDefs = `
# GraphQL schema definition (output )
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
    teacherId: Teacher 
    studentIds: [Student]
    status: String!
    createdAt: String!
}
    # 2. Định nghĩa Input Types (Dữ liệu gửi lên)
    input CreateClassroomInput {
        name: String!
        capacity: Int!
        teacherId: String 
    }
    
    input EnrollStudentInput {
        classroomId: ID!
        studentId: ID!
    }
    
    # 3. Định nghĩa Queries (Lấy dữ liệu)
    type Query {
        getClassroomById(id: ID!): Classroom
        getAllClassrooms: [Classroom!]!
        getStudentById(id: ID!): Student
        getAllStudents: [Student!]!
        getTeacherById(id: ID!): Teacher
        getAllTeachers: [Teacher!]!
    }
    
    # 4. Định nghĩa Mutations (Thay đổi dữ liệu)
    type Mutation {
        createClassroom(input: CreateClassroomInput!): Classroom!
        enrollStudent(input: EnrollStudentInput!): Classroom!
        assignTeacher(classroomId: ID!, teacherId: ID!): Boolean
        changeStatus(classroomId: ID!, status: String!): Boolean
        withdrawStudent(classroomId: ID!, studentId: ID!): Boolean
    }
`;   
    
    

