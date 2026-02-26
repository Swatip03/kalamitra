import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { productAPI, getStoredUser, isAuthenticated, clearAuthSession } from '../services/api'
import ProductCard from '../components/ProductCard'
import Button from '../components/Button'

// ─── Mock Data ─────────────────────────────────────────────────────────────────

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Madhubani Painting – Forest Scene',
    description: 'Hand-painted Madhubani art on handmade paper using natural colors depicting a serene forest.',
    price: 1200,
    category: 'Painting',
    status: 'listed',
    image: null,
  },
  {
    id: 2,
    name: 'Rajasthani Blue Pottery Vase',
    description: 'Traditional blue pottery vase crafted by local artisans in Jaipur using age-old techniques.',
    price: 850,
    category: 'Pottery',
    status: 'draft',
    image: null,
  },
  {
    id: 3,
    name: 'Handwoven Banarasi Dupatta',
    description: 'Pure silk dupatta with zari work, handwoven by weavers from Varanasi.',
    price: 2400,
    category: 'Textile',
    status: 'listed',
    image: null,
  },
  {
    id: 4,
    name: 'Tribal Silver Necklace',
    description: 'Authentic tribal silver necklace from Odisha, handcrafted with traditional motifs.',
    price: 1800,
    category: 'Jewellery',
    status: 'pending',
    image: null,
  },
]

// ─── Stat Card ─────────────────────────────────────────────────────────────────

