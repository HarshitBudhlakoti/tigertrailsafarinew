import { motion } from 'framer-motion'
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  CheckCircle,
  Clock,
  Calendar,
  Zap,
  Shield,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import Breadcrumbs from '../components/Breadcrumbs'
import EnquiryForm from '../components/EnquiryForm'

/* ───────────────────── Constants ───────────────────── */

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Contact Us' },
]

const whyContactReasons = [
  'Get expert zone recommendations based on your travel dates',
  'Know the real chances of tiger sighting for your visit',
  'Hassle-free permit booking — we handle the paperwork',
  'Customized itinerary from safari to stay to sightseeing',
  'Latest seasonal timings and availability updates',
  'Group discounts and special packages',
  'Airport/station pickup arrangements',
]

const operatingCards = [
  {
    icon: Calendar,
    title: 'Safari Season',
    description:
      'Zones open at different times. Most zones: November to June. Jhirna: Year-round.',
  },
  {
    icon: Clock,
    title: 'Best Time to Enquire',
    description:
      'Book at least 2-3 weeks in advance. For Dhikala, book 1-2 months ahead.',
  },
  {
    icon: Zap,
    title: 'Response Time',
    description:
      'We respond within 2 hours. WhatsApp for instant replies.',
  },
]

/* ───────────────────── Animation Helpers ───────────────────── */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: 'easeOut' },
}

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
  viewport: { once: true },
}

