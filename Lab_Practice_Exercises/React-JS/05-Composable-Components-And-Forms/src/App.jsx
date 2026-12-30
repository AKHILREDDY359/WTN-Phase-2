import { useState } from 'react'
import ControlledStudentForm from './components/ControlledStudentForm.jsx'
import UncontrolledStudentForm from './components/UncontrolledStudentForm.jsx'

function App() {
  const [submittedStudent, setSubmittedStudent] = useState(null)

  return (
    <div className="container">
      <h1>Student Registration — Forms & Validation</h1>
      <ControlledStudentForm onSubmitted={setSubmittedStudent} />

      {submittedStudent && (
        <section className="box result">
          <h2>Exercise 5: Submitted Student Details</h2>
          <p><strong>Name:</strong> {submittedStudent.studentName}</p>
          <p><strong>Roll Number:</strong> {submittedStudent.rollNumber}</p>
          <p><strong>Email:</strong> {submittedStudent.email}</p>
          <p><strong>Department:</strong> {submittedStudent.department}</p>
          <p><strong>Gender:</strong> {submittedStudent.gender}</p>
        </section>
      )}

      <UncontrolledStudentForm />
    </div>
  )
}

export default App
