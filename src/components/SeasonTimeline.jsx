import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Award } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const seasonColors = [
  { border: 'border-forest-500', bg: 'bg-forest-50', text: 'text-forest-700', tab: 'bg-forest-500' },
  { border: 'border-amber-500', bg: 'bg-amber-50', text: 'text-amber-700', tab: 'bg-amber-500' },
  { border: 'border-earth-500', bg: 'bg-earth-50', text: 'text-earth-700', tab: 'bg-earth-500' },
  { border: 'border-forest-700', bg: 'bg-forest-100', text: 'text-forest-900', tab: 'bg-forest-700' },
]

export default function SeasonTimeline({ seasons }) {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div>
      {/* Desktop: Tabs + Content */}
      <div className="hidden md:block">
        {/* Tab buttons */}
        <div className="flex border-b border-earth-200 mb-8">
          {seasons.map((season, index) => (
            <button
              key={season.name}
              onClick={() => setActiveTab(index)}
              className={`relative flex-1 px-4 py-3 text-sm font-semibold transition-colors duration-200 ${
                activeTab === index
                  ? 'text-forest-900'
                  : 'text-earth-500 hover:text-earth-700'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                {season.name}
                {season.recommended && (
                  <Award className="w-4 h-4 text-amber-600" />
                )}
              </span>
              <span className="block text-xs font-normal mt-0.5 text-earth-400">
                {season.months}
              </span>
              {activeTab === index && (
                <motion.div
                  layoutId="season-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest-700"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`rounded-xl p-6 border-l-4 ${seasonColors[activeTab % seasonColors.length].border} ${seasonColors[activeTab % seasonColors.length].bg}`}
          >
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-heading text-xl font-bold text-forest-900">
                {seasons[activeTab].name}
              </h3>
              <span className="text-sm text-earth-500">
                {seasons[activeTab].months}
              </span>
              {seasons[activeTab].recommended && (
                <span className="px-3 py-1 bg-amber-600 text-white text-xs font-semibold rounded-full">
                  Best Time to Visit
                </span>
              )}
            </div>

            <p className="text-earth-700 text-sm leading-relaxed mb-4">
              {seasons[activeTab].description}
            </p>

            <div>
              <p className="text-xs font-semibold text-earth-700 uppercase tracking-wide mb-2">
                Highlights
              </p>
              <ul className="space-y-1.5">
                {seasons[activeTab].highlights.map((highlight, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-earth-600"
                  >
                    <CheckCircle className="w-4 h-4 text-forest-500 mt-0.5 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile: Stacked cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="md:hidden space-y-4"
      >
        {seasons.map((season, index) => {
          const colors = seasonColors[index % seasonColors.length]
          return (
            <motion.div
              key={season.name}
              variants={cardVariants}
              className={`rounded-xl p-5 border-l-4 ${colors.border} ${colors.bg}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-heading text-lg font-bold text-forest-900">
                    {season.name}
                  </h3>
                  <span className="text-xs text-earth-500">
                    {season.months}
                  </span>
                </div>
                {season.recommended && (
                  <span className="shrink-0 px-2.5 py-1 bg-amber-600 text-white text-xs font-semibold rounded-full">
                    Best Time
                  </span>
                )}
              </div>

              <p className="text-earth-700 text-sm leading-relaxed mb-3">
                {season.description}
              </p>

              <ul className="space-y-1.5">
                {season.highlights.map((highlight, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-earth-600"
                  >
                    <CheckCircle className="w-4 h-4 text-forest-500 mt-0.5 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
