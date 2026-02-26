import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { pitchAPI, getStoredUser } from '../services/api'
import Button from '../components/Button'

// ─── Mock Pitch Response ───────────────────────────────────────────────────────

const MOCK_PITCH = {
  businessName: 'KalaKraft Creations',
  creatorName: 'Priya Sharma',
  category: 'Painting',
  businessSummary:
    'KalaKraft Creations is a sustainable Indian art business specializing in authentic Madhubani paintings crafted using traditional techniques and natural dyes. Founded in Bihar, the business bridges ancient Indian artistry with modern e-commerce to reach global buyers.',
  problem:
    'Millions of Indian artisans lack digital literacy, market access, and pricing knowledge — leaving their globally coveted crafts undervalued and unseen. Traditional art forms risk extinction as younger generations abandon crafts due to poor economic viability.',
  solution:
    'KalaKraft Creations leverages AI-powered platforms like KalaMitra to generate optimized listings, competitive pricing, and investor-ready pitches — empowering artisans to sell directly on Amazon, Flipkart, and international marketplaces without middlemen.',
  impact:
    'By bringing craft online, we preserve cultural heritage, create sustainable livelihoods for rural artisans, reduce dependence on middlemen, and contribute to India\'s $1.5B handicraft export market. Each product sold supports an artisan family directly.',
  revenuePotential:
    'With an average product value of ₹1,200 and 200+ SKUs, the business targets ₹12L annual revenue in Year 1, scaling to ₹60L by Year 3 through marketplace expansion, wholesale partnerships, and export channels.',
  elevatorPitch:
    'We are KalaKraft Creations — turning centuries-old Indian art into a thriving digital business. Our AI-powered approach removes every barrier between skilled artisans and global buyers. We are not just selling paintings — we are preserving culture, empowering women, and building India\'s sustainable craft economy, one listing at a time.',
}

const CATEGORIES = [
  'Handicraft', 'Textile', 'Pottery', 'Jewellery',
  'Painting', 'Woodwork', 'Bamboo & Cane',
  'Leather Craft', 'Metal Craft', 'Embroidery',
  'Block Printing', 'Other',
]

// ─── Pitch Section Card ────────────────────────────────────────────────────────

function PitchSection({ icon, title, content, color, border, delay = 0 }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const el = document.createElement('textarea')
      el.value = content
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div
      className={`bg-gradient-to-br ${color} border ${border} rounded-2xl overflow-hidden
        hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/80 shadow-sm flex items-center justify-center text-lg border border-white/60">
            {icon}
          </div>
          <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
        </div>
        <button
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
            transition-all duration-200 border
            ${copied
              ? 'bg-green-50 text-green-700 border-green-300'
              : 'bg-white/80 text-gray-600 border-white hover:bg-white hover:border-gray-200'
            }`}
        >
          {copied ? '✅' : '📋'} {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="px-5 py-4">
        <p className="text-sm text-gray-700 leading-relaxed">{content}</p>
      </div>
    </div>
  )
}

// ─── Elevator Pitch Card ───────────────────────────────────────────────────────

