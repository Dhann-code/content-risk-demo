import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext'
import AppShell from './components/AppShell'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import TicketPool from './pages/TicketPool'
import MyTickets from './pages/MyTickets'
import ReviewPage from './pages/ReviewPage'
import './App.css'

function ProtectedRoute({ children, role }) {
  const { role: currentRole } = useApp()
  if (!currentRole) return <Navigate to="/" replace />
  if (role && currentRole !== role) {
    return (
      <Navigate to={currentRole === 'admin' ? '/admin' : '/moderator'} replace />
    )
  }
  return children
}

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="pool" element={<TicketPool />} />
        </Route>
        <Route
          path="/moderator"
          element={
            <ProtectedRoute role="moderator">
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<MyTickets />} />
        </Route>
        <Route
          path="/review/:ticketId"
          element={
            <ProtectedRoute>
              <ReviewPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}
