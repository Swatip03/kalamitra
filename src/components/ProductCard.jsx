import { Link } from 'react-router-dom'
import Button from './Button'

const categoryColors = {
  Handicraft: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Textile: 'bg-blue-100 text-blue-700 border-blue-200',
  Pottery: 'bg-orange-100 text-orange-700 border-orange-200',
  Jewellery: 'bg-pink-100 text-pink-700 border-pink-200',
  Painting: 'bg-purple-100 text-purple-700 border-purple-200',
  Woodwork: 'bg-amber-100 text-amber-700 border-amber-200',
  Other: 'bg-green-100 text-green-700 border-green-200',
}

const statusConfig = {
  listed: { label: 'Listed', dot: 'bg-green-400', text: 'text-green-600' },
  draft: { label: 'Draft', dot: 'bg-yellow-400', text: 'text-yellow-600' },
  pending: { label: 'Pending', dot: 'bg-blue-400', text: 'text-blue-600' },
}

export default function ProductCard({
  product = {},
  onEdit,
  onDelete,
  showActions = true,
}) {
  const {
    id,
    name = 'Unnamed Product',
    image = null,
    description = 'No description provided.',
    price = 0,
    category = 'Other',
    status = 'draft',
  } = product

  const categoryStyle =
    categoryColors[category] || categoryColors['Other']
  const statusInfo = statusConfig[status] || statusConfig['draft']

  return (
    <div className="group bg-white rounded-2xl border border-yellow-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col">
      
      {/* Image Area */}
      <div className="relative h-44 bg-gradient-to-br from-yellow-50 via-green-50 to-blue-50 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <div className="w-14 h-14 rounded-2xl bg-white/70 border border-yellow-100 shadow-sm flex items-center justify-center text-3xl">
              🎨
            </div>
            <span className="text-xs text-gray-400">No image uploaded</span>
          </div>
        )}

        {/* Category Badge */}
        <span
          className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border ${categoryStyle}`}
        >
          {category}
        </span>

        {/* Status Indicator */}
        <span className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-medium shadow-sm border border-white">
          <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot} animate-pulse`} />
          <span className={statusInfo.text}>{statusInfo.label}</span>
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-800 text-base leading-tight mb-1 line-clamp-1 group-hover:text-green-700 transition-colors">
          {name}
        </h3>

        <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-3">
          {description}
        </p>

        {/* Price Row */}
        <div className="flex items-center justify-between mb-4 mt-auto">
          <div>
            <span className="text-xs text-gray-400 block">Price</span>
            <span className="text-lg font-bold text-green-700">
              ₹{Number(price).toLocaleString('en-IN')}
            </span>
          </div>
          <Link
            to="/listing-result"
            state={{ product }}
            className="text-xs text-blue-500 hover:text-blue-700 font-medium underline underline-offset-2 transition-colors"
          >
            View Listing →
          </Link>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2 pt-3 border-t border-gray-50">
            <Button
              variant="secondary"
              size="sm"
              icon="✏️"
              fullWidth
              onClick={() => onEdit && onEdit(product)}
            >
              Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              icon="🗑️"
              fullWidth
              onClick={() => onDelete && onDelete(id)}
            >
              Delete
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}