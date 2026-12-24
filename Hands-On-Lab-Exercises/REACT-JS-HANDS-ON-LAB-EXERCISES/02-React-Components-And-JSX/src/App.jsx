import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import StudentList from './components/StudentList.jsx'
import StudentDetails from './components/StudentDetails.jsx'

// Matches the backend Student model fields: studentId, studentName, department, email, marks
const students = [
  { studentId: 101, studentName: 'Ananya Rao', department: 'CSE', email: 'ananya@example.edu', marks: 88.5 },
  { studentId: 102, studentName: 'Vikram Nair', department: 'ECE', email: 'vikram@example.edu', marks: 82.0 },
  { studentId: 103, studentName: 'Kiran Das', department: 'IT', email: 'kiran@example.edu', marks: 91.0 },
  { studentId: 104, studentName: 'Meera Iyer', department: 'CSE', email: 'meera@example.edu', marks: 95.0 },
  { studentId: 105, studentName: 'Rohan Verma', department: 'ECE', email: 'rohan@example.edu', marks: 76.5 },
]

function App() {
  const topStudent = students[3]

  return (
    <div className="container">
      <Header />
      <main>
        <StudentList students={students} />
        <StudentDetails student={topStudent} />
      </main>
      <Footer />
    </div>
  )
}

export default App
