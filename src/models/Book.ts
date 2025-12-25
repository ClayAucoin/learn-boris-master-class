// src/models/Book.ts

export class Book {
  constructor(
    public title: string,
    public author: string,
    public isAvailable: boolean = true
  ) {}

  describe(): string {
    return `${this.title}, by ${this.author} (${
      this.isAvailable ? "Available" : "Checked out"
    })`
  }
}
