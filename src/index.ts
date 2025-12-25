// src/index.ts

import { LibraryMember } from "./models/LibraryMember"
import { Person } from "./models/Person"

const bob = new Person("Bob", 25)
const alice = new Person("Alice", 26)

const young = new LibraryMember("young", 10, "123")
const sam = new LibraryMember("Sam", 20, "123")

console.log(sam.toString())

console.log(bob.greet())
console.log(alice.greet())
console.log(alice.name, alice.age)

console.log(bob.toString())
console.log(alice.toString())

console.log(bob.toString())
console.log(`${sam.name} isAdult: ${sam.isAdult()}`)

console.log(young.toString())
console.log(young.getMemberId())
console.log(`${young.name} isAdult: ${young.isAdult()}`)
