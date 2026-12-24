function Welcome() {
  const student = {
    studentId: 101,
    studentName: 'Ananya Rao',
    department: 'CSE',
    email: 'ananya@example.edu',
    marks: 88.5,
  }

  return (
    <div className="welcome-card">
      <h2>Welcome, {student.studentName}!</h2>
      <p><strong>Student ID:</strong> {student.studentId}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
    </div>
  )
}

export default Welcome
