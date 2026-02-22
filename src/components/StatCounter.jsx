import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function StatCounter({ stats }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="bg-cream-dark rounded-2xl p-8 md:p-12"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon ? LucideIcons[stat.icon] : null

          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center"
            >
              {IconComponent && (
                <IconComponent className="w-7 h-7 text-amber-600 mx-auto mb-2" />
              )}
              <p className="font-heading text-3xl md:text-4xl font-bold text-forest-700">
                {stat.value}
              </p>
              <p className="text-sm text-earth-600 mt-1">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
