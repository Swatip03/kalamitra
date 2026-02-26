import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authAPI, saveAuthSession } from '../services/api'
import Button from '../components/Button'

// ─── Field Component ───────────────────────────────────────────────────────────

function Field({ label, type = 'text', value, onChange, placeholder, error, icon }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none">
            {icon}
          </span>
        )}
        <input
          type={isPassword && show ? 'text' : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full ${icon ? 'pl-10' : 'pl-4'} ${isPassword ? 'pr-11' : 'pr-4'}
            py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400
            bg-white transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
            ${error ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}
          `}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors text-sm"
          >
            {show ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500 flex items-center gap-1">⚠️ {error}</p>}
    </div>
  )
}

// ─── Divider ───────────────────────────────────────────────────────────────────

function Divider({ text }) {
  return (
    <div className="flex items-center gap-3 my-1">
      <div className="flex-1 h-px bg-gray-200" />
      <span className="text-xs text-gray-400 font-medium">{text}</span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function Login() {
  const navigate = useNavigate()
  const [isSignup, setIsSignup] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState({})

  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setServerError('')
  }

  const validate = () => {
    const newErrors = {}

    if (isSignup && !form.name.trim()) {
      newErrors.name = 'Full name is required.'
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!form.password) {
      newErrors.password = 'Password is required.'
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.'
    }

    if (isSignup && form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setServerError('')
    setSuccess('')

    try {
      let response

      if (isSignup) {
        response = await authAPI.signup({
          name: form.name,
          email: form.email,
          password: form.password,
        })
        setSuccess('Account created! Redirecting to dashboard...')
      } else {
        response = await authAPI.login({
          email: form.email,
          password: form.password,
        })
        setSuccess('Login successful! Redirecting...')
      }

      saveAuthSession(response.data)

      setTimeout(() => navigate('/dashboard'), 1200)
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Something went wrong. Please try again.'
      setServerError(msg)
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsSignup((prev) => !prev)
    setForm({ name: '', email: '', password: '', confirmPassword: '' })
    setErrors({})
    setServerError('')
    setSuccess('')
  }

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50 flex items-center justify-center px-4 py-12">

      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-80 h-80 bg-yellow-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-80 h-80 bg-green-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-yellow-400 to-green-400 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl">K</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-green-600 bg-clip-text text-transparent">
              KalaMitra
            </span>
          </Link>
          <p className="text-gray-400 text-sm mt-2">Where Art Meets Growth 🌿</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-yellow-100 overflow-hidden">

          {/* Tab Toggle */}
          <div className="flex">
            <button
              onClick={() => !loading && setIsSignup(false)}
              className={`flex-1 py-4 text-sm font-semibold transition-all duration-200 border-b-2
                ${!isSignup
                  ? 'text-green-700 border-green-500 bg-green-50/50'
                  : 'text-gray-400 border-transparent hover:text-gray-600 hover:bg-gray-50'
                }`}
            >
              Login
            </button>
            <button
              onClick={() => !loading && setIsSignup(true)}
              className={`flex-1 py-4 text-sm font-semibold transition-all duration-200 border-b-2
                ${isSignup
                  ? 'text-yellow-700 border-yellow-500 bg-yellow-50/50'
                  : 'text-gray-400 border-transparent hover:text-gray-600 hover:bg-gray-50'
                }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <div className="p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {isSignup ? '🎨 Create your account' : '👋 Welcome back!'}
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                {isSignup
                  ? 'Join thousands of Indian creators on KalaMitra.'
                  : 'Login to continue growing your craft.'}
              </p>
            </div>

            {/* Server Error */}
            {serverError && (
              <div className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                <span className="shrink-0 mt-0.5">❌</span>
                <span>{serverError}</span>
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="mb-5 flex items-start gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3">
                <span className="shrink-0 mt-0.5">✅</span>
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

              {/* Name — signup only */}
              {isSignup && (
                <Field
                  label="Full Name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="e.g. Priya Sharma"
                  error={errors.name}
                  icon="👤"
                />
              )}

              {/* Email */}
              <Field
                label="Email Address"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                error={errors.email}
                icon="📧"
              />

              {/* Password */}
              <Field
                label="Password"
                type="password"
                value={form.password}
                onChange={handleChange('password')}
                placeholder={isSignup ? 'At least 6 characters' : 'Enter your password'}
                error={errors.password}
                icon="🔒"
              />

              {/* Confirm Password — signup only */}
              {isSignup && (
                <Field
                  label="Confirm Password"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  placeholder="Re-enter your password"
                  error={errors.confirmPassword}
                  icon="🔐"
                />
              )}

              {/* Forgot Password */}
              {!isSignup && (
                <div className="text-right -mt-1">
                  <a
                    href="#"
                    className="text-xs text-green-600 hover:text-green-800 hover:underline transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
              )}

              {/* Terms — signup only */}
              {isSignup && (
                <p className="text-xs text-gray-400 leading-relaxed">
                  By signing up, you agree to our{' '}
                  <a href="#" className="text-green-600 hover:underline">Terms of Service</a>{' '}
                  and{' '}
                  <a href="#" className="text-green-600 hover:underline">Privacy Policy</a>.
                </p>
              )}

              {/* Submit */}
              <Button
                type="submit"
                variant={isSignup ? 'primary' : 'primary'}
                size="lg"
                fullWidth
                loading={loading}
                icon={isSignup ? '🚀' : '→'}
                iconPosition="right"
              >
                {isSignup ? 'Create Account' : 'Login'}
              </Button>
            </form>

            <Divider text="or" />

            {/* Social Login Placeholder */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 text-sm text-gray-600 font-medium shadow-sm"
            >
              <span className="text-lg">🌐</span>
              Continue with Google
            </button>

            {/* Toggle */}
            <p className="text-center text-sm text-gray-500 mt-6">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={toggleMode}
                className="font-semibold text-green-600 hover:text-green-800 hover:underline transition-colors"
              >
                {isSignup ? 'Login here' : 'Sign up free'}
              </button>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-sm text-gray-400 hover:text-green-600 transition-colors inline-flex items-center gap-1"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}