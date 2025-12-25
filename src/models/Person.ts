// src/models/Person.ts

import { error } from "node:console"

class Person {
  constructor(private _name: string = "unknown", private _age: number = 0) {}

  get name(): string {
    return this._name
  }
  set name(value: string) {
    if (value.trim() === "") {
      console.log(`${this.name} can't be changed to empty string`)
    } else {
      this._name = value
    }
  }

  get age(): number {
    return this._age
  }
  set age(value: number) {
    if (value < 0) {
      console.log(
        `${this.name}'s age cannot be a negative number (${value} invalid)`
      )
    } else {
      this._age = value
    }
  }

  toString(): string {
    return `Person(name=${this.name}, age=${this.age})`
  }

  greet(): string {
    return `${this._name} is ${this._age}`
  }
}

export { Person }
