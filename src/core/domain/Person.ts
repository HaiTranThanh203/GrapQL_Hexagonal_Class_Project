import { Entity } from "./Entity";

// Props là những dữ liệu cần thiết để tạo ra 1 con người
export interface PersonProps {
  name: string;
  email: string;
  phoneNumber?: string; 
  address?: string;
  dateOfBirth?: Date;
}

// Person kế thừa từ Entity (có sẵn id, createdAt)
export abstract class Person extends Entity<PersonProps> {
  public readonly name: string;
  public readonly email: string;
  public readonly phoneNumber?: string;
  public readonly address?: string;
  public readonly dateOfBirth?: Date;

  constructor(id: string, props: PersonProps) {
    super(id, new Date()); // Gọi constructor của cha
    this.name = props.name;
    this.email = props.email;
    this.phoneNumber = props.phoneNumber;
    this.address = props.address;
    this.dateOfBirth = props.dateOfBirth;
    
    // Validate logic nghiệp vụ ngay tại Core
    this.validateEmail(props.email);
  }

  // Logic nghiệp vụ: Email phải đúng định dạng
  private validateEmail(email: string) {
    if (!email.includes("@")) {
      throw new Error("Invalid email address inside Domain Entity");
    }
  }
  
}