import { useEffect, useState } from 'react'

const API_URL = '/students'

const emptyForm = {
  studentName: '',
  department: 'CSE',
  email: '',
  marks: '',
}

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // Load all students from Spring Boot REST API
  const fetchStudents = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('Failed to load students (HTTP ' + response.status + ')')
      }
      const data = await response.json()
      setStudents(data)
    } catch (err) {
      setError(err.message || 'Unable to connect to Spring Boot backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    if (!form.studentName.trim()) return 'Student name cannot be empty.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email.'
    const numMarks = Number(form.marks)
    if (form.marks === '' || Number.isNaN(numMarks) || numMarks < 0 || numMarks > 100) {
      return 'Marks must be between 0 and 100.'
    }
    return ''
  }

  // Register (POST) or Update (PUT) student
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }

    const payload = {
      studentName: form.studentName.trim(),
      department: form.department,
      email: form.email.trim(),
      marks: Number(form.marks),
    }

    setLoading(true)
    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL
      const method = editingId ? 'PUT' : 'POST'
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        throw new Error(`Request failed (HTTP ${response.status})`)
      }
      setMessage(editingId ? `Updated student #${editingId}` : 'Student registered successfully!')
      setForm(emptyForm)
      setEditingId(null)
      await fetchStudents()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (student) => {
    setEditingId(student.studentId)
    setForm({
      studentName: student.studentName,
      department: student.department,
      email: student.email,
      marks: String(student.marks),
    })
    setMessage('')
    setError('')
  }

  const handleDelete = async (id) => {
    setLoading(true)
    setError('')
    setMessage('')
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error(`Delete failed (HTTP ${response.status})`)
      }
      setMessage(`Deleted student #${id}`)
      await fetchStudents()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
  }

  const filteredStudents = students.filter(
    (s) =>
      s.studentName.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management System</h1>
        <p>React JS Frontend connected to Spring Boot REST API</p>
      </header>

      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}
      {loading && <div className="alert info">Loading...</div>}

      <section className="card">
        <h2>{editingId ? `Update Student #${editingId}` : 'Register New Student'}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={form.studentName}
            onChange={handleChange}
          />
          <select name="department" value={form.department} onChange={handleChange}>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="MECH">MECH</option>
          </select>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            type="number"
            step="0.1"
            name="marks"
            placeholder="Marks (0-100)"
            value={form.marks}
            onChange={handleChange}
          />
          <div className="form-actions">
            <button type="submit" className="btn primary">
              {editingId ? 'Update Student' : 'Add Student'}
            </button>
            {editingId && (
              <button type="button" className="btn" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <div className="list-header">
          <h2>Student List ({filteredStudents.length})</h2>
          <input
            type="text"
            placeholder="Search by name or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search"
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Email</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s) => (
              <tr key={s.studentId}>
                <td>{s.studentId}</td>
                <td>{s.studentName}</td>
                <td>{s.department}</td>
                <td>{s.email}</td>
                <td>{s.marks}</td>
                <td>
                  <button className="btn small" onClick={() => handleEdit(s)}>Edit</button>
                  <button className="btn small danger" onClick={() => handleDelete(s.studentId)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && !loading && (
              <tr>
                <td colSpan="6" className="empty">No matching students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default App
