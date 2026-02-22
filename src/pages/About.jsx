import { motion } from 'framer-motion'
import {
  MapPin,
  Users,
  Shield,
  Headphones,
  Heart,
  TreePine,
  BookOpen,
  ShieldCheck,
  Calendar,
  Eye,
  Award,
  Map,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import Breadcrumbs from '../components/Breadcrumbs'
import CTABanner from '../components/CTABanner'
import StatCounter from '../components/StatCounter'

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'About Us' },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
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

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const features = [
  {
    icon: MapPin,
    title: 'Local Expertise',
    description:
      'We live here. We know every zone, every season, every trail. Our guides were born and raised in villages around the park.',
  },
  {
    icon: Users,
    title: 'Personalized Planning',
    description:
      'No cookie-cutter packages. We customize every trip based on your interests, budget, and the wildlife you want to see.',
  },
  {
    icon: Shield,
    title: 'Hassle-Free Permits',
    description:
      'We handle all complex permit bookings — from Dhikala lottery to last-minute availability checks. You just pack and arrive.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description:
      'From your first enquiry to your departure from Ramnagar, we are a phone call or WhatsApp message away. Always.',
  },
  {
    icon: Heart,
    title: 'Honest Guidance',
    description:
      'We tell you the best zone for your dates, real chances of tiger sighting, and honest expectations. No false promises, ever.',
  },
  {
    icon: TreePine,
    title: 'Conservation First',
    description:
      'We support responsible tourism. We contribute to local conservation efforts and educate visitors about wildlife protection.',
  },
]

const teamMembers = [
  {
    name: 'Rajesh Kumar',
    role: 'Founder & Safari Expert',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
    bio: 'Born and raised in Ramnagar, Rajesh has been leading safaris in Jim Corbett for over 15 years. His deep understanding of tiger behavior and intimate knowledge of every forest trail makes him the go-to expert for serious wildlife enthusiasts. He has personally witnessed over 500 tiger sightings and knows the park like the back of his hand.',
    specialties: [
      'Tiger tracking',
      'Dhikala zone expert',
      'Wildlife photography guidance',
    ],
  },
  {
    name: 'Priya Sharma',
    role: 'Naturalist & Bird Guide',
    image:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
    bio: 'A certified naturalist and passionate birder, Priya can identify over 400 bird species by their call alone. She has been conducting birding tours in Corbett for 8 years and has contributed to several bird census studies in the region. Her patience and keen eye make her the perfect companion for birding expeditions and nature walks.',
    specialties: [
      'Bird watching',
      'Durga Devi zone expert',
      'Nature interpretation',
    ],
  },
  {
    name: 'Amit Singh',
    role: 'Travel Coordinator',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    bio: 'Amit ensures that every aspect of your trip runs like clockwork — from permits and accommodation to transport and meals. His meticulous planning and local network mean you never have to worry about logistics. He has coordinated over 2,000 successful safari trips and takes personal pride in every guest\'s experience.',
    specialties: [
      'Permit logistics',
      'Accommodation booking',
      'Transport arrangement',
    ],
  },
]

const values = [
  {
    icon: TreePine,
    title: 'Sustainable Tourism',
    description: 'Promote responsible and sustainable wildlife tourism',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Support local communities and livelihoods',
  },
  {
    icon: BookOpen,
    title: 'Conservation Education',
    description: 'Educate visitors about conservation',
  },
  {
    icon: ShieldCheck,
    title: 'Wildlife Protection',
    description: 'Zero tolerance for any activity that disturbs wildlife',
  },
]

const impactStats = [
  { icon: 'Calendar', value: '15+', label: 'Years of Experience' },
  { icon: 'Users', value: '5000+', label: 'Happy Travelers' },
  { icon: 'Eye', value: '500+', label: 'Tiger Sightings Witnessed' },
  { icon: 'Map', value: '6', label: 'Zones Covered' },
]

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO SECTION */}
      <HeroSection
        title="Your Trusted Jungle Companions"
        subtitle="Born in Ramnagar, Raised by the Jungle"
        backgroundImage="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80"
        height="medium"
      />

      {/* 2. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* 3. OUR STORY SECTION */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900">
              Our Story
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 mb-6 rounded-full" />
          </motion.div>

          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
          >
            {/* Text Left */}
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <p className="text-earth-700 text-base md:text-lg leading-relaxed mb-6">
                Tiger Trail Safari was born from a deep love for Jim Corbett
                National Park and its incredible wildlife. Based in Ramnagar,
                Uttarakhand — right at the doorstep of India's oldest national
                park — we are a team of local wildlife enthusiasts, naturalists,
                and travel planners who have spent years exploring every trail,
                waterhole, and forest lodge in Corbett.
              </p>
              <p className="text-earth-700 text-base md:text-lg leading-relaxed mb-6">
                We don't just book safaris — we craft unforgettable jungle
                experiences. Our team has collectively spent thousands of hours
                inside the park, across every zone and every season. We know
                where the tigers patrol, which waterholes attract elephant herds
                at dusk, and where the Great Hornbill nests in the sal canopy.
                This intimate knowledge of the park is what sets us apart.
              </p>
              <p className="text-earth-700 text-base md:text-lg leading-relaxed">
                Whether you are a first-time visitor looking for your maiden
                tiger sighting, a seasoned wildlife photographer chasing the
                perfect shot, a family wanting a safe and magical jungle
                adventure, or a birder with a life-list to check off — we are
                here to make your Corbett journey seamless, authentic, and
                magical.
              </p>
            </div>

            {/* Image Right */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80"
                alt="Jungle trail through dense forest in Jim Corbett National Park"
                className="w-full rounded-2xl shadow-lg object-cover aspect-[4/3]"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900">
              Why Choose Us
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 mb-6 rounded-full" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className="bg-white rounded-xl shadow-md p-6 card-hover border border-gray-100"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 bg-forest-50 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-forest-500" />
                </div>

                {/* Heading */}
                <h3 className="font-heading text-lg font-bold text-forest-900 mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-earth-700 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. MEET OUR TEAM SECTION */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900">
              Meet Our Team
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 mb-6 rounded-full" />
            <p className="text-earth-500 text-lg max-w-2xl mx-auto">
              The passionate people behind every unforgettable Corbett
              experience.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                variants={cardVariants}
                className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
              >
                {/* Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-forest-900">
                    {member.name}
                  </h3>
                  <p className="text-amber-600 font-medium text-sm mb-3">
                    {member.role}
                  </p>
                  <p className="text-earth-700 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="bg-forest-50 text-forest-700 px-3 py-1 rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. OUR VALUES SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className="bg-cream-dark rounded-2xl py-16 px-6 md:px-12">
              <div className="text-center mb-12">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900">
                  Our Values
                </h2>
                <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 mb-6 rounded-full" />
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {values.map((value) => (
                  <motion.div
                    key={value.title}
                    variants={cardVariants}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-amber-500" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-forest-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-earth-700 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. OUR IMPACT SECTION */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900">
              Our Impact
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 mb-6 rounded-full" />
          </motion.div>

          <StatCounter stats={impactStats} />
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <CTABanner
        title="Ready to Experience Corbett With Us?"
        subtitle="Let's plan your perfect jungle adventure together. We're just a call away."
        showWhatsApp={true}
        showPhone={true}
      />
    </motion.div>
  )
}
