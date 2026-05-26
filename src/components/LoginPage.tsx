import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, Zap, ClipboardList } from 'lucide-react'
import '../styles/login.css'

type UsuarioRegistrado = {
  nombre: string
  email: string
  password: string
  role: 'instructor' | 'coordinador'
}

type Props = {
  registeredUsers: UsuarioRegistrado[]
  onLogin: (role: 'instructor' | 'coordinador', nombre: string) => void
  onRegister: (user: UsuarioRegistrado) => void
}

function formatName(value: string) {
  return value
    .split('@')[0]
    .replace(/[-]/g, '')
    .replace(/[_\.]/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ')
}

function LoginPage({ registeredUsers, onLogin, onRegister }: Props) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [nombre, setNombre] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<'instructor' | 'coordinador'>('instructor')
  const [message, setMessage] = useState('')

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!email || !password) {
      setError('Por favor ingresa correo y contraseña.')
      return
    }

    const usuario = registeredUsers.find((user) => user.email.toLowerCase() === email.toLowerCase())
    if (usuario) {
      if (usuario.password !== password) {
        setError('Contraseña incorrecta.')
        return
      }
      onLogin(usuario.role, usuario.nombre)
      return
    }

    const normalized = email.toLowerCase()
    const usuarioEstimado = formatName(email)
    if (normalized.includes('instructor') || normalized.includes('docente')) {
      onLogin('instructor', usuarioEstimado)
      return
    }
    if (normalized.includes('coordinador') || normalized.includes('admin')) {
      onLogin('coordinador', usuarioEstimado)
      return
    }

    setError('Credenciales invalidas. Por favor revise su correo o contraseña.')
  }

  const handleRegister = (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!nombre || !email || !password || !confirmPassword) {
      setError('Por favor completa todos los campos.')
      return
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }
    if (registeredUsers.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
      setError('Este correo ya esta registrado.')
      return
    }

    const nuevoUsuario: UsuarioRegistrado = {
      nombre,
      email,
      password,
      role,
    }
    onRegister(nuevoUsuario)
    setMessage(`Registro exitoso. Bienvenido/a, ${nombre}. Ya puedes iniciar sesión.`)
    setMode('login')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div className="login-layout px-4 py-8 md:px-10">
      <div className="login-card">
        <div className="hidden w-1/2 flex-col login-side p-10 md:flex">
          <div className="mb-8 rounded-3xl login-side-panel p-7">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl login-side-icon">
              <ClipboardList className="h-8 w-8" />
            </div>
            <h1 className="text-4xl font-bold login-side-heading">STIMI</h1>
            <p className="mt-2 text-lg login-side-copy">CGDSS Yamboro</p>
          </div>
          <p className="text-slate-600 leading-7">
            Sistema de Gestion y Aprobación de Informes Mensuales para el Centro de Gestion y Desarrollo Sostenible Surcolombiano del Tecnoparque SENA.
          </p>
          <div className="mt-auto flex gap-4 text-slate-700 opacity-90">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-200 text-[#16a34a]">
              <Zap className="h-5 w-5" />
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-200 text-[#16a34a]">
              <Eye className="h-5 w-5" />
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-200 text-[#16a34a]">
              <ClipboardList className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="w-full form-panel p-8 md:w-1/2 md:p-12">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold form-heading">{mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>
              <p className="mt-2 text-sm form-subtitle">
                {mode === 'login'
                  ? 'Accede a tu cuenta institucional'
                  : 'Registra tu usuario para comenzar'}
              </p>
            </div>
          </div>
          {message && (
            <div className="mb-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-900">
              {message}
            </div>
          )}
          {error && (
            <div className="mb-6 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-900">
              {error}
            </div>
          )}
          <form className="space-y-5" onSubmit={mode === 'login' ? handleLogin : handleRegister}>
            {mode === 'register' && (
              <label className="block space-y-2 text-sm">
                <span className="text-slate-600">Nombre completo</span>
                <input
                  type="text"
                  value={nombre}
                  onChange={(event) => setNombre(event.target.value)}
                  placeholder="Nombre completo"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3 py-3 text-slate-900 outline-none placeholder:text-slate-400"
                />
              </label>
            )}
            <label className="block space-y-2 text-sm">
              <span className="text-slate-600">Correo electrónico</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-slate-50 px-3 py-3">
                <Mail className="h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Correo electrónico"
                  className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </label>
            <label className="block space-y-2 text-sm">
              <span className="text-slate-600">Contraseña</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-slate-50 px-3 py-3">
                <Lock className="h-5 w-5 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Contraseña"
                  className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  className="text-slate-500 hover:text-slate-900"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </label>
            {mode === 'register' && (
              <label className="block space-y-2 text-sm">
                <span className="text-slate-600">Confirmar contraseña</span>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-slate-50 px-3 py-3">
                  <Lock className="h-5 w-5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Repite la contraseña"
                    className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
              </label>
            )}
            {mode === 'register' && (
              <label className="block space-y-2 text-sm">
                <span className="text-slate-600">Rol</span>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'instructor' | 'coordinador')}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3 py-3 text-slate-900 outline-none"
                >
                  <option value="instructor">Instructor</option>
                  <option value="coordinador">Coordinador</option>
                </select>
              </label>
            )}

            <div className="flex justify-end text-sm">
              {mode === 'login' ? (
                <button type="button" className="text-[#16a34a] hover:text-slate-900">
                  ¿Olvidaste tu contraseña?
                </button>
              ) : null}
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#16a34a] px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-emerald-700"
            >
              {mode === 'login' ? 'Iniciar Sesión' : 'Registrarme'}
            </button>
          </form>

          <div className="mt-8 border-t border-slate-300 pt-5 text-center text-sm text-slate-500">
            {mode === 'login' ? (
              <>
                ¿No tienes una cuenta?{' '}
                <button type="button" className="form-link" onClick={() => {
                  setMode('register')
                  setError('')
                  setMessage('')
                }}>
                  Regístrate aquí
                </button>
              </>
            ) : (
              <>
                ¿Ya tienes cuenta?{' '}
                <button type="button" className="form-link" onClick={() => {
                  setMode('login')
                  setError('')
                  setMessage('')
                }}>
                  Inicia sesión
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
