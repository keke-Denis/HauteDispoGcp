import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { loginUser } from '../../api/userApi'

const initialErrors = {
  email: '',
  password: '',
}

function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    email: 'admin@corpium.app',
    password: 'Admin123!',
  })
  const [errors, setErrors] = useState(initialErrors)

  const validate = () => {
    const nextErrors = {
      email: '',
      password: '',
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Veuillez saisir votre email.'
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = 'Format d’email invalide.'
    }

    if (!form.password.trim()) {
      nextErrors.password = 'Veuillez saisir votre mot de passe.'
    } else if (form.password.length < 6) {
      nextErrors.password = 'Minimum 6 caractères.'
    }

    setErrors(nextErrors)
    return !nextErrors.email && !nextErrors.password
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    setLoading(true)

    try {
      const response = await loginUser({ ...form, rememberMe })
      window.localStorage.setItem('auth_token', response.token)
      window.localStorage.setItem('auth_user', JSON.stringify(response.user))
      navigate('/admin/users')
    } finally {
      setLoading(false)
    }
  }

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))

    if (errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: '',
      }))
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8 bg-slate-50">
      <div className="absolute inset-0">
        <div className="absolute left-[-8%] top-[12%] h-52 w-52 rounded-full bg-sky-400/10 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute bottom-[10%] right-[-4%] h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
      </div>

      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_0.92fr] lg:items-center">
        <section className="page-fade hidden px-4 lg:block">
          <div className="max-w-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">SaaS Admin Platform</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight text-slate-900">
              Une interface admin <span className="gradient-text">simple, nette et moderne</span>.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Connectez-vous à Corpium pour gérer les utilisateurs, les accès et l’activité depuis un espace conçu pour être clair et professionnel.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="badge badge-lg border-slate-200 bg-slate-100 px-4 py-4 text-slate-700">Responsive</span>
              <span className="badge badge-lg border-slate-200 bg-slate-100 px-4 py-4 text-slate-700">Lucide Icons</span>
              <span className="badge badge-lg border-slate-200 bg-slate-100 px-4 py-4 text-slate-700">UI professionnelle</span>
            </div>
          </div>
        </section>

        <section className="float-in glass-panel soft-ring mx-auto w-full max-w-xl rounded-[30px] p-5 sm:p-8">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-sky-100 text-xl font-bold text-slate-900">
              C
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Connexion sécurisée</p>
              <h2 className="mt-1 text-3xl font-semibold text-slate-900">Bienvenue sur Corpium</h2>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Adresse email</label>
              <label
                className={[
                  'input flex h-14 items-center gap-3 rounded-2xl border bg-slate-50 px-4 text-slate-900 transition',
                  errors.email ? 'border-red-400/70' : 'border-slate-200 focus-within:border-sky-400/60',
                ].join(' ')}
              >
                <Mail className="h-5 w-5 text-slate-400" strokeWidth={1.8} />
                <input
                  type="email"
                  placeholder="admin@corpium.app"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  className="grow bg-transparent text-slate-900"
                />
              </label>
              {errors.email ? <p className="mt-2 text-sm text-red-500">{errors.email}</p> : null}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Mot de passe</label>
              <label
                className={[
                  'input flex h-14 items-center gap-3 rounded-2xl border bg-slate-50 px-4 text-slate-900 transition',
                  errors.password ? 'border-red-400/70' : 'border-slate-200 focus-within:border-sky-400/60',
                ].join(' ')}
              >
                <LockKeyhole className="h-5 w-5 text-slate-400" strokeWidth={1.8} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                  className="grow bg-transparent text-slate-900"
                />
                <button
                  type="button"
                  className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
                  onClick={() => setShowPassword((current) => !current)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </label>
              {errors.password ? <p className="mt-2 text-sm text-red-500">{errors.password}</p> : null}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-700">
                <input
                  type="checkbox"
                  className="checkbox checkbox-info checkbox-sm rounded-md border-slate-300"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <button type="button" className="text-sm text-slate-600 transition hover:text-slate-900">
                Mot de passe oublié ?
              </button>
            </div>

            <button
              type="submit"
              className="btn btn-primary h-14 w-full rounded-2xl border-0 text-base font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:-translate-y-0.5"
              disabled={loading}
            >
              {loading ? <span className="loading loading-spinner loading-sm" /> : 'Connexion'}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            Identifiants de démonstration : <span className="text-slate-900">admin@corpium.app</span> /
            <span className="text-slate-900"> Admin123!</span>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Login
