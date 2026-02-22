import { motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'
import zones from '../data/zones'

const sightingBadge = {
  High: 'bg-forest-500 text-white',
  Medium: 'bg-amber-500 text-white',
  Low: 'bg-earth-500 text-white',
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export default function ComparisonTable() {
  return (
    <div>
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto rounded-xl shadow-md">
        <table className="w-full text-sm">
          <thead className="bg-forest-900 text-white sticky top-0 z-10">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Zone Name</th>
              <th className="text-left px-4 py-3 font-semibold">Open Months</th>
              <th className="text-left px-4 py-3 font-semibold">Safari Type</th>
              <th className="text-left px-4 py-3 font-semibold">Best For</th>
              <th className="text-center px-4 py-3 font-semibold">Tiger Sighting</th>
              <th className="text-center px-4 py-3 font-semibold">Difficulty</th>
              <th className="text-center px-4 py-3 font-semibold">Permit Required</th>
            </tr>
          </thead>
          <tbody>
            {zones.map((zone, index) => (
              <tr
                key={zone.id}
                className={index % 2 === 0 ? 'bg-white' : 'bg-cream'}
              >
                <td className="px-4 py-3 font-heading font-semibold text-forest-900">
                  {zone.name}
                </td>
                <td className="px-4 py-3 text-earth-700">
                  {zone.openMonths}
                </td>
                <td className="px-4 py-3 text-earth-700">
                  {zone.safariType.replace(/\s*\(.*\)/, '')}
                </td>
                <td className="px-4 py-3 text-earth-600 max-w-[200px]">
                  {zone.bestFor}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full ${sightingBadge[zone.tigerSightingChance] || 'bg-earth-200 text-earth-700'}`}
                  >
                    {zone.tigerSightingChance}
                  </span>
                </td>
                <td className="px-4 py-3 text-center text-earth-700">
                  {zone.difficulty}
                </td>
                <td className="px-4 py-3 text-center">
                  {zone.permitRequired ? (
                    <CheckCircle className="w-5 h-5 text-forest-500 mx-auto" />
                  ) : (
                    <XCircle className="w-5 h-5 text-earth-400 mx-auto" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="md:hidden space-y-4"
      >
        {zones.map((zone) => (
          <motion.div
            key={zone.id}
            variants={cardVariants}
            className="bg-white rounded-xl shadow-sm p-5 border border-forest-50"
          >
            <h3 className="font-heading text-lg font-bold text-forest-900 mb-3">
              {zone.name}
            </h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-start">
                <span className="text-earth-500 font-medium">Open Months</span>
                <span className="text-earth-700 text-right max-w-[60%]">
                  {zone.openMonths}
                </span>
              </div>

              <div className="flex justify-between items-start">
                <span className="text-earth-500 font-medium">Safari Type</span>
                <span className="text-earth-700 text-right max-w-[60%]">
                  {zone.safariType.replace(/\s*\(.*\)/, '')}
                </span>
              </div>

              <div className="flex justify-between items-start">
                <span className="text-earth-500 font-medium">Best For</span>
                <span className="text-earth-700 text-right max-w-[60%]">
                  {zone.bestFor}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-earth-500 font-medium">Tiger Sighting</span>
                <span
                  className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${sightingBadge[zone.tigerSightingChance] || 'bg-earth-200 text-earth-700'}`}
                >
                  {zone.tigerSightingChance}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-earth-500 font-medium">Difficulty</span>
                <span className="text-earth-700">{zone.difficulty}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-earth-500 font-medium">Permit Required</span>
                {zone.permitRequired ? (
                  <span className="flex items-center gap-1 text-forest-600 font-medium">
                    <CheckCircle className="w-4 h-4" /> Yes
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-earth-400 font-medium">
                    <XCircle className="w-4 h-4" /> No
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
