import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/Button'

// ─── Mock Fallback Data ────────────────────────────────────────────────────────

const MOCK_LISTING = {
  productName: 'Rajasthani Blue Pottery Vase',
  category: 'Pottery',
  originalPrice: 850,
  imagePreview: null,
  optimizedTitle:
    'Premium Rajasthani Blue Pottery Vase | Handcrafted Indian Pottery | Authentic Jaipur Art',
  improvedDescription:
    'Discover the timeless beauty of this exquisite Rajasthani Blue Pottery Vase, a masterpiece of Indian pottery craftsmanship. Each piece is meticulously handcrafted by skilled artisans in Jaipur using traditional techniques passed down through generations. The striking cobalt blue glaze with intricate floral motifs makes this a stunning addition to any home décor. Made from quartz and glass powder, this eco-friendly vase is both durable and beautiful. Perfect as a gift or a statement piece for your living space.',
  seoKeywords: [
    'handmade pottery India',
    'Rajasthani blue pottery',
    'Jaipur art vase',
    'authentic Indian pottery',
    'sustainable craft India',
    'artisan home décor',
    'eco-friendly pottery',
    'traditional Indian gift',
  ],
  pricingRange: {
    min: 765,
    max: 1105,
    suggested: 935,
  },
}

// ─── Copy Button ───────────────────────────────────────────────────────────────

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
        transition-all duration-200 border
        ${copied
          ? 'bg-green-50 text-green-700 border-green-300'
          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
        }`}
    >
      {copied ? '✅' : '📋'} {copied ? 'Copied!' : label || 'Copy'}
    </button>
  )
}

// ─── Section Card ──────────────────────────────────────────────────────────────

function ResultCard({ icon, title, badge, badgeColor, children, action }) {
  return (
    <div className="bg-white rounded-2xl border border-yellow-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50 bg-gradient-to-r from-yellow-50/60 to-green-50/60">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white shadow-sm border border-yellow-100 flex items-center justify-center text-base">
            {icon}
          </div>
          <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
          {badge && (
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${badgeColor}`}>
              {badge}
            </span>
          )}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

// ─── Platform Copy Card ────────────────────────────────────────────────────────

