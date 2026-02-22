import { motion } from 'framer-motion'

const statusColors = {
  'Critically Endangered': 'bg-red-600 text-white',
  'Endangered': 'bg-red-500 text-white',
  'Vulnerable': 'bg-amber-600 text-white',
  'Near Threatened': 'bg-amber-400 text-earth-900',
  'Least Concern': 'bg-forest-500 text-white',
}

export default function WildlifeCard({ animal }) {
  const { name, scientificName, image, description, conservationStatus } = animal

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white rounded-lg p-4 shadow-sm flex gap-4 items-start"
    >
      {/* Circular image */}
      <div className="shrink-0">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-20 h-20 rounded-full object-cover border-2 border-forest-100"
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <h4 className="font-heading font-bold text-forest-900 text-base leading-tight">
          {name}
        </h4>
        <p className="text-earth-500 text-xs italic mt-0.5">
          {scientificName}
        </p>
        <p className="text-earth-600 text-sm mt-1.5 line-clamp-2 leading-relaxed">
          {description}
        </p>
        {conservationStatus && (
          <span
            className={`inline-block mt-2 px-2 py-0.5 text-xs font-semibold rounded-full ${statusColors[conservationStatus] || 'bg-earth-200 text-earth-700'}`}
          >
            {conservationStatus}
          </span>
        )}
      </div>
    </motion.div>
  )
}
