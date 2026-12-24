import { useState } from 'react'
import StudentCard from './StudentCard.jsx'

function StudentSearch({ students }) {
  const [query, setQuery] = useState('')

  const filtered = students.filter(
    (s) =>
      s.studentName.toLowerCase().includes(query.toLowerCase()) ||
      s.department.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section className="box">
      <h2>Exercise 4: Student Search</h2>
      <input
        type="text"
        placeholder="Search by name or department..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <div className="grid">
        {filtered.map((s) => (
          <StudentCard
            key={s.studentId}
            studentId={s.studentId}
            studentName={s.studentName}
            department={s.department}
            marks={s.marks}
          />
        ))}
      </div>
      {filtered.length === 0 && <p>No matching students found.</p>}
    </section>
  )
}

export default StudentSearch
