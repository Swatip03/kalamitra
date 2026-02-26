import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'

// ─── Data ──────────────────────────────────────────────────────────────────────

const AMAZON_STEPS = [
  {
    step: '01',
    icon: '👤',
    title: 'Create Seller Account',
    description:
      'Visit sellercentral.amazon.in and click "Start Selling". Register using your mobile number or email. Choose between Individual or Professional seller plan.',
    tips: [
      'Individual plan is free — best for beginners',
      'Professional plan costs ₹499/month but offers more features',
      'Use a dedicated business email for your seller account',
    ],
    link: 'https://sellercentral.amazon.in',
    linkLabel: 'Open Amazon Seller Central',
    color: 'from-orange-50 to-yellow-50',
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-orange-700 border-orange-200',
    dot: 'bg-orange-400',
  },
  {
    step: '02',
    icon: '📋',
    title: 'Complete KYC Verification',
    description:
      'Submit your identity documents to verify your account. Amazon requires a valid government ID, bank account details, and GST number (if applicable).',
    tips: [
      'Aadhaar Card or PAN Card accepted as identity proof',
      'GST registration required only if annual turnover exceeds ₹40L',
      'Bank account must be in your name or business name',
    ],
    link: 'https://sellercentral.amazon.in',
    linkLabel: 'Complete Verification',
    color: 'from-yellow-50 to-amber-50',
    border: 'border-yellow-200',
    badge: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    dot: 'bg-yellow-400',
  },
  {
    step: '03',
    icon: '📦',
    title: 'Add Your Product Listing',
    description:
      'Go to Inventory → Add a Product. Use the AI-optimized title and description from KalaMitra. Upload high-quality photos — minimum 6 images recommended.',
    tips: [
      'Use KalaMitra\'s generated title and description',
      'Add at least 6 product photos with white background',
      'Fill in all attributes — size, material, color, origin',
    ],
    link: '/add-product',
    linkLabel: 'Generate Listing with KalaMitra',
    isInternal: true,
    color: 'from-green-50 to-emerald-50',
    border: 'border-green-200',
    badge: 'bg-green-100 text-green-700 border-green-200',
    dot: 'bg-green-400',
  },
  {
    step: '04',
    icon: '💰',
    title: 'Set Pricing & Shipping',
    description:
      'Price your product competitively using KalaMitra\'s suggested price range. Choose between Amazon Easy Ship, Self-Ship, or Fulfilled by Amazon (FBA).',
    tips: [
      'Easy Ship is recommended for beginners — Amazon picks up from you',
      'FBA gives Prime badge which increases sales by 30–40%',
      'Account for Amazon\'s referral fee (5–15%) in your pricing',
    ],
    link: 'https://sellercentral.amazon.in',
    linkLabel: 'Manage Pricing',
    color: 'from-blue-50 to-cyan-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700 border-blue-200',
    dot: 'bg-blue-400',
  },
]

