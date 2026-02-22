import { motion } from 'framer-motion'
import { Clock, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ActivityCard({ activity }) {
  const { name, image, duration, bestSeason, description, slug } = activity

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-white rounded-xl shadow-md card-hover overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading text-lg font-bold text-forest-900">
          {name}
        </h3>

        {/* Info line */}
        <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-earth-600">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-4 h-4 text-amber-600" />
            {duration}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-4 h-4 text-forest-500" />
            {bestSeason}
          </span>
        </div>

        {/* Description */}
        <p className="text-earth-600 text-sm mt-3 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* CTA */}
        <div className="mt-auto pt-5">
          <Link
            to={`/contact`}
            className="inline-flex items-center justify-center w-full px-5 py-2.5 border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white text-sm font-semibold rounded-lg transition-colors duration-200"
          >
            Contact for Details
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
