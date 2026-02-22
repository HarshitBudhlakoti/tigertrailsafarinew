import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

export default function CTABanner({
  title = 'Ready to Explore the Wild?',
  subtitle = 'Book your Jim Corbett safari experience today and witness the majestic Royal Bengal Tiger in its natural habitat.',
  showWhatsApp = true,
  showPhone = true,
}) {
  return (
    <section className="relative bg-forest-900 overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-forest-400 rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center"
      >
        {/* Title */}
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
          {title}
        </h2>

        {/* Subtitle */}
        <p className="font-body text-cream/80 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          {subtitle}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {showWhatsApp && (
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          )}
          {showPhone && (
            <a
              href="tel:+919999999999"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          )}
        </div>
      </motion.div>
    </section>
  )
}
