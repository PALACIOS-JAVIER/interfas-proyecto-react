import { useState } from 'react'
import './styles/app.css'
import LoginPage from './components/LoginPage'
import InstructorView from './components/InstructorView'
import CoordinadorView from './components/CoordinadorView'

type RolType = 'instructor' | 'coordinador'

type UsuarioRegistrado = {
  nombre: string
  email: string
  password: string
  role: RolType
}

type CurrentUser = {
  role: RolType
  nombre: string
}

function App() {
  const [registeredUsers, setRegisteredUsers] = useState<UsuarioRegistrado[]>([])
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null)

  const handleLogin = (role: RolType, nombre: string) => setCurrentUser({ role, nombre })
  const handleLogout = () => setCurrentUser(null)
  const handleRegister = (user: UsuarioRegistrado) => setRegisteredUsers((prev) => [...prev, user])

  return (
    <div className="min-h-screen">
      {currentUser === null && (
        <LoginPage
          registeredUsers={registeredUsers}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}
      {currentUser?.role === 'instructor' && (
        <InstructorView onLogout={handleLogout} userName={currentUser.nombre} />
      )}
      {currentUser?.role === 'coordinador' && (
        <CoordinadorView onLogout={handleLogout} userName={currentUser.nombre} />
      )}
    </div>
  )
}

export default App

