import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CheckCircle,
  Lightbulb,
  MapPin,
  DoorOpen,
  Mountain,
  Maximize2,
  CalendarDays,
  Truck,
  Star,
  Gauge,
  AlertCircle,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import Breadcrumbs from '../components/Breadcrumbs'
import ComparisonTable from '../components/ComparisonTable'
import CTABanner from '../components/CTABanner'
import zones from '../data/zones'

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Safari Zones' },
]

const sightingBadgeColor = {
  High: 'bg-green-100 text-green-800 border border-green-300',
  Medium: 'bg-amber-100 text-amber-800 border border-amber-300',
  Low: 'bg-stone-100 text-stone-700 border border-stone-300',
}

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const pillVariant = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3 },
  },
}

function ZoneInfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-sm font-semibold text-earth-600 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-forest-900 text-sm mt-0.5">{value}</p>
      </div>
    </div>
  )
}

function ZoneSection({ zone, index }) {
  const isOdd = index % 2 === 0 // 0-indexed: first zone (index 0) = image left
  const sightingChance = zone.tigerSightingChance || 'Medium'

  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="scroll-mt-8"
      id={zone.slug}
    >
      <div
        className={`flex flex-col ${
          isOdd ? 'lg:flex-row' : 'lg:flex-row-reverse'
        } gap-8 lg:gap-12 items-start`}
      >
        {/* Zone Image */}
        <div className="w-full lg:w-1/2 flex-shrink-0">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img
              src={zone.image}
              alt={zone.name}
              className="w-full aspect-video object-cover"
              loading="lazy"
            />
            {/* Tiger Sighting Badge overlay */}
            <div className="absolute top-4 right-4">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full shadow-md ${sightingBadgeColor[sightingChance]}`}
              >
                Tiger Sighting: {sightingChance}
              </span>
            </div>
          </div>
        </div>

        {/* Zone Content */}
        <div className="w-full lg:w-1/2">
          {/* Zone Name */}
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-1">
            {zone.name}
          </h3>

          {/* Tagline */}
          <p className="text-earth-500 italic text-base mb-5">{zone.tagline}</p>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-6">
            <ZoneInfoItem icon={MapPin} label="Location" value={zone.location} />
            <ZoneInfoItem icon={DoorOpen} label="Entry Gate" value={zone.entryGate} />
            <ZoneInfoItem icon={Mountain} label="Terrain" value={zone.terrain} />
            <ZoneInfoItem icon={Maximize2} label="Area" value={zone.area} />
            <ZoneInfoItem
              icon={CalendarDays}
              label="Open Months"
              value={zone.openMonths}
            />
            <ZoneInfoItem
              icon={Truck}
              label="Safari Type"
              value={zone.safariType}
            />
            <ZoneInfoItem icon={Star} label="Best For" value={zone.bestFor} />
            <ZoneInfoItem icon={Gauge} label="Difficulty" value={zone.difficulty} />
          </div>

          {/* Description */}
          <p className="text-earth-700 leading-relaxed mb-6">{zone.description}</p>

          {/* Key Wildlife */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-earth-600 uppercase tracking-wide mb-3">
              Key Wildlife
            </h4>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-2"
            >
              {zone.keyWildlife.map((animal) => (
                <motion.span
                  key={animal}
                  variants={pillVariant}
                  className="bg-forest-50 text-forest-700 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {animal}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Highlights */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-earth-600 uppercase tracking-wide mb-3">
              Highlights
            </h4>
            <ul className="space-y-2">
              {zone.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-forest-500 mt-0.5 flex-shrink-0" />
                  <span className="text-earth-700 text-sm leading-relaxed">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Insider Tip */}
          <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-amber-800 mb-1">
                  Insider Tip
                </p>
                <p className="text-amber-900 text-sm italic leading-relaxed">
                  {zone.insiderTip}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-md hover:shadow-lg text-sm"
          >
            Contact Us to Plan Your {zone.name.replace(' Safari Zone', '').replace(' Buffer Zone', '')} Safari
          </Link>
        </div>
      </div>

      {/* Divider */}
      {index < zones.length - 1 && (
        <div className="mt-16 mb-0">
          <div className="h-px bg-gradient-to-r from-transparent via-earth-200 to-transparent" />
        </div>
      )}
    </motion.div>
  )
}

export default function SafariZones() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO SECTION */}
      <HeroSection
        title="Explore the Heart of the Jungle"
        subtitle="Jim Corbett Safari Zones — Each Zone, A Different Adventure"
        backgroundImage="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80"
        height="medium"
      />

      {/* 2. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* 3. INTRO SECTION */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Understanding the Safari Zones
            </h2>
            <div className="w-20 h-1 bg-amber-600 rounded-full mb-8" />

            <p className="text-earth-700 text-lg leading-relaxed max-w-4xl mb-8">
              Jim Corbett National Park is divided into multiple tourism zones,
              each offering a unique terrain, wildlife experience, and adventure.
              From the legendary Dhikala grasslands to the birding paradise of
              Durga Devi, every zone has its own character and charm.
              Understanding the zones helps you choose the perfect safari
              experience based on your interests, the season of your visit, and
              the wildlife you hope to encounter.
            </p>

            {/* Seasonal Timings Note */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg max-w-4xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-amber-800 mb-1">
                    Important
                  </p>
                  <p className="text-amber-900 text-sm leading-relaxed">
                    Safari timings are seasonal and updated by the Uttarakhand
                    Forest Department regularly. Morning and afternoon safari
                    slots are available. Contact our team for the latest timings
                    applicable to your travel dates.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. DETAILED ZONE SECTIONS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Discover Each Zone
            </h2>
            <div className="w-20 h-1 bg-amber-600 rounded-full mx-auto mb-4" />
            <p className="text-earth-500 text-lg max-w-2xl mx-auto">
              Six distinct zones, each with its own personality, terrain, and
              wildlife encounters waiting to be explored.
            </p>
          </motion.div>

          <div className="space-y-16">
            {zones.map((zone, index) => (
              <ZoneSection key={zone.id} zone={zone} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. ZONE COMPARISON TABLE */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4 text-center">
              Zone Comparison at a Glance
            </h2>
            <div className="w-20 h-1 bg-amber-600 rounded-full mx-auto mb-10" />
            <ComparisonTable />
          </motion.div>
        </div>
      </section>

      {/* 6. CTA BANNER */}
      <CTABanner
        title="Can't Decide Which Zone?"
        subtitle="Our safari experts will recommend the perfect zone based on your interests, travel dates, and wildlife wishlist."
        showWhatsApp={true}
        showPhone={true}
      />
    </motion.div>
  )
}
