// src/models/LibraryMember.ts

import { Person } from "./Person"

export class LibraryMember extends Person {
  constructor(name: string, age: number, private memberId: string) {
    super(name, age)
  }

  getMemberId(): string {
    return this.memberId
  }

  isAdult(): boolean {
    return this.age >= 18
  }
}
