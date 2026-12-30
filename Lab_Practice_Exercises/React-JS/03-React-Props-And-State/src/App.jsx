import StudentCard from './components/StudentCard.jsx'
import Counter from './components/Counter.jsx'
import MarksCalculator from './components/MarksCalculator.jsx'
import StudentSearch from './components/StudentSearch.jsx'

const students = [
  { studentId: 101, studentName: 'Ananya Rao', department: 'CSE', marks: 88.5 },
  { studentId: 102, studentName: 'Vikram Nair', department: 'ECE', marks: 82.0 },
  { studentId: 103, studentName: 'Kiran Das', department: 'IT', marks: 91.0 },
  { studentId: 104, studentName: 'Meera Iyer', department: 'CSE', marks: 95.0 },
]

function App() {
  return (
    <div className="container">
      <h1>Student Management — Props & State</h1>

      <section className="box">
        <h2>Exercise 1: StudentCard with Props</h2>
        <StudentCard
          studentId={101}
          studentName="Ananya Rao"
          department="CSE"
          marks={88.5}
        />
      </section>

      <Counter />
      <MarksCalculator />
      <StudentSearch students={students} />
    </div>
  )
}

export default App
