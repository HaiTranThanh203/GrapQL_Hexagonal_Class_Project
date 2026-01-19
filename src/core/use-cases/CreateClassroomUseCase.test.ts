import { CreateClassroomUseCase } from "./CreateClassroomUseCase";
import { IClassroomRepository } from "../ports/driven/IClassroomRepository";
import { ITeacherRepository } from "../ports/driven/ITeacherRepository";
import { Teacher } from "../domain/Teacher";
import { Classroom, ClassroomStatus } from "../domain/Classroom";


// Mock uuid module
jest.mock("uuid", () => ({
  v4: jest.fn(),
}));
import { v4 as uuidv4 } from "uuid";
const mockUuidv4 = uuidv4 as jest.MockedFunction<typeof uuidv4>;

describe("CreateClassroomUseCase", () => {
  let createClassroomUseCase: CreateClassroomUseCase;
  let mockClassroomRepo: jest.Mocked<IClassroomRepository>;
  let mockTeacherRepo: jest.Mocked<ITeacherRepository>;

  beforeEach(() => {
    // Arrange: Create mock repositories
    mockClassroomRepo = {
      findById: jest.fn(),
      save: jest.fn(),
      findAll: jest.fn(),
    };

    mockTeacherRepo = {
      findById: jest.fn(),
      save: jest.fn(),
    };

    // Arrange: Initialize use case with mocked dependencies
    createClassroomUseCase = new CreateClassroomUseCase(
      mockClassroomRepo,
      mockTeacherRepo
    );

    // Reset mocks before each test
    jest.clearAllMocks();
  });

  describe("Happy Path", () => {
    it("should create a classroom successfully without a teacher", async () => {
      // Arrange
      const mockClassroomId = "classroom-123";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const input = {
        name: "Math 101",
        capacity: 30,
      };

      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      const result = await createClassroomUseCase.execute(input);

      // Assert
      expect(result).toBe(mockClassroomId);
      expect(mockTeacherRepo.findById).not.toHaveBeenCalled();
      expect(mockClassroomRepo.save).toHaveBeenCalledTimes(1);
      
      const savedClassroom = mockClassroomRepo.save.mock.calls[0][0];
      expect(savedClassroom).toBeInstanceOf(Classroom);
      expect(savedClassroom.id).toBe(mockClassroomId);
      expect(savedClassroom.name).toBe("Math 101");
      expect(savedClassroom.capacity).toBe(30);
      expect(savedClassroom.teacherId).toBe("");
      expect(savedClassroom.studentIds).toEqual([]);
      expect(savedClassroom.status).toBe(ClassroomStatus.NEW);
    });

    it("should create a classroom successfully with a valid teacher", async () => {
      // Arrange
      const mockClassroomId = "classroom-456";
      const mockTeacherId = "teacher-789";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const mockTeacher = new Teacher(mockTeacherId, {
        name: "John Smith",
        email: "john.smith@school.com",
        employeeId: "EMP001",
        specialization: "Mathematics",
        yearsOfExperience: 10,
      });

      const input = {
        name: "Physics 201",
        capacity: 25,
        teacherId: mockTeacherId,
      };

      mockTeacherRepo.findById.mockResolvedValue(mockTeacher);
      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      const result = await createClassroomUseCase.execute(input);

      // Assert
      expect(result).toBe(mockClassroomId);
      expect(mockTeacherRepo.findById).toHaveBeenCalledWith(mockTeacherId);
      expect(mockTeacherRepo.findById).toHaveBeenCalledTimes(1);
      expect(mockClassroomRepo.save).toHaveBeenCalledTimes(1);

      const savedClassroom = mockClassroomRepo.save.mock.calls[0][0];
      expect(savedClassroom).toBeInstanceOf(Classroom);
      expect(savedClassroom.id).toBe(mockClassroomId);
      expect(savedClassroom.name).toBe("Physics 201");
      expect(savedClassroom.capacity).toBe(25);
      expect(savedClassroom.teacherId).toBe(mockTeacherId);
      expect(savedClassroom.studentIds).toEqual([]);
      expect(savedClassroom.status).toBe(ClassroomStatus.ACTIVE);
    });
  });

  describe("Edge Cases - Teacher Validation", () => {
    it("should throw error when teacherId is provided but teacher not found", async () => {
      // Arrange
      const mockClassroomId = "classroom-999";
      const nonExistentTeacherId = "teacher-404";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const input = {
        name: "Chemistry 301",
        capacity: 20,
        teacherId: nonExistentTeacherId,
      };

      mockTeacherRepo.findById.mockResolvedValue(null);

      // Act & Assert
      await expect(createClassroomUseCase.execute(input)).rejects.toThrow(
        "Teacher not found"
      );

      expect(mockTeacherRepo.findById).toHaveBeenCalledWith(nonExistentTeacherId);
      expect(mockTeacherRepo.findById).toHaveBeenCalledTimes(1);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });

    it("should throw error when teacher repository fails", async () => {
      // Arrange
      const mockClassroomId = "classroom-error";
      const mockTeacherId = "teacher-error";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const input = {
        name: "Biology 101",
        capacity: 15,
        teacherId: mockTeacherId,
      };

      const repositoryError = new Error("Database connection failed");
      mockTeacherRepo.findById.mockRejectedValue(repositoryError);

      // Act & Assert
      await expect(createClassroomUseCase.execute(input)).rejects.toThrow(
        "Database connection failed"
      );

      expect(mockTeacherRepo.findById).toHaveBeenCalledWith(mockTeacherId);
      expect(mockClassroomRepo.save).not.toHaveBeenCalled();
    });
  });

  describe("Edge Cases - Classroom Repository", () => {
    it("should throw error when classroom repository save fails", async () => {
      // Arrange
      const mockClassroomId = "classroom-save-error";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const input = {
        name: "History 101",
        capacity: 35,
      };

      const saveError = new Error("Failed to save classroom to database");
      mockClassroomRepo.save.mockRejectedValue(saveError);

      // Act & Assert
      await expect(createClassroomUseCase.execute(input)).rejects.toThrow(
        "Failed to save classroom to database"
      );

      expect(mockClassroomRepo.save).toHaveBeenCalledTimes(1);
    });
  });

  describe("Boundary Cases", () => {
    it("should create classroom with minimum capacity", async () => {
      // Arrange
      const mockClassroomId = "classroom-min";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const input = {
        name: "Small Class",
        capacity: 1,
      };

      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      const result = await createClassroomUseCase.execute(input);

      // Assert
      expect(result).toBe(mockClassroomId);
      const savedClassroom = mockClassroomRepo.save.mock.calls[0][0];
      expect(savedClassroom.capacity).toBe(1);
    });

    it("should create classroom with large capacity", async () => {
      // Arrange
      const mockClassroomId = "classroom-max";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const input = {
        name: "Auditorium",
        capacity: 500,
      };

      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      const result = await createClassroomUseCase.execute(input);

      // Assert
      expect(result).toBe(mockClassroomId);
      const savedClassroom = mockClassroomRepo.save.mock.calls[0][0];
      expect(savedClassroom.capacity).toBe(500);
    });

    it("should handle empty string teacherId as no teacher", async () => {
      // Arrange
      const mockClassroomId = "classroom-empty-teacher";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const input = {
        name: "Open Class",
        capacity: 20,
        teacherId: "",
      };

      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      const result = await createClassroomUseCase.execute(input);

      // Assert
      expect(result).toBe(mockClassroomId);
      expect(mockTeacherRepo.findById).not.toHaveBeenCalled();
      
      const savedClassroom = mockClassroomRepo.save.mock.calls[0][0];
      expect(savedClassroom.teacherId).toBe("");
      expect(savedClassroom.status).toBe(ClassroomStatus.NEW);
    });
  });

  describe("Data Integrity", () => {
    it("should generate unique UUID for each classroom creation", async () => {
      // Arrange
      const firstId = "classroom-001";
      const secondId = "classroom-002";
      
      (mockUuidv4 as jest.Mock).mockReturnValueOnce(firstId).mockReturnValueOnce(secondId);

      const input1 = { name: "Class A", capacity: 20 };
      const input2 = { name: "Class B", capacity: 25 };

      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      const result1 = await createClassroomUseCase.execute(input1);
      const result2 = await createClassroomUseCase.execute(input2);

      // Assert
      expect(result1).toBe(firstId);
      expect(result2).toBe(secondId);
      expect(result1).not.toBe(result2);
      expect(mockUuidv4).toHaveBeenCalledTimes(2);
      expect(mockClassroomRepo.save).toHaveBeenCalledTimes(2);
    });

    it("should preserve input data correctly in created classroom", async () => {
      // Arrange
      const mockClassroomId = "classroom-preserve";
      const mockTeacherId = "teacher-preserve";
      (mockUuidv4 as jest.Mock).mockReturnValue(mockClassroomId);

      const mockTeacher = new Teacher(mockTeacherId, {
        name: "Dr. Jane Doe",
        email: "jane.doe@university.edu",
        employeeId: "EMP999",
        specialization: "Computer Science",
        yearsOfExperience: 15,
      });

      const input = {
        name: "Advanced Programming 401",
        capacity: 30,
        teacherId: mockTeacherId,
      };

      mockTeacherRepo.findById.mockResolvedValue(mockTeacher);
      mockClassroomRepo.save.mockResolvedValue(undefined);

      // Act
      await createClassroomUseCase.execute(input);

      // Assert
      const savedClassroom = mockClassroomRepo.save.mock.calls[0][0];
      expect(savedClassroom.name).toBe(input.name);
      expect(savedClassroom.capacity).toBe(input.capacity);
      expect(savedClassroom.teacherId).toBe(input.teacherId);
      expect(savedClassroom.studentIds).toEqual([]);
      expect(savedClassroom.createdAt).toBeInstanceOf(Date);
    });
  });
});