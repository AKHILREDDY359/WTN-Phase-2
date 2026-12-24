import { useNavigate, useParams } from 'react-router-dom'
import { students } from '../data/students.js'

function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const student = students.find((s) => s.studentId === Number(id))

  if (!student) {
    return (
      <div>
        <p>Student not found for ID: {id}</p>
        <button onClick={() => navigate('/students')}>Back to List</button>
      </div>
    )
  }

  return (
    <div>
      <h3>{student.studentName}</h3>
      <p><strong>Student ID:</strong> {student.studentId}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
      <button onClick={() => navigate('/students')}>Back to List</button>
    </div>
  )
}

export default StudentDetail
