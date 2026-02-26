import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'

// ─── Data ──────────────────────────────────────────────────────────────────────

const stats = [
  { value: '12,000+', label: 'Creators Empowered', icon: '🧑‍🎨' },
  { value: '₹4.2Cr+', label: 'Revenue Generated', icon: '💰' },
  { value: '38', label: 'States Reached', icon: '🗺️' },
  { value: '98%', label: 'Satisfaction Rate', icon: '⭐' },
]

const features = [
  {
    icon: '✨',
    title: 'AI-Powered Listings',
    description: 'Transform rough product descriptions into SEO-optimized listings ready for Amazon & Flipkart in seconds.',
    color: 'from-yellow-200 to-yellow-100',
    border: 'border-yellow-300',
  },
  {
    icon: '📊',
    title: 'Investor Pitch Generator',
    description: 'Generate a compelling business pitch with problem, solution, revenue potential and elevator pitch — instantly.',
    color: 'from-green-200 to-green-100',
    border: 'border-green-300',
  },
  {
    icon: '🛍️',
    title: 'Selling Guidance',
    description: 'Step-by-step walkthroughs on how to list and sell on Amazon India and Flipkart Seller Hub.',
    color: 'from-blue-200 to-blue-100',
    border: 'border-blue-300',
  },
  {
    icon: '💡',
    title: 'Smart Pricing',
    description: 'Get AI-suggested pricing ranges based on your product category, quality and market demand.',
    color: 'from-pink-200 to-pink-100',
    border: 'border-pink-300',
  },
  {
    icon: '🌿',
    title: 'Sustainability First',
    description: 'Built exclusively for eco-conscious and sustainable Indian artisans and craft creators.',
    color: 'from-emerald-200 to-emerald-100',
    border: 'border-emerald-300',
  },
  {
    icon: '🚀',
    title: 'Growth Dashboard',
    description: 'Track all your products, listings, and pitches from one clean, easy-to-use dashboard.',
    color: 'from-cyan-200 to-cyan-100',
    border: 'border-cyan-300',
  },
]

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Madhubani Artist, Bihar',
    avatar: '👩‍🎨',
    quote: 'KalaMitra helped me list my paintings on Amazon in minutes. I went from zero online sales to ₹40,000/month!',
    rating: 5,
  },
  {
    name: 'Rajan Mehta',
    role: 'Pottery Maker, Rajasthan',
    avatar: '👨‍🏭',
    quote: 'The investor pitch generator gave me the confidence to approach buyers at a craft fair. Truly a game changer.',
    rating: 5,
  },
  {
    name: 'Sunita Devi',
    role: 'Handloom Weaver, Varanasi',
    avatar: '👩‍🦱',
    quote: 'Simple, beautiful, and works perfectly on my phone. Finally a tool made for people like us.',
    rating: 5,
  },
]

const impactSteps = [
  { step: '01', title: 'Create Account', desc: 'Sign up free in under 60 seconds.', icon: '📝' },
  { step: '02', title: 'Add Your Product', desc: 'Upload photo and rough description.', icon: '📦' },
  { step: '03', title: 'AI Does the Work', desc: 'Get polished listings & pitch instantly.', icon: '🤖' },
  { step: '04', title: 'Start Selling', desc: 'Go live on Amazon or Flipkart today.', icon: '🛒' },
]

// ─── Sub-components ────────────────────────────────────────────────────────────

function StatCard({ value, label, icon }) {
  return (
    <div className="flex flex-col items-center gap-1 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-yellow-200 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <span className="text-3xl mb-1">{icon}</span>
      <span className="text-2xl font-bold text-gray-800">{value}</span>
      <span className="text-sm text-gray-600 text-center">{label}</span>
    </div>
  )
}

