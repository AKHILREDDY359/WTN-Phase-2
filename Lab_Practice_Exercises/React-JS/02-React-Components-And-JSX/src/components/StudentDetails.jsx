function StudentDetails({ student }) {
  return (
    <section className="details-box">
      <h2>Top Student Details</h2>
      <p><strong>Student ID:</strong> {student.studentId}</p>
      <p><strong>Name:</strong> {student.studentName}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
    </section>
  )
}

export default StudentDetails
