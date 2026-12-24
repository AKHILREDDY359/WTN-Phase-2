// Exercise 4: Inheritance
// Exercise 5: Interfaces
// Exercise 6: Array of Student objects

interface IStudentRecord {
  studentId: number
  studentName: string
  department: string
  email: string
  marks: number
  getSummary(): string
}

class Person {
  name: string
  email: string

  constructor(name: string, email: string) {
    this.name = name
    this.email = email
  }
}

class Student extends Person implements IStudentRecord {
  studentId: number
  studentName: string
  department: string
  marks: number

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number
  ) {
    super(studentName, email)
    this.studentId = studentId
    this.studentName = studentName
    this.department = department
    this.marks = marks
  }

  getSummary(): string {
    const status = this.marks >= 40 ? 'Pass' : 'Fail'
    return `${this.studentId} | ${this.studentName} | ${this.department} | ${this.email} | ${this.marks} (${status})`
  }
}

// Array of Student objects
const students: Student[] = [
  new Student(101, 'Ananya Rao', 'CSE', 'ananya@example.edu', 88.5),
  new Student(102, 'Vikram Nair', 'ECE', 'vikram@example.edu', 82.0),
  new Student(103, 'Kiran Das', 'IT', 'kiran@example.edu', 91.0),
  new Student(104, 'Meera Iyer', 'CSE', 'meera@example.edu', 38.0),
]

console.log('--- Student Records ---')
for (const student of students) {
  console.log(student.getSummary())
}

export {}
