import { Link, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Students from './pages/Students.jsx'
import Courses from './pages/Courses.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'

function App() {
  const { user, logout } = useAuth()

  return (
    <div className="container">
      <nav className="navbar">
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/students">Students</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
        </div>
        <div>
          {user ? (
            <button onClick={logout}>Logout ({user.name})</button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/students"
          element={
            <ProtectedRoute>
              <Students />
            </ProtectedRoute>
          }
        />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App