function FeatureCard({ icon, title, description, color, border }) {
  return (
    <div className={`group bg-gradient-to-br ${color} border ${border} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
      <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="font-semibold text-gray-800 text-base mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}

function TestimonialCard({ name, role, avatar, quote, rating }) {
  return (
    <div className="bg-white rounded-2xl border border-yellow-200 shadow-md hover:shadow-lg p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4">
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-yellow-500 text-sm">★</span>
        ))}
      </div>
      <p className="text-gray-700 text-sm leading-relaxed italic">"{quote}"</p>
      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-100">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-200 to-green-200 flex items-center justify-center text-xl border border-yellow-300">
          {avatar}
        </div>
        <div>
          <p className="font-semibold text-gray-800 text-sm">{name}</p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function Home() {
  const [visible, setVisible] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToLearnMore = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="overflow-x-hidden">

      {/* ── HERO SECTION ─────────────────────────────────────────────────────── */}
     {/* ── HERO SECTION ─────────────────────────────────────────────────────── */}
<section
  ref={heroRef}
  className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
  style={{
    background: 'linear-gradient(135deg, #fef08a 0%, #bbf7d0 40%, #bae6fd 100%)',
  }}
>
  {/* ── BACKGROUND IMAGE LAYER ── */}
  {/* Place your background texture at: public/images/hero-bg.jpg */}
  

  {/* ── DECORATIVE BLOBS ── */}
  <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-300/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-300/40 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
  <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

  {/* ── MAIN HERO CONTENT ── */}
  <div
    className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full
      flex flex-col lg:flex-row items-center justify-between gap-12
      transition-all duration-1000 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
  >

    {/* LEFT — Text Content */}
    <div className="flex-1 text-center lg:text-left max-w-2xl">

      {/* Pill badge */}
      <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-yellow-300 rounded-full px-4 py-1.5 text-xs font-semibold text-yellow-800 shadow-md mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        🇮🇳 Empowering Indian Sustainable Creators
      </div>

      {/* Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5">
        Where{' '}
        <span className="bg-gradient-to-r from-yellow-600 to-amber-500 bg-clip-text text-transparent">
          Art
        </span>{' '}
        Meets{' '}
        <span className="bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
          Growth
        </span>
      </h1>

      {/* Subheadline */}
      <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8 font-medium">
        KalaMitra is your AI-powered digital partner — helping Indian artisans and
        sustainable creators list products, attract investors, and grow their craft online.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start items-center mb-10">
        <Button variant="primary" size="xl" to="/login" icon="🚀">
          Get Started Free
        </Button>
        <Button
          variant="secondary"
          size="xl"
          onClick={scrollToLearnMore}
          icon="👇"
          iconPosition="right"
        >
          Learn More
        </Button>
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap justify-center lg:justify-start gap-3 text-xs text-gray-600 font-medium">
        {[
          '✅ No credit card required',
          '✅ Free to start',
          '✅ Made for Indian creators',
        ].map((badge) => (
          <span
            key={badge}
            className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-yellow-200 shadow-sm"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>

    {/* RIGHT — Hero Image */}
    <div className="flex-1 flex justify-center lg:justify-end relative max-w-lg w-full">

      {/* Glowing ring behind image */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/40 to-green-300/40 rounded-3xl blur-2xl scale-105 pointer-events-none" />

      {/* Main hero image card */}
      {/* Place your artisan image at: public/images/hero-artisan.jpg */}
      <div className="relative z-10 w-full max-w-md">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80">
          <img
            src="/images/hero-artisan.jpg"
            alt="Indian artisan crafting handmade product"
            className="w-full h-[420px] object-cover"
            onError={(e) => {
              // Fallback placeholder if image not found
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          {/* Placeholder shown if image missing */}
          <div
            className="w-full h-[420px] bg-gradient-to-br from-yellow-100 via-green-100 to-blue-100 hidden items-center justify-center flex-col gap-4"
          >
            <span className="text-7xl">🎨</span>
            <p className="text-sm text-gray-500 font-medium text-center px-6">
              Add your artisan photo at<br />
              <code className="text-xs bg-white px-2 py-0.5 rounded text-green-700">
                public/images/hero-artisan.jpg
              </code>
            </p>
          </div>

          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />

          {/* Caption badge on image */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg border border-white/80">
              <p className="text-xs font-bold text-gray-800">🌿 Sustainable Craft of India</p>
              <p className="text-xs text-gray-500 mt-0.5">Handmade with love by Indian artisans</p>
            </div>
          </div>
        </div>

        {/* Floating stat card — top right */}
        <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl border border-yellow-100 px-4 py-3 z-20">
          <p className="text-xs text-gray-500 font-medium">Active Creators</p>
          <p className="text-xl font-bold text-green-600">12,000+</p>
          <div className="flex gap-0.5 mt-1">
            {['🧑‍🎨', '👩‍🎨', '👨‍🏭', '👩‍🦱'].map((e, i) => (
              <span key={i} className="text-sm">{e}</span>
            ))}
          </div>
        </div>

        {/* Floating stat card — bottom left */}
        <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl border border-green-100 px-4 py-3 z-20">
          <p className="text-xs text-gray-500 font-medium">Revenue Generated</p>
          <p className="text-xl font-bold text-yellow-600">₹4.2Cr+</p>
          <p className="text-xs text-green-600 font-semibold mt-0.5">↑ 38% this month</p>
        </div>

        {/* Decorative dots grid */}
        <div
          className="absolute -bottom-6 -right-6 w-24 h-24 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #16a34a 1.5px, transparent 1.5px)',
            backgroundSize: '10px 10px',
          }}
        />
      </div>
    </div>
  </div>

  {/* Scroll indicator */}
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
    <span className="text-xs text-gray-500 font-medium">Scroll</span>
    <span className="text-gray-400 text-lg">↓</span>
  </div>
</section>

      {/* ── STATS SECTION ────────────────────────────────────────────────────── */}
      <section
        className="py-16 border-y border-yellow-200"
        style={{ background: 'linear-gradient(135deg, #fde68a 0%, #d1fae5 50%, #bae6fd 100%)' }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ─────────────────────────────────────────────────── */}
      <section id="features" className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold text-green-700 bg-green-100 border border-green-300 rounded-full px-3 py-1 mb-3">
              Everything You Need
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Tools Built for Creators Like You
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto text-base">
              From listing optimization to investor pitches — KalaMitra handles the business side
              so you can focus on your craft.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #fef9c3 0%, #dcfce7 100%)' }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold text-yellow-800 bg-yellow-100 border border-yellow-300 rounded-full px-3 py-1 mb-3">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Start Selling in 4 Simple Steps
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              From signup to your first sale — KalaMitra makes it effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactSteps.map((item, index) => (
              <div key={item.step} className="relative flex flex-col items-center text-center group">
                {index < impactSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-0.5 bg-gradient-to-r from-yellow-400 to-green-400 z-0" />
                )}
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-lg border border-yellow-200 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <span className="text-xs font-bold text-green-600 mb-1">{item.step}</span>
                <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold text-blue-700 bg-blue-100 border border-blue-300 rounded-full px-3 py-1 mb-3">
              Creator Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Loved by Artisans Across India
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Real stories from real creators who transformed their craft into a business.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT SECTION ───────────────────────────────────────────────────── */}
      <section
        id="impact"
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #d1fae5 0%, #fef9c3 50%, #dbeafe 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-xs font-bold text-green-800 bg-green-100 border border-green-300 rounded-full px-3 py-1 mb-4">
            Our Mission
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Bridging Tradition with Opportunity
          </h2>
          <p className="text-gray-700 text-base leading-relaxed max-w-2xl mx-auto mb-10">
            India has over 7 million artisans and craft makers — yet most struggle to reach
            buyers beyond their village. KalaMitra exists to change that, one listing at a time.
            We believe sustainable craft is the future, and every creator deserves a digital partner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" to="/login" icon="🎨">
              Join as a Creator
            </Button>
            <Button variant="outline" size="lg" to="/guidance" icon="📖">
              Explore Guidance
            </Button>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ─────────────────────────────────────────────────── */}
      <section
        className="py-16"
        style={{
          background: 'linear-gradient(135deg, #d97706 0%, #16a34a 50%, #0284c7 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Ready to Grow Your Craft? 🌱
          </h2>
          <p className="text-white/90 text-base mb-8 font-medium">
            Join thousands of Indian creators already selling smarter with KalaMitra.
          </p>
          <Button
            variant="ghost"
            size="xl"
            to="/login"
            className="!bg-white !text-green-800 hover:!bg-yellow-50 shadow-xl font-bold"
            icon="✨"
          >
            Start for Free Today
          </Button>
        </div>
      </section>

    </div>
  )
}