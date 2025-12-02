import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
  }

  if (!isAuthenticated) {
    // Redirect to login with return url
    return <Navigate to={`/login?redirect=${location.pathname}`} replace />
  }

  return children
}

export default ProtectedRoute