const FLIPKART_STEPS = [
  {
    step: '01',
    icon: '🏪',
    title: 'Register on Flipkart Seller Hub',
    description:
      'Go to seller.flipkart.com and click "Start Selling". Enter your email, mobile number, and pick-up address to create your seller account.',
    tips: [
      'Registration is completely free on Flipkart',
      'You need a valid mobile number linked to your bank account',
      'Use your business name as the display name',
    ],
    link: 'https://seller.flipkart.com',
    linkLabel: 'Open Flipkart Seller Hub',
    color: 'from-blue-50 to-indigo-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700 border-blue-200',
    dot: 'bg-blue-500',
  },
  {
    step: '02',
    icon: '📄',
    title: 'Submit Required Documents',
    description:
      'Upload your business documents for verification. Flipkart requires bank account details, ID proof, and address proof to activate your seller account.',
    tips: [
      'PAN Card is mandatory for all sellers',
      'Bank account must support NEFT/RTGS transactions',
      'GST is optional for sellers below ₹40L annual turnover',
    ],
    link: 'https://seller.flipkart.com',
    linkLabel: 'Submit Documents',
    color: 'from-indigo-50 to-purple-50',
    border: 'border-indigo-200',
    badge: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-400',
  },
  {
    step: '03',
    icon: '🖼️',
    title: 'Add Your Product',
    description:
      'Navigate to My Listings → Add New Listing. Paste your KalaMitra-generated title and description. Upload product images and fill in specifications.',
    tips: [
      'Flipkart requires minimum 4 product images',
      'Images must be at least 500x500 pixels',
      'Use KalaMitra SEO keywords in bullet points',
    ],
    link: '/add-product',
    linkLabel: 'Generate Listing with KalaMitra',
    isInternal: true,
    color: 'from-cyan-50 to-blue-50',
    border: 'border-cyan-200',
    badge: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    dot: 'bg-cyan-400',
  },
  {
    step: '04',
    icon: '🚀',
    title: 'Start Selling',
    description:
      'Set your price, configure packaging details, and go live. Flipkart will display your product to millions of buyers. Track orders from your Seller Dashboard.',
    tips: [
      'Enable Flipkart Assured for better visibility',
      'Respond to customer queries within 24 hours',
      'Maintain 4+ star ratings for boosted listing rank',
    ],
    link: 'https://seller.flipkart.com',
    linkLabel: 'Go to Seller Dashboard',
    color: 'from-green-50 to-teal-50',
    border: 'border-green-200',
    badge: 'bg-green-100 text-green-700 border-green-200',
    dot: 'bg-green-400',
  },
]

const QUICK_TIPS = [
  { icon: '📸', title: 'Great Photos Sell', desc: 'Use natural light, white background, multiple angles. Good images can increase conversion by 40%.', color: 'from-yellow-50 to-yellow-100/50', border: 'border-yellow-200' },
  { icon: '⭐', title: 'Collect Reviews', desc: 'Politely ask buyers to leave reviews. 10+ reviews dramatically improve your listing rank.', color: 'from-green-50 to-green-100/50', border: 'border-green-200' },
  { icon: '📦', title: 'Pack Carefully', desc: 'Wrap handcraft items with bubble wrap and sturdy boxes. Damaged delivery = bad reviews.', color: 'from-blue-50 to-blue-100/50', border: 'border-blue-200' },
  { icon: '🏷️', title: 'Keyword Rich Titles', desc: 'Include material, technique, size and occasion in your title for maximum search visibility.', color: 'from-pink-50 to-pink-100/50', border: 'border-pink-200' },
  { icon: '📅', title: 'Festival Seasons', desc: 'Indian festivals like Diwali, Pongal, Navratri drive 3–5x sales. Plan inventory in advance.', color: 'from-orange-50 to-orange-100/50', border: 'border-orange-200' },
  { icon: '💬', title: 'Reply Fast', desc: 'Answer customer questions within 2 hours. Fast response time improves seller metrics significantly.', color: 'from-purple-50 to-purple-100/50', border: 'border-purple-200' },
]

// ─── Step Card ─────────────────────────────────────────────────────────────────

