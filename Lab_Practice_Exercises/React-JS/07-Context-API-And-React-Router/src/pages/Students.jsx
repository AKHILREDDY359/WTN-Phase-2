import { useAuth } from '../context/AuthContext.jsx'

const students = [
  { studentId: 101, studentName: 'Ananya Rao', department: 'CSE', marks: 88.5 },
  { studentId: 102, studentName: 'Vikram Nair', department: 'ECE', marks: 82.0 },
  { studentId: 103, studentName: 'Kiran Das', department: 'IT', marks: 91.0 },
]

function Students() {
  const { user } = useAuth()

  return (
    <section className="box">
      <h2>Student Dashboard (Protected)</h2>
      <p>Logged in as: <strong>{user.name}</strong></p>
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

export default Students
