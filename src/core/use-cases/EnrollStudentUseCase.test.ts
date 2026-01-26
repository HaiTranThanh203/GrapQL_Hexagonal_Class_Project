import { EnrollStudentUseCase } from "./EnrollStudentUseCase";
import { IStudentRepository } from "../ports/driven/IStudentRepository";
import { IClassroomRepository } from "../ports/driven/IClassroomRepository";
import { Student, StudentStatus } from "../domain/Student";
import { Classroom, ClassroomStatus } from "../domain/Classroom";

describe("EnrollStudentUseCase", () => {
  let enrollStudentUseCase: EnrollStudentUseCase;
  let mockStudentRepo: jest.Mocked<IStudentRepository>;
  let mockClassroomRepo: jest.Mocked<IClassroomRepository>;

  beforeEach(() => {
    // Arrange: Create mock repositories
    mockStudentRepo = {
      findById: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
    };

    mockClassroomRepo = {
      findById: jest.fn(),
      save: jest.fn(),
      findAll: jest.fn(),
      withdrawStudent: jest.fn(),
    };

    // Arrange: Initialize use case with mocked dependencies
    enrollStudentUseCase = new EnrollStudentUseCase(
      mockStudentRepo,
      mockClassroomRepo
    );

    // Reset mocks before each test
    jest.clearAllMocks();
  });

  describe("Happy Path", () => {
    it("should successfully enroll a student in a classroom", async () => {
      // Arrange
      const studentId = "student-123";
      const classroomId = "classroom-456";

      const mockStudent = new Student(studentId, {
        name: "John Doe",
        email: "john.doe@example.com",
        studentCode: "STU001",
        balance: 150,
        gpa: 7.5,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Math 101",
        capacity: 30,
        teacherId: "teacher-789",
      });

      // Mock the enrollStudent method
      mockClassroom.enrollStudent = jest.fn();

      const input = {
        studentId,
        classroomId,
      };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);
      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      await enrollStudentUseCase.execute(input);

      // Assert
      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockStudentRepo.findById).toHaveBeenCalledTimes(1);
      expect(mockClassroomRepo.findById).toHaveBeenCalledWith(classroomId);
      expect(mockClassroomRepo.findById).toHaveBeenCalledTimes(1);
      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      expect(mockClassroom.enrollStudent).toHaveBeenCalledTimes(1);
      expect(mockClassroomRepo.save).toHaveBeenCalledWith(mockClassroom);
      expect(mockClassroomRepo.save).toHaveBeenCalledTimes(1);
    });

    it("should pass correct student entity to classroom.enrollStudent", async () => {
      // Arrange
      const studentId = "student-999";
      const classroomId = "classroom-888";

      const mockStudent = new Student(studentId, {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        studentCode: "STU002",
        balance: 200,
        gpa: 8.5,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Physics 201",
        capacity: 25,
        teacherId: "teacher-111",
      });

      mockClassroom.enrollStudent = jest.fn();

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);
      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      await enrollStudentUseCase.execute(input);

      // Assert
      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      const calledWith = (mockClassroom.enrollStudent as jest.Mock).mock
        .calls[0][0];
      expect(calledWith).toBe(mockStudent);
      expect(calledWith.id).toBe(studentId);
      expect(calledWith.name).toBe("Jane Smith");
    });
  });

  describe("Error Cases - Student Not Found", () => {
    it("should throw error when student does not exist", async () => {
      // Arrange
      const studentId = "non-existent-student";
      const classroomId = "classroom-123";

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(null);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        `Student with ID ${studentId} not found`
      );

      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockStudentRepo.findById).toHaveBeenCalledTimes(1);
      expect(mockClassroomRepo.findById).not.toHaveBeenCalled();
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should not proceed to classroom lookup when student not found", async () => {
      // Arrange
      const studentId = "missing-student";
      const classroomId = "classroom-456";

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(null);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow();

      expect(mockClassroomRepo.findById).not.toHaveBeenCalled();
    });
  });

  describe("Error Cases - Classroom Not Found", () => {
    it("should throw error when classroom does not exist", async () => {
      // Arrange
      const studentId = "student-789";
      const classroomId = "non-existent-classroom";

      const mockStudent = new Student(studentId, {
        name: "Bob Johnson",
        email: "bob.johnson@example.com",
        studentCode: "STU003",
        balance: 120,
        gpa: 6.8,
        status: StudentStatus.WAITLISTED,
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(null);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        `Classroom with ID ${classroomId} not found`
      );

      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockClassroomRepo.findById).toHaveBeenCalledWith(classroomId);
      expect(mockClassroomRepo.findById).toHaveBeenCalledTimes(1);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should check student first before classroom", async () => {
      // Arrange
      const studentId = "student-111";
      const classroomId = "classroom-222";

      const mockStudent = new Student(studentId, {
        name: "Alice Brown",
        email: "alice.brown@example.com",
        studentCode: "STU004",
        balance: 300,
        gpa: 9.0,
        status: StudentStatus.WAITLISTED,
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(null);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        `Classroom with ID ${classroomId} not found`
      );

      // Verify student was found first
      const findStudentOrder =
        mockStudentRepo.findById.mock.invocationCallOrder[0];
      const findClassroomOrder =
        mockClassroomRepo.findById.mock.invocationCallOrder[0];
      expect(findStudentOrder).toBeLessThan(findClassroomOrder);
    });
  });

  describe("Error Cases - Domain Logic Failures", () => {
    it("should propagate error when classroom is full", async () => {
      // Arrange
      const studentId = "student-555";
      const classroomId = "classroom-666";

      const mockStudent = new Student(studentId, {
        name: "Charlie Davis",
        email: "charlie.davis@example.com",
        studentCode: "STU005",
        balance: 180,
        gpa: 7.2,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "History 101",
        capacity: 1,
        teacherId: "teacher-333",
      });

      mockClassroom.enrollStudent = jest.fn().mockImplementation(() => {
        throw new Error("Classroom is full!");
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        "Classroom is full!"
      );

      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should propagate error when student already in class", async () => {
      // Arrange
      const studentId = "student-777";
      const classroomId = "classroom-888";

      const mockStudent = new Student(studentId, {
        name: "Diana Evans",
        email: "diana.evans@example.com",
        studentCode: "STU006",
        balance: 250,
        gpa: 8.0,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Chemistry 301",
        capacity: 20,
        teacherId: "teacher-444",
      });

      mockClassroom.enrollStudent = jest.fn().mockImplementation(() => {
        throw new Error("Student already in class");
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        "Student already in class"
      );

      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should propagate error when student has insufficient balance", async () => {
      // Arrange
      const studentId = "student-999";
      const classroomId = "classroom-000";

      const mockStudent = new Student(studentId, {
        name: "Edward Foster",
        email: "edward.foster@example.com",
        studentCode: "STU007",
        balance: 50,
        gpa: 7.0,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Biology 201",
        capacity: 30,
        teacherId: "teacher-555",
      });

      mockClassroom.enrollStudent = jest.fn().mockImplementation(() => {
        throw new Error("Insufficient balance.");
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        "Insufficient balance."
      );

      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should propagate error when student is not in WAITLISTED status", async () => {
      // Arrange
      const studentId = "student-321";
      const classroomId = "classroom-654";

      const mockStudent = new Student(studentId, {
        name: "Fiona Green",
        email: "fiona.green@example.com",
        studentCode: "STU008",
        balance: 200,
        gpa: 8.5,
        status: StudentStatus.ACTIVE,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "English 101",
        capacity: 25,
        teacherId: "teacher-666",
      });

      mockClassroom.enrollStudent = jest.fn().mockImplementation(() => {
        throw new Error("Student is not in WAITLISTED status.");
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        "Student is not in WAITLISTED status."
      );

      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });
  });

  describe("Error Cases - Repository Failures", () => {
    it("should throw error when studentRepo.findById fails", async () => {
      // Arrange
      const studentId = "student-error";
      const classroomId = "classroom-123";

      const input = { studentId, classroomId };

      const dbError = new Error("Database connection timeout");
      mockStudentRepo.findById.mockRejectedValue(dbError);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        "Database connection timeout"
      );

      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockClassroomRepo.findById).not.toHaveBeenCalled();
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should throw error when classroomRepo.findById fails", async () => {
      // Arrange
      const studentId = "student-456";
      const classroomId = "classroom-error";

      const mockStudent = new Student(studentId, {
        name: "George Harris",
        email: "george.harris@example.com",
        studentCode: "STU009",
        balance: 175,
        gpa: 7.8,
        status: StudentStatus.WAITLISTED,
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);

      const dbError = new Error("Failed to query classroom table");
      mockClassroomRepo.findById.mockRejectedValue(dbError);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        "Failed to query classroom table"
      );

      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockClassroomRepo.findById).toHaveBeenCalledWith(classroomId);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should throw error when classroomRepo.save fails", async () => {
      // Arrange
      const studentId = "student-789";
      const classroomId = "classroom-save-error";

      const mockStudent = new Student(studentId, {
        name: "Hannah Irving",
        email: "hannah.irving@example.com",
        studentCode: "STU010",
        balance: 220,
        gpa: 8.2,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Art 101",
        capacity: 15,
        teacherId: "teacher-777",
      });

      mockClassroom.enrollStudent = jest.fn();

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);

      const saveError = new Error("Failed to persist classroom state");
      mockClassroomRepo.save.mockRejectedValue(saveError);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        "Failed to persist classroom state"
      );

      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockClassroomRepo.findById).toHaveBeenCalledWith(classroomId);
      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      expect(mockClassroomRepo.save).toHaveBeenCalledWith(mockClassroom);
    });
  });

  describe("Edge Cases", () => {
    it("should check student existence before classroom when both are missing", async () => {
      // Arrange
      const studentId = "missing-student";
      const classroomId = "missing-classroom";

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(null);
      mockClassroomRepo.findById.mockResolvedValue(null);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow(
        `Student with ID ${studentId} not found`
      );

      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockClassroomRepo.findById).not.toHaveBeenCalled();
    });

    it("should handle enrollment with special characters in IDs", async () => {
      // Arrange
      const studentId = "student-@#$-123";
      const classroomId = "classroom-!%^-456";

      const mockStudent = new Student(studentId, {
        name: "Ivan Jones",
        email: "ivan.jones@example.com",
        studentCode: "STU011",
        balance: 140,
        gpa: 7.5,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Music 101",
        capacity: 20,
        teacherId: "teacher-888",
      });

      mockClassroom.enrollStudent = jest.fn();

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);
      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      await enrollStudentUseCase.execute(input);

      // Assert
      expect(mockStudentRepo.findById).toHaveBeenCalledWith(studentId);
      expect(mockClassroomRepo.findById).toHaveBeenCalledWith(classroomId);
      expect(mockClassroom.enrollStudent).toHaveBeenCalledWith(mockStudent);
      expect(mockClassroomRepo.save).toHaveBeenCalledWith(mockClassroom);
    });

    it("should not call save when enrollStudent throws error", async () => {
      // Arrange
      const studentId = "student-111";
      const classroomId = "classroom-222";

      const mockStudent = new Student(studentId, {
        name: "Jack Kelly",
        email: "jack.kelly@example.com",
        studentCode: "STU012",
        balance: 160,
        gpa: 7.9,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Drama 201",
        capacity: 10,
        teacherId: "teacher-999",
      });

      mockClassroom.enrollStudent = jest.fn().mockImplementation(() => {
        throw new Error("Domain validation failed");
      });

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);

      // Act & Assert
      await expect(enrollStudentUseCase.execute(input)).rejects.toThrow();

      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });
  });

  describe("Data Integrity", () => {
    it("should preserve classroom state when saving", async () => {
      // Arrange
      const studentId = "student-preserve";
      const classroomId = "classroom-preserve";

      const mockStudent = new Student(studentId, {
        name: "Karen Lee",
        email: "karen.lee@example.com",
        studentCode: "STU013",
        balance: 190,
        gpa: 8.3,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Geography 101",
        capacity: 35,
        teacherId: "teacher-000",
      });

      mockClassroom.enrollStudent = jest.fn();

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);
      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      await enrollStudentUseCase.execute(input);

      // Assert
      const savedClassroom = mockClassroomRepo.save.mock.calls[0][0];
      expect(savedClassroom).toBe(mockClassroom);
      expect(savedClassroom.id).toBe(classroomId);
      expect(savedClassroom.name).toBe("Geography 101");
      expect(savedClassroom.capacity).toBe(35);
    });

    it("should call methods in correct order: find student -> find classroom -> enroll -> save", async () => {
      // Arrange
      const studentId = "student-order";
      const classroomId = "classroom-order";

      const mockStudent = new Student(studentId, {
        name: "Liam Martinez",
        email: "liam.martinez@example.com",
        studentCode: "STU014",
        balance: 210,
        gpa: 8.7,
        status: StudentStatus.WAITLISTED,
      });

      const mockClassroom = new Classroom(classroomId, {
        name: "Literature 201",
        capacity: 28,
        teacherId: "teacher-111",
      });

      mockClassroom.enrollStudent = jest.fn();

      const input = { studentId, classroomId };

      mockStudentRepo.findById.mockResolvedValue(mockStudent);
      mockClassroomRepo.findById.mockResolvedValue(mockClassroom);
      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      await enrollStudentUseCase.execute(input);

      // Assert - Verify call order
      const findStudentOrder =
        mockStudentRepo.findById.mock.invocationCallOrder[0];
      const findClassroomOrder =
        mockClassroomRepo.findById.mock.invocationCallOrder[0];
      const enrollOrder = (mockClassroom.enrollStudent as jest.Mock).mock
        .invocationCallOrder[0];
      const saveOrder = mockClassroomRepo.save.mock.invocationCallOrder[0];

      expect(findStudentOrder).toBeLessThan(findClassroomOrder);
      expect(findClassroomOrder).toBeLessThan(enrollOrder);
      expect(enrollOrder).toBeLessThan(saveOrder);
    });
  });
});
