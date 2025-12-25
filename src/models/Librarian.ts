// src/models/Librarian.ts

import { LibraryMember } from "./LibraryMember"
import { Book } from "./Book"

export class Librarian extends LibraryMember {
  constructor(
    name: string,
    age: number,
    memberId: string,
    public role: string
  ) {
    super(name, age, memberId)
  }

  issueBook(book: Book, member: LibraryMember): void {
    if (!book.isAvailable) {
      console.log(`Book already issued: ${book.title}`)
      return
    }
    book.isAvailable = false
    console.log(`${this.name} issued "${book.title}" to ${member.name}`)
  }
}
