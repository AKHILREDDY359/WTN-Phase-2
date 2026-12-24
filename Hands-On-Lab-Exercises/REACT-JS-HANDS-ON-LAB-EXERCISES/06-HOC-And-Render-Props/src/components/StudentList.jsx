function StudentList({ students }) {
  return (
    <section className="box">
      <h2>Student List (Wrapped with withLogger)</h2>
      <ul>
        {students.map((s) => (
          <li key={s.studentId}>
            {s.studentId} — {s.studentName} ({s.department}) — Marks: {s.marks}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default StudentList
