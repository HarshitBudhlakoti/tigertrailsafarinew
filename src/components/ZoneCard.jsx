import { motion } from 'framer-motion'
import { MapPin, Calendar, Binoculars, Target } from 'lucide-react'
import { Link } from 'react-router-dom'

const sightingColor = {
  High: 'bg-forest-500 text-white',
  Medium: 'bg-amber-500 text-white',
  Low: 'bg-earth-500 text-white',
}

export default function ZoneCard({ zone }) {
  const {
    name,
    image,
    tagline,
    openMonths,
    safariType,
    bestFor,
    keyWildlife,
    tigerSightingChance,
    slug,
  } = zone

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-white rounded-xl shadow-md card-hover overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${sightingColor[tigerSightingChance] || 'bg-earth-500 text-white'}`}
        >
          <Target className="w-3 h-3 inline-block mr-1 -mt-0.5" />
          {tigerSightingChance} Tiger Sighting
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading text-xl font-bold text-forest-900">
          {name}
        </h3>
        <p className="text-earth-600 text-sm mt-1 leading-relaxed">
          {tagline}
        </p>

        {/* Info chips */}
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-forest-50 text-forest-700 text-xs font-medium rounded-full">
            <Calendar className="w-3 h-3" />
            {openMonths}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-full">
            <Binoculars className="w-3 h-3" />
            {safariType.replace(/\s*\(.*\)/, '')}
          </span>
        </div>

        {/* Best For */}
        <div className="mt-4">
          <p className="text-xs font-semibold text-earth-700 uppercase tracking-wide mb-1">
            Best For
          </p>
          <p className="text-sm text-earth-600">{bestFor}</p>
        </div>

        {/* Key Wildlife pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {keyWildlife.slice(0, 5).map((animal) => (
            <span
              key={animal}
              className="px-2 py-0.5 bg-cream text-earth-700 text-xs rounded-full border border-earth-200"
            >
              {animal}
            </span>
          ))}
          {keyWildlife.length > 5 && (
            <span className="px-2 py-0.5 text-earth-500 text-xs">
              +{keyWildlife.length - 5} more
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-5">
          <Link
            to={`/safari-zones/${slug}`}
            className="inline-flex items-center justify-center w-full px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-lg transition-colors duration-200"
          >
            Explore Zone
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
