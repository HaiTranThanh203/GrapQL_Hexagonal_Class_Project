// Đây là class cha của TẤT CẢ mọi thứ
export abstract class Entity<T> {
  public readonly id: string;
  public readonly createdAt: Date;

  constructor(id: string, createdAt: Date) {
    this.id = id;
    this.createdAt = createdAt || new Date();
  }

  // Hàm kiểm tra 2 entity có giống nhau không (dựa trên ID)
  public equals(object?: Entity<T>): boolean {
    if (object == null || object == undefined) {
      return false;
    }

    if (this === object) {
      return true;
    }

    if (!isEntity(object)) {
      return false;
    }

    return this.id === object.id;
  }
}

function isEntity(v: any): v is Entity<any> {
  return v instanceof Entity;
}