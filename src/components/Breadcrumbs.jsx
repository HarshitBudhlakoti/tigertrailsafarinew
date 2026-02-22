import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-cream-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1

            return (
              <li key={index} className="flex items-center gap-1.5">
                {/* Separator */}
                {index > 0 && (
                  <ChevronRight className="w-4 h-4 text-earth-400 flex-shrink-0" />
                )}

                {/* Link or Current Page */}
                {isLast || !item.path ? (
                  <span className="font-semibold text-forest-900">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.path}
                    className="text-earth-500 hover:text-forest-700 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
