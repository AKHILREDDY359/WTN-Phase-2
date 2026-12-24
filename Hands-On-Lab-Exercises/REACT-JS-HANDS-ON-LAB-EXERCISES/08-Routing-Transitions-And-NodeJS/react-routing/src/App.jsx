import { Link, Route, Routes } from 'react-router-dom'
import StudentsLayout from './pages/StudentsLayout.jsx'
import StudentList from './pages/StudentList.jsx'
import StudentDetail from './pages/StudentDetail.jsx'

function Home() {
  return (
    <section className="box">
      <h2>Home</h2>
      <p>Navigate to <Link to="/students">Students</Link> to explore nested and dynamic routes.</p>
    </section>
  )
}

function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        {/* Exercise 1: Nested Routing */}
        <Route path="/students" element={<StudentsLayout />}>
          <Route index element={<StudentList />} />
          {/* Exercise 2: Dynamic Routing using student ID */}
          <Route path=":id" element={<StudentDetail />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
