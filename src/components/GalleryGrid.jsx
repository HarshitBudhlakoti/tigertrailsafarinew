import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
}

export default function GalleryGrid({ images = [], activeFilter, onImageClick }) {
  const filtered =
    activeFilter && activeFilter !== 'All'
      ? images.filter((img) => img.category === activeFilter)
      : images

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
    >
      <AnimatePresence mode="popLayout">
        {filtered.map((image) => (
          <motion.div
            key={image.id}
            layout
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="group relative rounded-lg overflow-hidden cursor-pointer bg-forest-900/5"
            onClick={() => onImageClick?.(image)}
          >
            {/* Image */}
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="flex flex-col items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <ZoomIn className="w-8 h-8 text-white drop-shadow-lg" />
                <span className="font-body text-sm text-white text-center px-4 drop-shadow-md">
                  {image.alt}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
