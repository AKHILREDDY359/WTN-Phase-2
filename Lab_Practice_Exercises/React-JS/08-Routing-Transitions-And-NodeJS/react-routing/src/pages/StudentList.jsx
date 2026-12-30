import { Link } from 'react-router-dom'
import { students } from '../data/students.js'

function StudentList() {
  return (
    <ul>
      {students.map((s) => (
        <li key={s.studentId}>
          <Link to={`/students/${s.studentId}`}>
            {s.studentId} — {s.studentName} ({s.department})
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default StudentList
