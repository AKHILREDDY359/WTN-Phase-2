// Exercise 3: Student class aligned with the backend Student model

class Student {
  studentId: number
  studentName: string
  department: string
  email: string
  marks: number

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number
  ) {
    this.studentId = studentId
    this.studentName = studentName
    this.department = department
    this.email = email
    this.marks = marks
  }

  getResult(): string {
    return this.marks >= 40 ? 'Pass' : 'Fail'
  }

  displayDetails(): void {
    console.log(
      `${this.studentId} | ${this.studentName} | ${this.department} | ${this.email} | Marks: ${this.marks} (${this.getResult()})`
    )
  }
}

const s1 = new Student(101, 'Ananya Rao', 'CSE', 'ananya@example.edu', 88.5)
s1.displayDetails()

export {}