function PlatformCard({ platform, icon, color, border, btnColor, title, description, keywords }) {
  const fullText = `Title: ${title}\n\nDescription: ${description}\n\nKeywords: ${keywords.join(', ')}`

  return (
    <div className={`bg-gradient-to-br ${color} border ${border} rounded-2xl p-5 flex flex-col gap-4`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <div>
            <p className="font-semibold text-gray-800 text-sm">{platform}</p>
            <p className="text-xs text-gray-500">Ready to paste listing</p>
          </div>
        </div>
        <span className="text-xs bg-white/80 text-gray-600 px-2 py-1 rounded-full border border-white shadow-sm">
          Optimized
        </span>
      </div>

      <div className="bg-white/70 rounded-xl p-3 border border-white/80">
        <p className="text-xs font-medium text-gray-600 mb-1">Title Preview</p>
        <p className="text-xs text-gray-700 leading-relaxed line-clamp-2">{title}</p>
      </div>

      <CopyButton text={fullText} label={`Copy for ${platform}`} />
    </div>
  )
}

// ─── Pricing Gauge ─────────────────────────────────────────────────────────────

function PricingGauge({ min, max, suggested, original }) {
  const range = max - min
  const suggestedPct = ((suggested - min) / range) * 100
  const originalPct = Math.min(Math.max(((original - min) / range) * 100, 0), 100)

  return (
    <div className="space-y-4">
      {/* Range bar */}
      <div className="relative h-3 bg-gradient-to-r from-yellow-100 via-green-200 to-green-400 rounded-full">
        {/* Suggested marker */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-green-500 border-2 border-white shadow-md z-10 transition-all"
          style={{ left: `${suggestedPct}%` }}
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm">
            Suggested
          </div>
        </div>
        {/* Original marker */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-yellow-400 border-2 border-white shadow z-10"
          style={{ left: `${originalPct}%` }}
        >
          <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm">
            Your Price
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between items-center pt-4">
        <div className="text-center">
          <p className="text-xs text-gray-400">Minimum</p>
          <p className="text-base font-bold text-gray-700">₹{min.toLocaleString('en-IN')}</p>
        </div>
        <div className="text-center bg-green-50 border border-green-200 rounded-xl px-4 py-2">
          <p className="text-xs text-green-600 font-medium">AI Suggested</p>
          <p className="text-xl font-bold text-green-700">₹{suggested.toLocaleString('en-IN')}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-400">Maximum</p>
          <p className="text-base font-bold text-gray-700">₹{max.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Insight */}
      <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-xl p-3 mt-1">
        <span className="text-base shrink-0">💡</span>
        <p className="text-xs text-blue-700 leading-relaxed">
          {suggested > original
            ? `You could price ₹${(suggested - original).toLocaleString('en-IN')} higher — your craft may be undervalued!`
            : suggested < original
              ? `Consider lowering to ₹${suggested.toLocaleString('en-IN')} for better market competitiveness.`
              : `Your pricing is spot on with our AI suggestion!`}
        </p>
      </div>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function ListingResult() {
  const location = useLocation()
  const navigate = useNavigate()
  const listing = location.state?.listing || MOCK_LISTING

  const [activeTab, setActiveTab] = useState('listing')

  const tabs = [
    { key: 'listing', label: 'AI Listing', icon: '✨' },
    { key: 'pricing', label: 'Pricing', icon: '💰' },
    { key: 'platforms', label: 'Platforms', icon: '🛍️' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50 py-10 px-4">

      {/* Background blobs */}
      <div className="fixed top-0 left-0 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-72 h-72 bg-green-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">

        {/* ── Page Header ───────────────────────────────────────────────────── */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-1.5 text-xs font-medium text-green-700 shadow-sm mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            ✨ AI Listing Generated Successfully
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
            Your Optimized Listing
          </h1>
          <p className="text-sm text-gray-400">
            Review, copy and paste directly to Amazon or Flipkart.
          </p>
        </div>

        {/* ── Product Summary Banner ─────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-yellow-100 shadow-sm p-5 mb-6 flex flex-col sm:flex-row items-center gap-4">
          {listing.imagePreview ? (
            <img
              src={listing.imagePreview}
              alt={listing.productName}
              className="w-20 h-20 rounded-xl object-cover border border-yellow-100 shadow-sm shrink-0"
            />
          ) : (
            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-yellow-100 to-green-100 border border-yellow-200 flex items-center justify-center text-3xl shrink-0">
              🎨
            </div>
          )}
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-1">
              <h2 className="font-bold text-gray-900 text-base">{listing.productName}</h2>
              <span className="text-xs bg-yellow-100 text-yellow-700 border border-yellow-200 px-2 py-0.5 rounded-full font-medium">
                {listing.category}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Original price: <span className="font-semibold text-gray-600">₹{Number(listing.originalPrice).toLocaleString('en-IN')}</span>
              {' · '}
              Suggested: <span className="font-semibold text-green-600">₹{listing.pricingRange?.suggested?.toLocaleString('en-IN')}</span>
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="secondary" size="sm" to="/add-product" icon="✏️">
              Edit Product
            </Button>
            <Button variant="primary" size="sm" to="/dashboard" icon="📦">
              Dashboard
            </Button>
          </div>
        </div>

        {/* ── Tabs ──────────────────────────────────────────────────────────── */}
        <div className="flex gap-1 bg-white border border-yellow-100 rounded-2xl p-1 shadow-sm mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200
                ${activeTab === tab.key
                  ? 'bg-gradient-to-r from-yellow-400 to-green-400 text-white shadow-md'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ── Tab Content ───────────────────────────────────────────────────── */}

        {/* LISTING TAB */}
        {activeTab === 'listing' && (
          <div className="space-y-5">

            {/* Optimized Title */}
            <ResultCard
              icon="📝"
              title="Optimized Title"
              badge="SEO Ready"
              badgeColor="bg-blue-50 text-blue-600 border-blue-200"
              action={<CopyButton text={listing.optimizedTitle} label="Copy Title" />}
            >
              <p className="text-sm text-gray-800 font-medium leading-relaxed bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                {listing.optimizedTitle}
              </p>
            </ResultCard>

            {/* Improved Description */}
            <ResultCard
              icon="📄"
              title="Improved Description"
              badge="AI Enhanced"
              badgeColor="bg-green-50 text-green-600 border-green-200"
              action={<CopyButton text={listing.improvedDescription} label="Copy Description" />}
            >
              <p className="text-sm text-gray-700 leading-relaxed">
                {listing.improvedDescription}
              </p>
            </ResultCard>

            {/* SEO Keywords */}
            <ResultCard
              icon="🔍"
              title="SEO Keywords"
              badge={`${listing.seoKeywords?.length} Keywords`}
              badgeColor="bg-yellow-50 text-yellow-700 border-yellow-200"
              action={
                <CopyButton
                  text={listing.seoKeywords?.join(', ')}
                  label="Copy All"
                />
              }
            >
              <div className="flex flex-wrap gap-2">
                {listing.seoKeywords?.map((kw, i) => (
                  <span
                    key={i}
                    className="group flex items-center gap-1.5 bg-gradient-to-r from-yellow-50 to-green-50 border border-yellow-200 text-gray-700 text-xs px-3 py-1.5 rounded-full font-medium hover:border-green-300 hover:shadow-sm transition-all duration-200 cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                    {kw}
                  </span>
                ))}
              </div>
            </ResultCard>
          </div>
        )}

        {/* PRICING TAB */}
        {activeTab === 'pricing' && (
          <div className="space-y-5">
            <ResultCard
              icon="💰"
              title="AI Suggested Pricing Range"
              badge="Market Analysis"
              badgeColor="bg-emerald-50 text-emerald-600 border-emerald-200"
            >
              <PricingGauge
                min={listing.pricingRange?.min}
                max={listing.pricingRange?.max}
                suggested={listing.pricingRange?.suggested}
                original={Number(listing.originalPrice)}
              />
            </ResultCard>

            {/* Pricing tips */}
            <ResultCard icon="📊" title="Pricing Tips for Indian Marketplaces">
              <div className="space-y-3">
                {[
                  {
                    icon: '🛒',
                    tip: 'Amazon charges 5–15% commission. Factor this into your price.',
                    color: 'bg-orange-50 border-orange-100',
                  },
                  {
                    icon: '🏪',
                    tip: 'Flipkart offers competitive fees for handcraft categories.',
                    color: 'bg-yellow-50 border-yellow-100',
                  },
                  {
                    icon: '📦',
                    tip: 'Include packaging and shipping costs in your base price.',
                    color: 'bg-blue-50 border-blue-100',
                  },
                  {
                    icon: '🌿',
                    tip: 'Sustainable and handmade products can command a 20–30% premium.',
                    color: 'bg-green-50 border-green-100',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 ${item.color} border rounded-xl p-3`}
                  >
                    <span className="text-lg shrink-0">{item.icon}</span>
                    <p className="text-xs text-gray-700 leading-relaxed">{item.tip}</p>
                  </div>
                ))}
              </div>
            </ResultCard>
          </div>
        )}

        {/* PLATFORMS TAB */}
        {activeTab === 'platforms' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PlatformCard
                platform="Amazon India"
                icon="🛒"
                color="from-orange-50 to-yellow-50"
                border="border-orange-200"
                title={listing.optimizedTitle}
                description={listing.improvedDescription}
                keywords={listing.seoKeywords || []}
              />
              <PlatformCard
                platform="Flipkart"
                icon="🏪"
                color="from-blue-50 to-cyan-50"
                border="border-blue-200"
                title={listing.optimizedTitle}
                description={listing.improvedDescription}
                keywords={listing.seoKeywords || []}
              />
            </div>

            {/* Platform links */}
            <ResultCard icon="🔗" title="Open Seller Portals">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  variant="primary"
                  size="md"
                  href="https://sellercentral.amazon.in"
                  icon="↗"
                  iconPosition="right"
                  fullWidth
                >
                  Amazon Seller Central
                </Button>
                <Button
                  variant="blue"
                  size="md"
                  href="https://seller.flipkart.com"
                  icon="↗"
                  iconPosition="right"
                  fullWidth
                >
                  Flipkart Seller Hub
                </Button>
              </div>
              <p className="text-xs text-gray-400 text-center mt-3">
                Need help listing? Check our{' '}
                <button
                  onClick={() => navigate('/guidance')}
                  className="text-green-600 hover:underline font-medium"
                >
                  Selling Guidance
                </button>{' '}
                page for step-by-step instructions.
              </p>
            </ResultCard>
          </div>
        )}

        {/* ── Bottom Actions ─────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Button
            variant="secondary"
            size="lg"
            to="/add-product"
            icon="➕"
            fullWidth
          >
            Add Another Product
          </Button>
          <Button
            variant="primary"
            size="lg"
            to="/investor-pitch"
            icon="📊"
            iconPosition="right"
            fullWidth
          >
            Generate Investor Pitch
          </Button>
        </div>

        <p className="text-center text-xs text-gray-300 mt-6">
          Listing powered by KalaMitra AI 🤖 · Results may vary based on market conditions
        </p>
      </div>
    </div>
  )
}