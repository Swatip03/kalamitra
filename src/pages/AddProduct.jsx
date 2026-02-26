import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { listingAPI } from '../services/api'
import Button from '../components/Button'

// ─── Constants ─────────────────────────────────────────────────────────────────

const CATEGORIES = [
  'Handicraft',
  'Textile',
  'Pottery',
  'Jewellery',
  'Painting',
  'Woodwork',
  'Bamboo & Cane',
  'Leather Craft',
  'Metal Craft',
  'Embroidery',
  'Block Printing',
  'Other',
]

const INITIAL_FORM = {
  productName: '',
  description: '',
  price: '',
  category: '',
}

// ─── Reusable Field Wrapper ────────────────────────────────────────────────────

function FieldWrapper({ label, required, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs text-gray-400">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <span>⚠️</span> {error}
        </p>
      )}
    </div>
  )
}

// ─── Text Input ────────────────────────────────────────────────────────────────

function TextInput({ value, onChange, placeholder, error, icon, maxLength }) {
  return (
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          {icon}
        </span>
      )}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-3 rounded-xl border text-sm
          text-gray-800 placeholder-gray-400 bg-white transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
          ${error ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}`}
      />
      {maxLength && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-300 pointer-events-none">
          {value.length}/{maxLength}
        </span>
      )}
    </div>
  )
}

// ─── Image Upload Zone ─────────────────────────────────────────────────────────

function ImageUpload({ preview, onFile, onClear, error }) {
  const inputRef = useRef()
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) onFile(file)
  }

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (file) onFile(file)
  }

  return (
    <div>
      {preview ? (
        <div className="relative rounded-2xl overflow-hidden border-2 border-green-200 shadow-sm group">
          <img
            src={preview}
            alt="Product preview"
            className="w-full h-56 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="px-4 py-2 bg-white/90 text-gray-800 text-xs font-medium rounded-xl hover:bg-white transition"
            >
              ✏️ Change
            </button>
            <button
              type="button"
              onClick={onClear}
              className="px-4 py-2 bg-red-500/90 text-white text-xs font-medium rounded-xl hover:bg-red-500 transition"
            >
              🗑️ Remove
            </button>
          </div>
          <div className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow">
            ✓ Uploaded
          </div>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`h-56 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3
            cursor-pointer transition-all duration-200
            ${dragging
              ? 'border-green-400 bg-green-50 scale-[1.01]'
              : error
                ? 'border-red-300 bg-red-50 hover:border-red-400'
                : 'border-yellow-300 bg-gradient-to-br from-yellow-50 to-green-50 hover:border-green-400 hover:bg-green-50/50'
            }`}
        >
          <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-yellow-100 flex items-center justify-center text-3xl">
            {dragging ? '📂' : '🖼️'}
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">
              {dragging ? 'Drop your image here!' : 'Click or drag to upload'}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              PNG, JPG, WEBP up to 5MB
            </p>
          </div>
          <span className="text-xs text-green-600 font-medium bg-green-50 border border-green-200 px-3 py-1 rounded-full">
            Browse Files
          </span>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        className="hidden"
      />

      {error && (
        <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
          ⚠️ {error}
        </p>
      )}
    </div>
  )
}

// ─── Progress Steps ────────────────────────────────────────────────────────────

function ProgressSteps({ current }) {
  const steps = ['Product Info', 'Description', 'Pricing', 'Review']

  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((step, index) => {
        const stepNum = index + 1
        const done = stepNum < current
        const active = stepNum === current

        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                  ${done
                    ? 'bg-green-500 text-white shadow-md'
                    : active
                      ? 'bg-gradient-to-br from-yellow-400 to-green-400 text-white shadow-md scale-110'
                      : 'bg-gray-100 text-gray-400 border border-gray-200'
                  }`}
              >
                {done ? '✓' : stepNum}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block transition-colors ${
                  active ? 'text-green-700' : done ? 'text-green-500' : 'text-gray-400'
                }`}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-12 sm:w-20 h-0.5 mx-1 mb-4 transition-all duration-500 ${
                  done ? 'bg-green-400' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function AddProduct() {
  const navigate = useNavigate()
  const location = useLocation()
  const editProduct = location.state?.product || null

  const [form, setForm] = useState(INITIAL_FORM)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  // Pre-fill form if editing
  useEffect(() => {
    if (editProduct) {
      setForm({
        productName: editProduct.name || '',
        description: editProduct.description || '',
        price: String(editProduct.price || ''),
        category: editProduct.category || '',
      })
      if (editProduct.image) setImagePreview(editProduct.image)
    }
  }, [])

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleImage = (file) => {
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: 'Image must be under 5MB.' }))
      return
    }
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    setErrors((prev) => ({ ...prev, image: '' }))
  }

  const clearImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  const validate = () => {
    const newErrors = {}

    if (!form.productName.trim())
      newErrors.productName = 'Product name is required.'
    else if (form.productName.trim().length < 3)
      newErrors.productName = 'Name must be at least 3 characters.'

    if (!imageFile && !imagePreview)
      newErrors.image = 'Please upload a product image.'

    if (!form.description.trim())
      newErrors.description = 'Description is required.'
    else if (form.description.trim().length < 20)
      newErrors.description = 'Please write at least 20 characters.'

    if (!form.price)
      newErrors.price = 'Price is required.'
    else if (isNaN(form.price) || Number(form.price) <= 0)
      newErrors.price = 'Please enter a valid price greater than 0.'

    if (!form.category)
      newErrors.category = 'Please select a category.'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('productName', form.productName)
      formData.append('description', form.description)
      formData.append('price', form.price)
      formData.append('category', form.category)
      if (imageFile) formData.append('image', imageFile)

      // Uncomment to call real API:
      // const res = await listingAPI.generateListing(formData)
      // navigate('/listing-result', { state: { listing: res.data } })

      // Mock response
      await new Promise((res) => setTimeout(res, 2000))

      const mockListing = {
        productName: form.productName,
        category: form.category,
        originalPrice: form.price,
        imagePreview,
        optimizedTitle: `Premium ${form.productName} | Handcrafted ${form.category} | Authentic Indian Art`,
        improvedDescription: `Discover the timeless beauty of this exquisite ${form.productName}, a masterpiece of Indian ${form.category.toLowerCase()} craftsmanship. Each piece is meticulously handcrafted by skilled artisans, ensuring unmatched quality and cultural authenticity. Perfect as a home décor item or a thoughtful gift. Sourced sustainably and made with love.`,
        seoKeywords: [
          `handmade ${form.category.toLowerCase()}`,
          `Indian ${form.category.toLowerCase()}`,
          `authentic ${form.productName.toLowerCase()}`,
          'sustainable craft India',
          'artisan gift',
          'eco-friendly product',
        ],
        pricingRange: {
          min: Math.floor(Number(form.price) * 0.9),
          max: Math.floor(Number(form.price) * 1.3),
          suggested: Math.floor(Number(form.price) * 1.1),
        },
      }

      navigate('/listing-result', { state: { listing: mockListing } })
    } catch (err) {
      setErrors({ submit: 'Failed to generate listing. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  // ── Compute current step for progress ─────────────────────────────────────

  useEffect(() => {
    const filled = [
      form.productName,
      imagePreview,
      form.description,
      form.price && form.category,
    ]
    const count = filled.filter(Boolean).length
    setStep(Math.min(count + 1, 4))
  }, [form, imagePreview])

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-green-50 py-10 px-4">

      {/* Background blobs */}
      <div className="fixed top-0 right-0 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-72 h-72 bg-green-200/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto">

        {/* Page Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-yellow-200 rounded-full px-4 py-1.5 text-xs font-medium text-yellow-700 shadow-sm mb-3">
            {editProduct ? '✏️ Editing Product' : '➕ New Product'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
            {editProduct ? 'Update Your Product' : 'Add a New Product'}
          </h1>
          <p className="text-sm text-gray-400">
            Fill in the details and let KalaMitra AI generate an optimized listing for you.
          </p>
        </div>

        {/* Progress Steps */}
        <ProgressSteps current={step} />

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-yellow-100 overflow-hidden">

          {/* Card Header */}
          <div className="bg-gradient-to-r from-yellow-50 to-green-50 border-b border-yellow-100 px-8 py-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-yellow-100 flex items-center justify-center text-xl">
                🎨
              </div>
              <div>
                <h2 className="font-semibold text-gray-800 text-sm">
                  Product Details
                </h2>
                <p className="text-xs text-gray-400">
                  All fields marked <span className="text-red-400">*</span> are required
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6" noValidate>

            {/* Product Name */}
            <FieldWrapper
              label="Product Name"
              required
              error={errors.productName}
              hint="Use a clear, descriptive name (e.g. Madhubani Painting – Forest Scene)"
            >
              <TextInput
                value={form.productName}
                onChange={handleChange('productName')}
                placeholder="e.g. Rajasthani Blue Pottery Vase"
                error={errors.productName}
                icon="🏷️"
                maxLength={100}
              />
            </FieldWrapper>

            {/* Image Upload */}
            <FieldWrapper
              label="Product Image"
              required
              error={errors.image}
              hint="A clear, well-lit photo helps generate better AI listings"
            >
              <ImageUpload
                preview={imagePreview}
                onFile={handleImage}
                onClear={clearImage}
                error={errors.image}
              />
            </FieldWrapper>

            {/* Description */}
            <FieldWrapper
              label="Product Description"
              required
              error={errors.description}
              hint="Describe the material, technique, size, and cultural significance"
            >
              <div className="relative">
                <textarea
                  value={form.description}
                  onChange={handleChange('description')}
                  placeholder="e.g. Hand-painted on cotton cloth using natural vegetable dyes. Traditional Madhubani style from Mithila region of Bihar. Size: 12x18 inches."
                  rows={4}
                  maxLength={500}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-800
                    placeholder-gray-400 bg-white resize-none transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                    ${errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}`}
                />
                <span className="absolute bottom-3 right-3 text-xs text-gray-300 pointer-events-none">
                  {form.description.length}/500
                </span>
              </div>
            </FieldWrapper>

            {/* Price & Category Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Price */}
              <FieldWrapper
                label="Selling Price (₹)"
                required
                error={errors.price}
                hint="Enter your expected price in Indian Rupees"
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-sm pointer-events-none">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={form.price}
                    onChange={handleChange('price')}
                    placeholder="e.g. 1200"
                    min="1"
                    className={`w-full pl-8 pr-4 py-3 rounded-xl border text-sm text-gray-800
                      placeholder-gray-400 bg-white transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                      ${errors.price ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}`}
                  />
                </div>
              </FieldWrapper>

              {/* Category */}
              <FieldWrapper
                label="Category"
                required
                error={errors.category}
                hint="Choose the closest matching category"
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    🗂️
                  </span>
                  <select
                    value={form.category}
                    onChange={handleChange('category')}
                    className={`w-full pl-10 pr-8 py-3 rounded-xl border text-sm text-gray-800
                      bg-white appearance-none cursor-pointer transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent
                      ${errors.category ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-green-300'}
                      ${!form.category ? 'text-gray-400' : 'text-gray-800'}`}
                  >
                    <option value="" disabled>Select a category</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs">
                    ▼
                  </span>
                </div>
              </FieldWrapper>
            </div>

            {/* Submit Error */}
            {errors.submit && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                <span>❌</span>
                <span>{errors.submit}</span>
              </div>
            )}

            {/* AI Notice */}
            <div className="flex items-start gap-3 bg-gradient-to-r from-yellow-50 to-green-50 border border-yellow-200 rounded-2xl p-4">
              <span className="text-2xl shrink-0">🤖</span>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-0.5">
                  AI Will Optimize Your Listing
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Once submitted, KalaMitra AI will generate an optimized title, improved description,
                  SEO keywords, and suggested pricing range for Amazon & Flipkart.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/dashboard')}
                fullWidth
                icon="←"
              >
                Back to Dashboard
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
                icon="✨"
                iconPosition="right"
              >
                {loading ? 'Generating Listing...' : 'Generate AI Listing'}
              </Button>
            </div>
          </form>
        </div>

        <p className="text-center text-xs text-gray-300 mt-6">
          Your data is secure and never shared without your consent 🔒
        </p>
      </div>
    </div>
  )
}