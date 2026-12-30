import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Exercise 5: Protected route wrapper for Student Dashboard
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default ProtectedRoute
