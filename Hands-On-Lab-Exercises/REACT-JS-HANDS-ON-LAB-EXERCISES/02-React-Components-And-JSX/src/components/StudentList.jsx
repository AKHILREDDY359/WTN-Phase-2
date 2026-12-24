import StudentCard from './StudentCard.jsx'

function StudentList({ students }) {
  return (
    <section>
      <h2>Student List ({students.length} Records)</h2>
      <div className="card-grid">
        {students.map((student) => (
          <StudentCard key={student.studentId} student={student} />
        ))}
      </div>
    </section>
  )
}

export default StudentList
