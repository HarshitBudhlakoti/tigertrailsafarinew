import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export default function TestimonialCard({ testimonial }) {
  const { name, location, rating, text, avatar, zone } = testimonial

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-white rounded-xl p-6 shadow-sm border border-forest-100 flex flex-col min-w-[280px] sm:min-w-[320px]"
    >
      {/* Decorative quote icon */}
      <Quote className="w-8 h-8 text-amber-400 mb-3 shrink-0" />

      {/* Testimonial text */}
      <p className="text-earth-700 text-sm italic leading-relaxed flex-1">
        &ldquo;{text}&rdquo;
      </p>

      {/* Star rating */}
      <div className="flex items-center gap-0.5 mt-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating
                ? 'text-amber-400 fill-amber-400'
                : 'text-earth-200'
            }`}
          />
        ))}
      </div>

      {/* Author row */}
      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-forest-50">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            loading="lazy"
            className="w-12 h-12 rounded-full object-cover border-2 border-forest-100"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center text-forest-700 font-heading font-bold text-lg">
            {name.charAt(0)}
          </div>
        )}
        <div className="min-w-0">
          <p className="font-semibold text-forest-900 text-sm">{name}</p>
          <p className="text-earth-500 text-xs">{location}</p>
        </div>
      </div>

      {/* Zone badge */}
      {zone && (
        <span className="inline-block mt-3 self-start px-2.5 py-1 bg-forest-50 text-forest-700 text-xs font-medium rounded-full">
          {zone}
        </span>
      )}
    </motion.div>
  )
}
