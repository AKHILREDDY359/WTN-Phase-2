import { useRef, useState } from 'react'

function UncontrolledStudentForm() {
  const nameRef = useRef(null)
  const rollRef = useRef(null)
  const emailRef = useRef(null)
  const [saved, setSaved] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved({
      studentName: nameRef.current.value,
      rollNumber: rollRef.current.value,
      email: emailRef.current.value,
    })
  }

  return (
    <section className="box">
      <h2>Exercise 3: Uncontrolled Form (useRef)</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Student Name</label>
          <input ref={nameRef} type="text" placeholder="Enter name" required />
        </div>
        <div className="field">
          <label>Roll Number</label>
          <input ref={rollRef} type="text" placeholder="Enter roll number" required />
        </div>
        <div className="field">
          <label>Email</label>
          <input ref={emailRef} type="email" placeholder="Enter email" required />
        </div>
        <button type="submit">Submit (Uncontrolled)</button>
      </form>
      {saved && (
        <div className="result">
          <strong>Submitted:</strong> {saved.studentName} | {saved.rollNumber} | {saved.email}
        </div>
      )}
    </section>
  )
}

export default UncontrolledStudentForm