function StepCard({ step, icon, title, description, tips, link, linkLabel, isInternal, color, border, badge, dot, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className={`group bg-gradient-to-br ${color} border ${border} rounded-2xl overflow-hidden
        hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5`}
    >
      {/* Header */}
      <div className="flex items-start gap-4 p-5">
        {/* Step number + icon */}
        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-white/80 shadow-sm border border-white/60 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${badge}`}>
            {step}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 text-base mb-1.5 leading-tight">{title}</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>

      {/* Tips (collapsible) */}
      <div className="px-5 pb-1">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors py-1"
        >
          <span className={`transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}>
            ▶
          </span>
          {expanded ? 'Hide tips' : `Show ${tips.length} pro tips`}
        </button>

        {expanded && (
          <ul className="mt-2 mb-3 space-y-2">
            {tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className={`w-1.5 h-1.5 rounded-full ${dot} shrink-0 mt-1.5`} />
                <span className="text-xs text-gray-600 leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action Link */}
      <div className="px-5 pb-5 pt-2">
        {isInternal ? (
          <Link
            to={link}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 hover:text-green-800 bg-white/80 hover:bg-white border border-green-200 hover:border-green-300 px-3 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow"
          >
            ✨ {linkLabel} →
          </Link>
        ) : (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-800 bg-white/80 hover:bg-white border border-white hover:border-gray-200 px-3 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow"
          >
            ↗ {linkLabel}
          </a>
        )}
      </div>
    </div>
  )
}

// ─── Platform Section ──────────────────────────────────────────────────────────

function PlatformSection({ id, platform, tagline, icon, steps, accentColor, headerGradient }) {
  return (
    <section id={id} className="mb-16">
      {/* Platform Header */}
      <div className={`bg-gradient-to-r ${headerGradient} rounded-3xl p-6 sm:p-8 mb-8 border border-white/60 shadow-sm`}>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl border border-white/80 shrink-0">
            {icon}
          </div>
          <div className="text-center sm:text-left">
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-1">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                How to Sell on {platform}
              </h2>
              <span className={`text-xs font-medium ${accentColor} px-2.5 py-1 rounded-full border`}>
                Step-by-Step Guide
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xl">{tagline}</p>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center gap-2 mt-6 flex-wrap">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-white/70 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/80 shadow-sm">
                <span className="text-sm">{s.icon}</span>
                <span className="text-xs font-medium text-gray-700 hidden sm:inline">{s.title}</span>
                <span className="text-xs font-bold text-gray-500">{s.step}</span>
              </div>
              {i < steps.length - 1 && (
                <span className="text-gray-300 text-xs">→</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {steps.map((step, index) => (
          <StepCard key={step.step} {...step} index={index} />
        ))}
      </div>
    </section>
  )
}

// ─── Quick Tip Card ────────────────────────────────────────────────────────────

function QuickTipCard({ icon, title, desc, color, border }) {
  return (
    <div className={`bg-gradient-to-br ${color} border ${border} rounded-2xl p-5 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5`}>
      <div className="w-10 h-10 rounded-xl bg-white/80 shadow-sm flex items-center justify-center text-xl mb-3 border border-white/60">
        {icon}
      </div>
      <h4 className="font-semibold text-gray-800 text-sm mb-1">{title}</h4>
      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function Guidance() {
  const [activeTab, setActiveTab] = useState('amazon')

  const tabs = [
    { key: 'amazon', label: 'Amazon India', icon: '🛒', color: 'text-orange-600' },
    { key: 'flipkart', label: 'Flipkart', icon: '🏪', color: 'text-blue-600' },
    { key: 'tips', label: 'Pro Tips', icon: '💡', color: 'text-yellow-600' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-blue-50 py-10 px-4">

      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-orange-100/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">

        {/* ── Page Header ───────────────────────────────────────────────────── */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-yellow-200 rounded-full px-4 py-1.5 text-xs font-medium text-yellow-700 shadow-sm mb-3">
            🛍️ Selling Guidance
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Start Selling Your Craft Online
          </h1>
          <p className="text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
            Complete step-by-step guides to list and sell your handcrafted products
            on India's largest marketplaces — Amazon and Flipkart.
          </p>
        </div>

        {/* ── Tab Navigation ─────────────────────────────────────────────────── */}
        <div className="flex gap-1 bg-white border border-yellow-100 rounded-2xl p-1 shadow-sm mb-10 max-w-md mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl text-sm font-medium transition-all duration-200
                ${activeTab === tab.key
                  ? 'bg-gradient-to-r from-yellow-400 to-green-400 text-white shadow-md'
                  : `text-gray-500 hover:bg-gray-50 hover:${tab.color}`
                }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ── Amazon Tab ────────────────────────────────────────────────────── */}
        {activeTab === 'amazon' && (
          <PlatformSection
            id="amazon"
            platform="Amazon India"
            icon="🛒"
            tagline="Amazon India has 300M+ customers. Follow these 4 steps to list your craft and start receiving orders within 24–48 hours of going live."
            steps={AMAZON_STEPS}
            accentColor="bg-orange-100 text-orange-700 border-orange-200"
            headerGradient="from-orange-50 via-yellow-50 to-amber-50"
          />
        )}

        {/* ── Flipkart Tab ───────────────────────────────────────────────────── */}
        {activeTab === 'flipkart' && (
          <PlatformSection
            id="flipkart"
            platform="Flipkart"
            icon="🏪"
            tagline="Flipkart's Seller Hub gives you access to 450M+ registered users. Complete these 4 steps to go live and reach buyers across India."
            steps={FLIPKART_STEPS}
            accentColor="bg-blue-100 text-blue-700 border-blue-200"
            headerGradient="from-blue-50 via-indigo-50 to-cyan-50"
          />
        )}

        {/* ── Pro Tips Tab ───────────────────────────────────────────────────── */}
        {activeTab === 'tips' && (
          <section>
            <div className="bg-gradient-to-r from-yellow-50 via-green-50 to-blue-50 rounded-3xl p-6 sm:p-8 mb-8 border border-yellow-100 shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-2xl border border-yellow-100">
                  💡
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-0.5">
                    Pro Tips for Indian Sellers
                  </h2>
                  <p className="text-sm text-gray-500">
                    Battle-tested advice to boost your sales and grow your craft business online.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {QUICK_TIPS.map((tip) => (
                <QuickTipCard key={tip.title} {...tip} />
              ))}
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-2xl border border-yellow-100 shadow-sm overflow-hidden mb-8">
              <div className="bg-gradient-to-r from-yellow-50 to-green-50 px-6 py-4 border-b border-yellow-100">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  ⚖️ Amazon vs Flipkart — Quick Comparison
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Feature</th>
                      <th className="text-center px-6 py-3 text-xs font-semibold text-orange-600 uppercase tracking-wide">🛒 Amazon</th>
                      <th className="text-center px-6 py-3 text-xs font-semibold text-blue-600 uppercase tracking-wide">🏪 Flipkart</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      ['Registration Fee', 'Free', 'Free'],
                      ['Monthly Fee', '₹499 (Professional)', 'Free'],
                      ['Commission', '5–15%', '5–12%'],
                      ['Shipping Support', 'Easy Ship / FBA', 'Flipkart Delivery'],
                      ['Prime Badge', '✅ Available', '✅ Flipkart Assured'],
                      ['International Reach', '✅ Global Export', '🇮🇳 India Only'],
                      ['Best For', 'Premium & Export', 'Volume & Regional'],
                    ].map(([feature, amazon, flipkart], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                        <td className="px-6 py-3.5 text-sm font-medium text-gray-700">{feature}</td>
                        <td className="px-6 py-3.5 text-sm text-center text-gray-600">{amazon}</td>
                        <td className="px-6 py-3.5 text-sm text-center text-gray-600">{flipkart}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ── CTA Banner ────────────────────────────────────────────────────── */}
        <div className="bg-gradient-to-r from-yellow-400 via-green-400 to-blue-400 rounded-3xl p-0.5 shadow-xl mt-4">
          <div className="bg-white rounded-[22px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                Ready to List Your Product? 🎨
              </h3>
              <p className="text-sm text-gray-500">
                Use KalaMitra AI to generate an optimized listing in seconds —
                then paste it directly to Amazon or Flipkart.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Button variant="secondary" size="md" to="/dashboard" icon="📦">
                Dashboard
              </Button>
              <Button variant="primary" size="md" to="/add-product" icon="✨">
                Generate Listing
              </Button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-300 mt-8 pb-4">
          Information updated for 2024 · Always verify latest fees on platform websites 🔒
        </p>
      </div>
    </div>
  )
}