const staggerChild = {
  initial: { opacity: 0, y: 20 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  viewport: { once: true },
}

/* ═══════════════════════════════════════════════════════════════════ */
/*                       CONTACT PAGE COMPONENT                       */
/* ═══════════════════════════════════════════════════════════════════ */

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ─────────── 1. HERO SECTION ─────────── */}
      <HeroSection
        title="Let's Plan Your Jungle Adventure"
        subtitle="Get in Touch — We're Here to Make Your Corbett Dream a Reality"
        backgroundImage="https://images.unsplash.com/photo-1615824996195-f780bba7cfab?w=1920&q=80"
        height="medium"
      />

      {/* ─────────── 2. BREADCRUMBS ─────────── */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* ─────────── 3. MAIN CONTACT SECTION ─────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* ═══ LEFT COLUMN ═══ */}
            <div>
              {/* A) Section Heading */}
              <motion.h2
                {...fadeUp}
                className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-8"
              >
                Reach Out to Our Safari Experts
              </motion.h2>

              {/* B) Contact Cards */}
              <motion.div
                {...staggerContainer}
                className="flex flex-col gap-6"
              >
                {/* Phone Card */}
                <motion.div
                  {...staggerChild}
                  className="bg-white rounded-xl p-6 shadow-md flex items-start gap-4"
                >
                  <div className="bg-forest-50 rounded-full p-3 flex-shrink-0">
                    <Phone className="w-6 h-6 text-forest-500" />
                  </div>
                  <div>
                    <p className="text-sm text-earth-500">Call Us</p>
                    <a
                      href="tel:+919999999999"
                      className="text-lg font-semibold text-forest-900 hover:text-forest-700 transition-colors duration-200"
                    >
                      +91-9999999999
                    </a>
                    <p className="text-sm text-earth-500 mt-1">
                      Available 7 AM — 10 PM daily
                    </p>
                  </div>
                </motion.div>

                {/* WhatsApp Card */}
                <motion.div
                  {...staggerChild}
                  className="bg-white rounded-xl p-6 shadow-md flex items-start gap-4"
                >
                  <div className="bg-green-50 rounded-full p-3 flex-shrink-0">
                    <MessageCircle className="w-6 h-6" style={{ color: '#25D366' }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-earth-500">WhatsApp Us</p>
                    <a
                      href="https://wa.me/919999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-forest-900 hover:text-forest-700 transition-colors duration-200"
                    >
                      +91-9999999999
                    </a>
                    <p className="text-sm text-earth-500 mt-1">
                      Instant replies, send us your travel details!
                    </p>
                    <a
                      href="https://wa.me/919999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 px-5 py-2.5 text-white text-sm font-semibold rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                      style={{ backgroundColor: '#25D366' }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1fad54')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#25D366')}
                    >
                      <MessageCircle className="w-4 h-4" />
                      Chat Now
                    </a>
                  </div>
                </motion.div>

                {/* Email Card */}
                <motion.div
                  {...staggerChild}
                  className="bg-white rounded-xl p-6 shadow-md flex items-start gap-4"
                >
                  <div className="bg-amber-50 rounded-full p-3 flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-earth-500">Email Us</p>
                    <a
                      href="mailto:info@tigertrailsafari.com"
                      className="text-lg font-semibold text-forest-900 hover:text-forest-700 transition-colors duration-200 break-all"
                    >
                      info@tigertrailsafari.com
                    </a>
                    <p className="text-sm text-earth-500 mt-1">
                      We respond within 4 hours
                    </p>
                  </div>
                </motion.div>

                {/* Address Card */}
                <motion.div
                  {...staggerChild}
                  className="bg-white rounded-xl p-6 shadow-md flex items-start gap-4"
                >
                  <div className="bg-orange-50 rounded-full p-3 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-earth-500" />
                  </div>
                  <div>
                    <p className="text-sm text-earth-500">Visit Us</p>
                    <p className="text-lg font-semibold text-forest-900">
                      Tiger Trail Safari
                    </p>
                    <p className="text-earth-700 text-sm leading-relaxed mt-1">
                      Ramnagar, Nainital District
                      <br />
                      Uttarakhand — 244715, India
                    </p>
                    <p className="text-sm text-earth-500 mt-1">
                      Located near Ramnagar Railway Station
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* C) Why Contact Us */}
              <motion.div
                {...fadeUp}
                className="bg-forest-50 rounded-xl p-6 mt-8"
              >
                <h3 className="font-heading text-xl font-bold text-forest-900 mb-4">
                  Why Get in Touch?
                </h3>
                <ul className="space-y-3">
                  {whyContactReasons.map((reason, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-forest-500 flex-shrink-0 mt-0.5" />
                      <span className="text-earth-700 text-sm leading-relaxed">
                        {reason}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* D) Response Guarantee */}
              <motion.div
                {...fadeUp}
                className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-4 flex items-start gap-3"
              >
                <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-earth-700 leading-relaxed">
                  We respond to all enquiries within 2 hours during business
                  hours. For urgent queries, WhatsApp is the fastest way to
                  reach us.
                </p>
              </motion.div>
            </div>

            {/* ═══ RIGHT COLUMN ═══ */}
            <div>
              <motion.h2
                {...fadeUp}
                className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-6"
              >
                Send Us Your Enquiry
              </motion.h2>

              <motion.div {...fadeUp}>
                <EnquiryForm />
              </motion.div>

              {/* Privacy Note */}
              <motion.div
                {...fadeUp}
                className="flex items-start gap-2 mt-4"
              >
                <Shield className="w-4 h-4 text-earth-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-earth-500 leading-relaxed">
                  Your information is safe with us. We never share your details
                  with third parties.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── 4. OPERATING INFO SECTION ─────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {operatingCards.map((card) => {
              const IconComp = card.icon
              return (
                <motion.div
                  key={card.title}
                  {...staggerChild}
                  className="bg-cream-dark rounded-xl p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-forest-50 rounded-full p-2.5">
                      <IconComp className="w-5 h-5 text-forest-700" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-forest-900">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-earth-700 text-sm leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ─────────── 5. MAP SECTION ─────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="bg-forest-50 rounded-2xl p-8 md:p-12 text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-forest-100 rounded-full p-4">
                <MapPin className="w-10 h-10 text-forest-700" />
              </div>
            </div>
            <h3 className="font-heading text-xl md:text-2xl font-bold text-forest-900 mb-2">
              Located in Ramnagar
            </h3>
            <p className="text-earth-700 text-base leading-relaxed max-w-lg mx-auto mb-6">
              At the gateway to Jim Corbett National Park
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-forest-700 hover:bg-forest-900 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md"
            >
              <MapPin className="w-4 h-4" />
              Find Us on Google Maps
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─────────── 6. BOTTOM CTA ─────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="bg-forest-900 text-white py-12 md:py-16 px-6 md:px-12 rounded-2xl text-center"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              The Jungle is Calling — Are You Ready?
            </h2>
            <p className="text-cream/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              Talk to our team today and let's plan your wildest adventure yet.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-white font-semibold rounded-full transition-colors duration-200 shadow-md hover:shadow-lg"
                style={{ backgroundColor: '#25D366' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1fad54')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#25D366')}
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a
                href="tel:+919999999999"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
