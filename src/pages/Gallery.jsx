import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import Breadcrumbs from '../components/Breadcrumbs'
import galleryImages from '../data/gallery'

/* ───────────────────── Constants ───────────────────── */

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Gallery' },
]

const categories = [
  'All',
  'Tigers',
  'Elephants',
  'Birds',
  'Leopards & Predators',
  'Deer & Herbivores',
  'Landscapes',
  'Safari Experience',
  'Reptiles',
]

/* ───────────────────── Animation Helpers ───────────────────── */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: 'easeOut' },
}

/* ═══════════════════════════════════════════════════════════════════ */
/*                       GALLERY PAGE COMPONENT                       */
/* ═══════════════════════════════════════════════════════════════════ */

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  /* ─── Filtered Images ─── */
  const filteredImages =
    activeFilter === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter)

  /* ─── Lightbox Navigation ─── */
  const currentIndex = selectedImage
    ? filteredImages.findIndex((img) => img.id === selectedImage.id)
    : -1

  const goToPrev = useCallback(() => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1])
    } else if (currentIndex === 0) {
      setSelectedImage(filteredImages[filteredImages.length - 1])
    }
  }, [currentIndex, filteredImages])

  const goToNext = useCallback(() => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1])
    } else if (currentIndex === filteredImages.length - 1) {
      setSelectedImage(filteredImages[0])
    }
  }, [currentIndex, filteredImages])

  const closeLightbox = useCallback(() => {
    setSelectedImage(null)
  }, [])

  /* ─── Keyboard Listeners & Body Scroll Lock ─── */
  useEffect(() => {
    if (!selectedImage) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goToPrev()
      if (e.key === 'ArrowRight') goToNext()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedImage, closeLightbox, goToPrev, goToNext])

  /* ═════════════════════════ RENDER ═════════════════════════ */

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ─────────── 1. HERO SECTION ─────────── */}
      <HeroSection
        title="The Wild Through Our Lens"
        subtitle="A Visual Journey Into Jim Corbett National Park"
        backgroundImage="https://images.unsplash.com/photo-1549366021-9f761d450615?w=1920&q=80"
        height="medium"
      />

      {/* ─────────── 2. BREADCRUMBS ─────────── */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* ─────────── 3. FILTER TABS (Sticky) ─────────── */}
      <div className="sticky top-16 z-30 bg-cream py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all whitespace-nowrap flex-shrink-0 ${
                  activeFilter === category
                    ? 'bg-forest-700 text-white'
                    : 'bg-cream-dark text-forest-900 hover:bg-forest-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Photo Count */}
          <p className="text-earth-500 text-sm mt-3">
            {filteredImages.length} photo{filteredImages.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* ─────────── 4. GALLERY GRID ─────────── */}
      <section className="py-8 md:py-12 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredImages.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((image) => (
                  <motion.div
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-lg overflow-hidden cursor-pointer group relative"
                    onClick={() => setSelectedImage(image)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center flex-col">
                      <ZoomIn className="w-8 h-8 text-white" />
                      <p className="text-white text-sm mt-2 px-3 text-center leading-snug">
                        {image.alt}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* ─────────── 6. EMPTY STATE ─────────── */
            <motion.div
              {...fadeUp}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <Camera className="w-16 h-16 text-earth-300 mb-4" />
              <p className="text-earth-500 text-lg">
                No photos in this category yet. Check back soon!
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ─────────── 5. LIGHTBOX ─────────── */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer z-10"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                goToPrev()
              }}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Next Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                goToNext()
              }}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Image */}
            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center px-12 sm:px-16"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-4xl w-full max-h-[85vh] object-contain rounded-lg"
              />
              <p className="text-white text-center mt-4 text-sm sm:text-base max-w-2xl leading-relaxed">
                {selectedImage.alt}
              </p>
              <p className="text-white/60 text-xs mt-1">
                {currentIndex + 1} / {filteredImages.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─────────── 7. BOTTOM CTA ─────────── */}
      <section className="py-16 md:py-24 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Want to Capture Moments Like These?
            </h2>
            <div className="w-16 h-1 bg-amber-500 rounded-full mx-auto mb-6" />
            <p className="text-earth-600 text-base md:text-lg leading-relaxed mb-8">
              Join our Photography Safari! Our expert naturalist guides will take you to the best
              spots in Jim Corbett National Park for unforgettable wildlife photography experiences.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/#enquiry"
                className="inline-flex items-center px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Plan a Photography Tour
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3.5 border-2 border-forest-700 text-forest-700 hover:bg-forest-700 hover:text-white font-semibold rounded-full transition-colors duration-200"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
