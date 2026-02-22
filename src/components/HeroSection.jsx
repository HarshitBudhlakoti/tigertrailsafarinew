import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  height = 'full',
  ctaText,
  ctaLink,
  overlay = true,
}) {
  const heightClass =
    height === 'full'
      ? 'h-screen'
      : 'h-[60vh] min-h-[400px]'

  return (
    <section
      className={`relative w-full ${heightClass} bg-cover bg-center bg-no-repeat overflow-hidden`}
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
      }}
    >
      {/* Gradient Overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70 md:from-black/20 md:via-black/30 md:to-black/60" />
      )}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        >
          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 sm:mb-6 drop-shadow-lg"
          >
            {title}
          </motion.h1>

          {/* Subtitle */}
          {subtitle && (
            <motion.p
              variants={itemVariants}
              className="font-body text-base sm:text-lg md:text-xl text-cream/90 max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8 drop-shadow-md"
            >
              {subtitle}
            </motion.p>
          )}

          {/* CTA Button */}
          {ctaText && ctaLink && (
            <motion.div variants={itemVariants}>
              {ctaLink.startsWith('#') ? (
                <button
                  onClick={() => {
                    const el = document.getElementById(ctaLink.slice(1))
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex items-center px-8 py-3.5 sm:px-10 sm:py-4 bg-amber-600 hover:bg-amber-700 text-white text-base sm:text-lg font-semibold rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl cursor-pointer"
                >
                  {ctaText}
                </button>
              ) : (
                <Link
                  to={ctaLink}
                  className="inline-flex items-center px-8 py-3.5 sm:px-10 sm:py-4 bg-amber-600 hover:bg-amber-700 text-white text-base sm:text-lg font-semibold rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  {ctaText}
                </Link>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