function ElevatorPitchCard({ content }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const el = document.createElement('textarea')
      el.value = content
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="relative bg-gradient-to-br from-yellow-400 via-green-400 to-blue-400 rounded-3xl p-0.5 shadow-xl">
      <div className="bg-white rounded-[22px] p-6 sm:p-8">
        {/* Quote mark */}
        <div className="text-6xl text-yellow-200 font-serif leading-none mb-2 select-none">"</div>
        <p className="text-base sm:text-lg text-gray-800 font-medium leading-relaxed italic mb-6">
          {content}
        </p>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-xs text-gray-400 ml-1 font-medium">Elevator Pitch</span>
          </div>
          <button
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold
              transition-all duration-200 border shadow-sm
              ${copied
                ? 'bg-green-50 text-green-700 border-green-300'
                : 'bg-gradient-to-r from-yellow-50 to-green-50 text-gray-700 border-yellow-200 hover:from-yellow-100 hover:to-green-100'
              }`}
          >
            {copied ? '✅ Copied!' : '📋 Copy Elevator Pitch'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Input Field ───────────────────────────────────────────────────────────────

function FormField({ label, required, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <span>⚠️</span> {error}
        </p>
      )}
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function InvestorPitch() {
  const navigate = useNavigate()
  const user = getStoredUser() || {}

  const [pitch, setPitch] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  const [form, setForm] = useState({
    businessName: '',
    creatorName: user.name || '',
    category: '',
    description: '',
    monthlyRevenue: '',
    yearsActive: '',
  })

  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setServerError('')
  }

  const validate = () => {
    const newErrors = {}
    if (!form.businessName.trim())
      newErrors.businessName = 'Business name is required.'
    if (!form.creatorName.trim())
      newErrors.creatorName = 'Your name is required.'
    if (!form.category)
      newErrors.category = 'Please select a craft category.'
    if (!form.description.trim())
      newErrors.description = 'Business description is required.'
    else if (form.description.trim().length < 30)
      newErrors.description = 'Please write at least 30 characters.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleGenerate = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setServerError('')
    setPitch(null)

    try {
      // Uncomment to use real API:
      // const res = await pitchAPI.generatePitch(form)
      // setPitch(res.data)

      await new Promise((res) => setTimeout(res, 2500))
      setPitch({
        ...MOCK_PITCH,
        businessName: form.businessName,
        creatorName: form.creatorName,
        category: form.category,
      })

      // Scroll to results
      setTimeout(() => {
        document.getElementById('pitch-results')?.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Failed to generate pitch. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setPitch(null)
    setForm({
      businessName: '',
      creatorName: user.name || '',
      category: '',
      description: '',
      monthlyRevenue: '',
      yearsActive: '',
    })
    setErrors({})
    setServerError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ── Copy All ─────────────────────────────────────────────────────────────────

  const copyAllPitch = async () => {
    if (!pitch) return
    const full = `
INVESTOR PITCH — ${pitch.businessName}
Generated by KalaMitra

BUSINESS SUMMARY
${pitch.businessSummary}

PROBLEM
${pitch.problem}

SOLUTION
${pitch.solution}

IMPACT
${pitch.impact}

REVENUE POTENTIAL
${pitch.revenuePotential}

ELEVATOR PITCH
"${pitch.elevatorPitch}"
    `.trim()
    await navigator.clipboard.writeText(full)
  }

  // ── Pitch sections config ────────────────────────────────────────────────────

  const pitchSections = pitch
    ? [
        {
          icon: '🏢',
          title: 'Business Summary',
          content: pitch.businessSummary,
          color: 'from-yellow-50 to-yellow-50/30',
          border: 'border-yellow-200',
          delay: 0,
        },
        {
          icon: '❓',
          title: 'Problem',
          content: pitch.problem,
          color: 'from-red-50 to-orange-50/30',
          border: 'border-red-100',
          delay: 100,
        },
        {
          icon: '💡',
          title: 'Solution',
          content: pitch.solution,
          color: 'from-green-50 to-emerald-50/30',
          border: 'border-green-200',
          delay: 200,
        },
        {
          icon: '🌍',
          title: 'Impact',
          content: pitch.impact,
          color: 'from-blue-50 to-cyan-50/30',
          border: 'border-blue-200',
          delay: 300,
        },
        {
          icon: '📈',
          title: 'Revenue Potential',
          content: pitch.revenuePotential,
          color: 'from-purple-50 to-violet-50/30',
          border: 'border-purple-200',
          delay: 400,
        },
      ]
    : []

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50 py-10 px-4">

      {/* Background blobs */}
      <div className="fixed top-0 right-0 w-80 h-80 bg-yellow-200/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">

        {/* ── Page Header ───────────────────────────────────────────────────── */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-yellow-200 rounded-full px-4 py-1.5 text-xs font-medium text-yellow-700 shadow-sm mb-3">
            📊 AI Pitch Generator
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Generate Your Investor Pitch
          </h1>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Tell us about your craft business and KalaMitra AI will create a
            compelling investor-ready pitch in seconds.
          </p>
        </div>

        {/* ── Form Card ─────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl shadow-xl border border-yellow-100 overflow-hidden mb-8">

          {/* Card Header */}
          <div className="bg-gradient-to-r from-yellow-50 to-green-50 border-b border-yellow-100 px-8 py-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-yellow-100 flex items-center justify-center text-xl">
                📝
              </div>
              <div>
                <h2 className="font-semibold text-gray-800 text-sm">Business Information</h2>
                <p className="text-xs text-gray-400">
                  Fields marked <span className="text-red-400">*</span> are required
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="p-8 space-y-5" noValidate>

            {/* Row 1: Business Name + Creator Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                label="Business / Brand Name"
                required
                error={errors.businessName}
                hint="Your craft brand or shop name"
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">🏷️</span>
                  <input
                    type="text"
                    value={form.businessName}
                    onChange={handleChange('businessName')}
                    placeholder="e.g. KalaKraft Creations"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-gray-800
                      placeholder-gray-400 bg-white transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                      ${errors.businessName ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}`}
                  />
                </div>
              </FormField>

              <FormField
                label="Your Name"
                required
                error={errors.creatorName}
                hint="Founder / creator's full name"
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">👤</span>
                  <input
                    type="text"
                    value={form.creatorName}
                    onChange={handleChange('creatorName')}
                    placeholder="e.g. Priya Sharma"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-gray-800
                      placeholder-gray-400 bg-white transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                      ${errors.creatorName ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}`}
                  />
                </div>
              </FormField>
            </div>

            {/* Row 2: Category */}
            <FormField
              label="Craft Category"
              required
              error={errors.category}
              hint="Primary category of your craft business"
            >
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">🗂️</span>
                <select
                  value={form.category}
                  onChange={handleChange('category')}
                  className={`w-full pl-10 pr-8 py-3 rounded-xl border text-sm
                    bg-white appearance-none cursor-pointer transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                    ${errors.category ? 'border-red-300 bg-red-50 text-gray-800' : 'border-gray-200 hover:border-green-300'}
                    ${!form.category ? 'text-gray-400' : 'text-gray-800'}`}
                >
                  <option value="" disabled>Select craft category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs">▼</span>
              </div>
            </FormField>

            {/* Row 3: Description */}
            <FormField
              label="Business Description"
              required
              error={errors.description}
              hint="Describe what you make, how you make it, and who buys it"
            >
              <div className="relative">
                <textarea
                  value={form.description}
                  onChange={handleChange('description')}
                  placeholder="e.g. I create traditional Madhubani paintings on handmade paper using natural dyes. I sell to urban home décor buyers and gifting companies across India."
                  rows={4}
                  maxLength={600}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-800
                    placeholder-gray-400 bg-white resize-none transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                    ${errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}`}
                />
                <span className="absolute bottom-3 right-3 text-xs text-gray-300 pointer-events-none">
                  {form.description.length}/600
                </span>
              </div>
            </FormField>

            {/* Row 4: Optional fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                label="Monthly Revenue (₹)"
                hint="Approximate monthly earnings (optional)"
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-sm pointer-events-none">₹</span>
                  <input
                    type="number"
                    value={form.monthlyRevenue}
                    onChange={handleChange('monthlyRevenue')}
                    placeholder="e.g. 25000"
                    min="0"
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 text-sm
                      text-gray-800 placeholder-gray-400 bg-white transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                      hover:border-green-300"
                  />
                </div>
              </FormField>

              <FormField
                label="Years Active"
                hint="How long have you been creating? (optional)"
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">📅</span>
                  <input
                    type="number"
                    value={form.yearsActive}
                    onChange={handleChange('yearsActive')}
                    placeholder="e.g. 3"
                    min="0"
                    max="100"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm
                      text-gray-800 placeholder-gray-400 bg-white transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                      hover:border-green-300"
                  />
                </div>
              </FormField>
            </div>

            {/* Server Error */}
            {serverError && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                <span>❌</span>
                <span>{serverError}</span>
              </div>
            )}

            {/* AI Notice */}
            <div className="flex items-start gap-3 bg-gradient-to-r from-yellow-50 to-green-50 border border-yellow-200 rounded-2xl p-4">
              <span className="text-2xl shrink-0">🤖</span>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-0.5">
                  AI Will Generate a Full Investor Pitch
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Includes: Business Summary · Problem · Solution · Impact · Revenue Potential · Elevator Pitch
                </p>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              icon="📊"
              iconPosition="right"
            >
              {loading ? 'Generating Your Pitch...' : 'Generate Business Pitch'}
            </Button>
          </form>
        </div>

        {/* ── Loading Animation ──────────────────────────────────────────────── */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-yellow-200" />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-green-500 animate-spin" />
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-yellow-100 to-green-100 flex items-center justify-center text-xl">
                📊
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-700">Crafting your pitch...</p>
              <p className="text-xs text-gray-400 mt-1">Analyzing your business data with AI</p>
            </div>
            <div className="flex gap-2">
              {['Business Summary', 'Problem & Solution', 'Revenue Analysis'].map((step, i) => (
                <span
                  key={step}
                  className="text-xs bg-white border border-yellow-100 text-gray-500 px-3 py-1.5 rounded-full shadow-sm animate-pulse"
                  style={{ animationDelay: `${i * 300}ms` }}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── Pitch Results ──────────────────────────────────────────────────── */}
        {pitch && !loading && (
          <div id="pitch-results" className="space-y-6">

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl border border-green-100 shadow-sm px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-100 to-green-100 border border-yellow-200 flex items-center justify-center text-xl">
                  🎯
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-sm">{pitch.businessName}</h2>
                  <p className="text-xs text-gray-400">
                    {pitch.category} · by {pitch.creatorName}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={copyAllPitch}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all"
                >
                  📋 Copy Full Pitch
                </button>
                <Button variant="outline" size="sm" onClick={handleReset} icon="🔄">
                  Regenerate
                </Button>
              </div>
            </div>

            {/* Section Cards */}
            <div className="space-y-4">
              {pitchSections.map((section) => (
                <PitchSection key={section.title} {...section} />
              ))}
            </div>

            {/* Elevator Pitch */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-yellow-400 to-green-400 flex items-center justify-center text-sm shadow-sm">
                  🎤
                </div>
                <h3 className="font-semibold text-gray-800 text-sm">Elevator Pitch</h3>
                <span className="text-xs bg-gradient-to-r from-yellow-100 to-green-100 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-medium">
                  30-second pitch
                </span>
              </div>
              <ElevatorPitchCard content={pitch.elevatorPitch} />
            </div>

            {/* Bottom CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                variant="secondary"
                size="lg"
                to="/dashboard"
                icon="📦"
                fullWidth
              >
                Back to Dashboard
              </Button>
              <Button
                variant="primary"
                size="lg"
                to="/guidance"
                icon="🛍️"
                iconPosition="right"
                fullWidth
              >
                View Selling Guidance
              </Button>
            </div>

            <p className="text-center text-xs text-gray-300 pb-4">
              Pitch generated by KalaMitra AI 🤖 · Customize before presenting to investors
            </p>
          </div>
        )}
      </div>
    </div>
  )
}