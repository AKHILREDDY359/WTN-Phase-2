// Exercise 2: Variables, Data Types, Arrays, Functions, Loops, Conditions

let studentName: string = 'Ananya Rao'
let studentId: number = 101
let isActive: boolean = true
let department: string = 'CSE'
let marksList: number[] = [88.5, 92.0, 76.5, 35.0]

function calculateGrade(marks: number): string {
  if (marks >= 90) {
    return 'A+'
  } else if (marks >= 75) {
    return 'A'
  } else if (marks >= 40) {
    return 'Pass'
  } else {
    return 'Fail'
  }
}

console.log(`Student: ${studentId} - ${studentName} (${department}), Active: ${isActive}`)
console.log('--- Marks & Grades (Loop + Condition) ---')

let total: number = 0
for (let i = 0; i < marksList.length; i++) {
  const m = marksList[i]
  total += m
  console.log(`Subject ${i + 1}: ${m} -> ${calculateGrade(m)}`)
}

console.log(`Total: ${total}, Average: ${(total / marksList.length).toFixed(2)}`)