function DashboardStat({ icon, label, value, sub, color }) {
  return (
    <div className={`bg-white rounded-2xl border ${color} p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5`}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-50 to-green-50 border border-yellow-100 flex items-center justify-center text-xl shadow-sm">
          {icon}
        </div>
        {sub && (
          <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
            {sub}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-400 mt-0.5">{label}</p>
    </div>
  )
}

// ─── Quick Action Card ─────────────────────────────────────────────────────────

function QuickAction({ icon, title, description, to, color, btnLabel, btnVariant }) {
  return (
    <div className={`group bg-gradient-to-br ${color} rounded-2xl p-5 border border-white/60 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col gap-3`}>
      <div className="w-12 h-12 rounded-xl bg-white/80 shadow-sm flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800 text-sm mb-1">{title}</h3>
        <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
      </div>
      <Button variant={btnVariant || 'primary'} size="sm" to={to} fullWidth>
        {btnLabel}
      </Button>
    </div>
  )
}

// ─── Empty State ───────────────────────────────────────────────────────────────

function EmptyProducts() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-100 to-green-100 border border-yellow-200 flex items-center justify-center text-4xl mb-4 shadow-sm">
        🎨
      </div>
      <h3 className="font-semibold text-gray-700 text-lg mb-1">No products yet</h3>
      <p className="text-sm text-gray-400 max-w-xs mb-6">
        Add your first product and let KalaMitra generate an optimized listing for you!
      </p>
      <Button variant="primary" size="md" to="/add-product" icon="➕">
        Add Your First Product
      </Button>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function Dashboard() {
  const navigate = useNavigate()
  const user = getStoredUser() || { name: 'Creator' }

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState(null)
  const [filter, setFilter] = useState('all')

  const quickActions = [
    {
      icon: '➕',
      title: 'Add New Product',
      description: 'Upload a product and get an AI-optimized listing instantly.',
      to: '/add-product',
      color: 'from-yellow-100 to-yellow-50',
      btnLabel: 'Add Product',
      btnVariant: 'outline',
    },
    {
      icon: '📊',
      title: 'Generate Investor Pitch',
      description: 'Create a compelling business pitch to attract investors.',
      to: '/investor-pitch',
      color: 'from-green-100 to-green-50',
      btnLabel: 'Generate Pitch',
      btnVariant: 'secondary',
    },
    {
      icon: '🛍️',
      title: 'Selling Guidance',
      description: 'Step-by-step guide to sell on Amazon & Flipkart.',
      to: '/guidance',
      color: 'from-blue-100 to-blue-50',
      btnLabel: 'View Guide',
      btnVariant: 'blue',
    },
  ]

  // ── Load products ──────────────────────────────────────────────────────────

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)
      try {
        // Uncomment below to use real API:
        // const res = await productAPI.getAll()
        // setProducts(res.data.products || [])

        // Mock delay to simulate API call
        await new Promise((res) => setTimeout(res, 900))
        setProducts(MOCK_PRODUCTS)
      } catch (err) {
        console.error('Failed to load products:', err)
        setProducts(MOCK_PRODUCTS)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  // ── Delete product ─────────────────────────────────────────────────────────

  const handleDelete = async (id) => {
    setDeleteId(id)
    try {
      // await productAPI.delete(id)
      await new Promise((res) => setTimeout(res, 400))
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      console.error('Failed to delete product:', err)
    } finally {
      setDeleteId(null)
    }
  }

  const handleEdit = (product) => {
    navigate('/add-product', { state: { product } })
  }

  const handleLogout = () => {
    clearAuthSession()
    navigate('/login')
  }

  // ── Filter ─────────────────────────────────────────────────────────────────

  const filteredProducts =
    filter === 'all' ? products : products.filter((p) => p.status === filter)

  const counts = {
    all: products.length,
    listed: products.filter((p) => p.status === 'listed').length,
    draft: products.filter((p) => p.status === 'draft').length,
    pending: products.filter((p) => p.status === 'pending').length,
  }

  const totalRevenue = products
    .filter((p) => p.status === 'listed')
    .reduce((sum, p) => sum + Number(p.price), 0)

  const filterTabs = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'listed', label: 'Listed', count: counts.listed },
    { key: 'draft', label: 'Draft', count: counts.draft },
    { key: 'pending', label: 'Pending', count: counts.pending },
  ]

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── Header ────────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-green-400 flex items-center justify-center text-lg shadow-md">
                🧑‍🎨
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Welcome back, {user.name?.split(' ')[0]}! 👋
                </h1>
                <p className="text-xs text-gray-400">
                  Here's your KalaMitra dashboard
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="primary" size="sm" to="/add-product" icon="➕">
              New Product
            </Button>
            <button
              onClick={handleLogout}
              className="px-3 py-2 text-xs font-medium text-gray-500 border border-gray-200 rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-200"
            >
              Logout
            </button>
          </div>
        </div>

        {/* ── Stats Row ─────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <DashboardStat
            icon="📦"
            label="Total Products"
            value={products.length}
            color="border-yellow-200"
          />
          <DashboardStat
            icon="✅"
            label="Listed Products"
            value={counts.listed}
            sub="Active"
            color="border-green-200"
          />
          <DashboardStat
            icon="⏳"
            label="Pending Review"
            value={counts.pending}
            color="border-blue-200"
          />
          <DashboardStat
            icon="💰"
            label="Listed Value"
            value={`₹${totalRevenue.toLocaleString('en-IN')}`}
            sub="Live"
            color="border-emerald-200"
          />
        </div>

        {/* ── Quick Actions ──────────────────────────────────────────────────── */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {quickActions.map((action) => (
              <QuickAction key={action.title} {...action} />
            ))}
          </div>
        </div>

        {/* ── Products Section ───────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl border border-yellow-100 shadow-sm overflow-hidden">

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 pt-6 pb-4 border-b border-gray-50">
            <div>
              <h2 className="text-base font-bold text-gray-900">Your Products</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {products.length} product{products.length !== 1 ? 's' : ''} in your catalog
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
                    ${filter === tab.key
                      ? 'bg-white text-green-700 shadow-sm border border-green-100'
                      : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  {tab.label}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full font-semibold
                      ${filter === tab.key ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="p-6">
            {loading ? (
              // Skeleton Loader
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                    <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-50" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-100 rounded-lg w-3/4" />
                      <div className="h-3 bg-gray-100 rounded-lg w-full" />
                      <div className="h-3 bg-gray-100 rounded-lg w-2/3" />
                      <div className="flex gap-2 pt-2">
                        <div className="h-8 bg-gray-100 rounded-xl flex-1" />
                        <div className="h-8 bg-gray-100 rounded-xl flex-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <EmptyProducts />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`transition-opacity duration-300 ${
                      deleteId === product.id ? 'opacity-40 pointer-events-none' : 'opacity-100'
                    }`}
                  >
                    <ProductCard
                      product={product}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Footer note ───────────────────────────────────────────────────── */}
        <p className="text-center text-xs text-gray-300 mt-8">
          KalaMitra • Bridging Tradition with Opportunity 🌿
        </p>
      </div>
    </div>
  )
}