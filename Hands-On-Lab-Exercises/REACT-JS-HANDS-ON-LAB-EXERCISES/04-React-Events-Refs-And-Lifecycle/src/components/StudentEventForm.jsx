import { useRef, useState } from 'react'

function StudentEventForm() {
  const [department, setDepartment] = useState('CSE')
  const [message, setMessage] = useState('')
  const nameInputRef = useRef(null)
  const previewBoxRef = useRef(null)

  const handleFocus = () => {
    nameInputRef.current.focus()
  }

  const handleHighlight = () => {
    previewBoxRef.current.style.backgroundColor = '#fef3c7'
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const studentName = nameInputRef.current.value.trim()
    if (!studentName) {
      setMessage('Please enter a student name.')
      return
    }
    setMessage(`Submitted: ${studentName} (${department})`)
  }

  return (
    <section className="box">
      <h2>Exercises 1 & 2: Events & useRef</h2>
      <form onSubmit={handleSubmit}>
        <input
          ref={nameInputRef}
          type="text"
          placeholder="Enter studentName"
          onChange={(e) => setMessage(`Typing: ${e.target.value}`)}
        />
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>
        <div className="buttons">
          <button type="submit">Submit (onSubmit)</button>
          <button type="button" onClick={handleFocus}>Focus Input (useRef)</button>
          <button type="button" onClick={handleHighlight}>Highlight Box (DOM ref)</button>
        </div>
      </form>
      <div ref={previewBoxRef} className="preview">
        {message || 'Interact with the form above.'}
      </div>
    </section>
  )
}

export default StudentEventForm
