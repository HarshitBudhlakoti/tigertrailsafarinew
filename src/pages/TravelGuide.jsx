import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Plane,
  TrainFront,
  Car,
  CheckSquare,
  CheckCircle,
  XCircle,
  Clock,
  Leaf,
  Waves,
  MapPin,
  ShieldCheck,
  TreePine,
  Droplets,
  Info,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import Breadcrumbs from '../components/Breadcrumbs'
import CTABanner from '../components/CTABanner'

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Travel Guide' },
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

const listItemVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

/* ───────────────────────────── DATA ───────────────────────────── */

const transportModes = [
  {
    icon: Plane,
    title: 'By Air',
    content: [
      'Pantnagar Airport is the nearest airport, located approximately 80 km from Ramnagar. It operates limited flights from Delhi, primarily on a seasonal basis.',
      'Alternatively, Dehradun Jolly Grant Airport is around 230 km from Ramnagar and offers more frequent connectivity.',
      'Delhi Indira Gandhi International (IGI) Airport is approximately 260 km away by road, with the most extensive domestic and international flight network.',
      'From any airport, our team can arrange a pre-booked taxi or direct pickup to ensure a smooth, hassle-free transfer to your accommodation.',
    ],
  },
  {
    icon: TrainFront,
    title: 'By Train',
    content: [
      'Ramnagar Railway Station sits right at the doorstep of Jim Corbett National Park, making it the most convenient railhead.',
      'Key trains from Delhi include the Ranikhet Express (Old Delhi to Ramnagar, overnight journey) and the Corbett Link Express.',
      'Moradabad Junction serves as an important connecting point for travelers arriving from many different routes across northern India.',
      'Our team can arrange seamless station pickup so you are greeted on arrival and transferred directly to your lodge or campsite.',
    ],
  },
  {
    icon: Car,
    title: 'By Road',
    content: [
      'From Delhi: Approximately 260 km via the Moradabad\u2013Kashipur\u2013Ramnagar route. The journey takes around 6\u20137 hours. Route: Delhi \u2192 Hapur \u2192 Moradabad \u2192 Kashipur \u2192 Ramnagar.',
      'From Dehradun: Around 230 km via Haridwar\u2013Najibabad\u2013Ramnagar.',
      'From Lucknow: Approximately 430 km via Bareilly\u2013Rudrapur.',
      'From Nainital: Just 62 km away, a scenic hilly drive through beautiful Kumaon terrain.',
      'Self-drive tips: Roads are generally decent. Avoid driving at night near the forest belt. Make sure to fuel up at Kashipur or Ramnagar as options become limited beyond.',
      'Public transport: UPSRTC and Uttarakhand Roadways operate regular buses from Delhi ISBT Anand Vihar to Ramnagar.',
    ],
  },
]

const seasons = [
  {
    title: 'Winter',
    months: 'November \u2013 February',
    badge: 'HIGHLY RECOMMENDED',
    badgeColor: 'bg-green-100 text-green-800 border border-green-300',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description:
      'Cool and pleasant weather makes winter the best overall time to visit Jim Corbett. Tiger sightings are excellent as the undergrowth thins and animals move to open areas. Migratory birds arrive in large numbers, and misty mornings add a magical touch to every safari drive.',
  },
  {
    title: 'Summer',
    months: 'March \u2013 June',
    badge: 'RECOMMENDED',
    badgeColor: 'bg-amber-100 text-amber-800 border border-amber-300',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    description:
      'Hot and dry conditions make this season excellent for tiger sightings. Vegetation thins significantly and animals congregate near water sources, making them much easier to spot. This is considered the prime time for serious wildlife photographers and tiger enthusiasts.',
  },
  {
    title: 'Monsoon',
    months: 'July \u2013 September',
    badge: 'MOSTLY CLOSED',
    badgeColor: 'bg-red-100 text-red-800 border border-red-300',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    description:
      'Heavy rainfall leads to the closure of most zones within the park. Only the Jhirna and Sitabani zones may remain accessible during this period. The landscape transforms into a lush, vibrant green paradise — beautiful, but wildlife viewing is extremely limited.',
  },
  {
    title: 'Post-Monsoon',
    months: 'October',
    badge: 'PLEASANT',
    badgeColor: 'bg-teal-100 text-teal-800 border border-teal-300',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    description:
      'The park begins reopening its zones after the monsoon season. The forest is freshly green and rejuvenated. Crowds are noticeably fewer compared to the peak winter season, offering a more peaceful and intimate wildlife experience.',
  },
]

const packingList = [
  { item: 'Binoculars', detail: 'Essential for wildlife spotting \u2014 8x42 recommended' },
  { item: 'Camera with Zoom Lens', detail: '200mm minimum for wildlife photography' },
  {
    item: 'Neutral/Earth-Toned Clothing',
    detail: 'Olive, brown, khaki \u2014 no bright colors, no white',
  },
  { item: 'Layers for Early Morning', detail: 'Cold mornings on open jeeps, especially in winter' },
  { item: 'Comfortable Closed-Toe Shoes', detail: 'Sturdy boots or closed shoes for rough terrain' },
  { item: 'Sunscreen, Sunglasses & Hat', detail: 'Wide-brim hat for sun protection' },
  { item: 'Water Bottle & Energy Bars', detail: 'Stay hydrated and carry snacks' },
  { item: 'Insect Repellent', detail: 'Mosquitoes can be active near water bodies' },
  {
    item: 'Valid Photo ID',
    detail: 'Mandatory \u2014 Aadhaar, Passport, or Driving License',
  },
  { item: 'Power Bank', detail: 'Charging is limited in forest rest houses' },
  { item: 'Small Backpack / Daypack', detail: 'Carry essentials hands-free during safari' },
  { item: 'Rain Jacket', detail: 'Essential if visiting during monsoon months' },
  { item: 'Personal Medicines', detail: 'Carry any prescribed medication you may need' },
]

const dosList = [
  'Carry valid photo ID (mandatory for all visitors including children)',
  'Follow your guide\u2019s instructions at all times',
  'Stay inside the vehicle during the entire safari',
  'Maintain silence in the jungle',
  'Use binoculars instead of trying to get close to animals',
  'Wear neutral, earth-toned colors',
  'Dispose of waste responsibly \u2014 follow a zero-litter policy',
  'Book permits well in advance, especially for Dhikala',
  'Respect wildlife and their natural habitat',
  'Keep mobile phones on silent mode',
  'Carry sufficient water for the safari duration',
  'Report any wildlife distress to your guide immediately',
]

const dontsList = [
  'No honking or playing loud music',
  'No getting out of the vehicle under any circumstances',
  'No smoking inside the park',
  'No plastic bags \u2014 banned across Uttarakhand',
  'No feeding animals',
  'No flash photography \u2014 it disturbs wildlife',
  'No drone flying \u2014 strictly prohibited',
  'No alcohol inside the park',
  'No deviation from marked safari routes',
  'No littering of any kind',
  'No wearing bright or white colors',
  'No playing music or making loud noises',
]

const entryGates = [
  { gate: 'Amdanda Gate', zone: 'Bijrani Zone' },
  { gate: 'Jhirna Gate', zone: 'Jhirna Zone' },
  { gate: 'Dhangari Gate', zone: 'Dhikala Zone (further drive inside to Dhikala)' },
  { gate: 'Durga Devi Gate', zone: 'Durga Devi Zone' },
  { gate: 'Dhela Gate', zone: 'Dhela Zone' },
  { gate: 'Sitabani', zone: 'Buffer Zone (no formal gate)' },
]

const floraData = [
  {
    name: 'Sal Forest (Shorea robusta)',
    detail: 'The dominant tree species, covering approximately 75% of the park\u2019s total area.',
  },
  {
    name: 'Khair',
    detail: 'Commonly found along riverbeds and dry streambeds throughout the park.',
  },
  {
    name: 'Sissoo',
    detail: 'Thrives in river valleys and moist areas within the park.',
  },
  {
    name: 'Rohini, Pipal, Banyan & Bamboo',
    detail: 'Important tree species supporting the park\u2019s diverse ecosystem and providing food and shelter for wildlife.',
  },
  {
    name: 'Medicinal Plants',
    detail: 'Over 110 species of medicinal plants have been documented across different habitats.',
  },
  {
    name: 'Orchids',
    detail: 'Found at higher altitudes within the park, adding floral diversity.',
  },
  {
    name: 'Overall Diversity',
    detail: '488+ plant species and 110+ tree species make Corbett one of the most botanically rich national parks in India.',
  },
]

const riversData = [
  {
    name: 'Ramganga River',
    detail:
      'The lifeline of Jim Corbett, flowing through the heart of Dhikala. Home to Gharial, Mugger Crocodile, the legendary Mahseer fish, and Otters. The river and its floodplains create a spectacular landscape.',
  },
  {
    name: 'Kosi River',
    detail:
      'Forms the southern boundary of the park. A popular rafting destination with scenic banks, and an important water source for wildlife in the buffer zones.',
  },
  {
    name: 'Mandal River & Palain River',
    detail:
      'Important tributaries that enrich the park\u2019s ecosystem, supporting aquatic life and providing drinking water for the forest\u2019s wildlife.',
  },
  {
    name: 'Ramganga Dam / Reservoir',
    detail:
      'Visible from the famous Dhikala viewpoints, the reservoir attracts large herds of elephants and crocodiles. It adds a dramatic dimension to the Dhikala landscape.',
  },
]

/* ───────────────────────────── HEADING HELPER ───────────────────────────── */

function SectionHeading({ children, center = false }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-3">
        {children}
      </h2>
      <div
        className={`w-20 h-1 bg-amber-600 rounded-full mb-8 ${center ? 'mx-auto' : ''}`}
      />
    </div>
  )
}

/* ───────────────────────────── COMPONENT ───────────────────────────── */

export default function TravelGuide() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ─── 1. HERO ─── */}
      <HeroSection
        title="Plan Your Journey to the Wild"
        subtitle="Everything You Need to Know Before Your Corbett Adventure"
        backgroundImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
        height="medium"
      />

      {/* ─── 2. BREADCRUMBS ─── */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* ─── 3. HOW TO REACH ─── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>How to Reach Jim Corbett</SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              Jim Corbett National Park is based in Ramnagar, Uttarakhand. Whether
              you are flying in, arriving by train, or driving down, here is
              everything you need to plan your journey.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {transportModes.map((mode) => {
              const Icon = mode.icon
              return (
                <motion.div
                  key={mode.title}
                  variants={cardVariants}
                  className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 md:p-8 border border-earth-100"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-forest-900 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-amber-400" />
                    </div>
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-forest-900">
                      {mode.title}
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {mode.content.map((line, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                        <span className="text-earth-700 text-sm leading-relaxed">
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── 4. BEST TIME TO VISIT ─── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>
              Best Time to Visit &mdash; Season by Season
            </SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              Each season at Corbett brings a different character. Plan your visit
              based on what kind of wildlife experience you seek.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {seasons.map((season) => (
              <motion.div
                key={season.title}
                variants={cardVariants}
                className={`${season.bgColor} border ${season.borderColor} rounded-2xl p-6 hover:shadow-md transition-shadow duration-300`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-heading text-xl font-bold text-forest-900">
                    {season.title}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${season.badgeColor}`}
                  >
                    {season.badge}
                  </span>
                </div>
                <p className="text-sm font-semibold text-earth-500 mb-4">
                  {season.months}
                </p>
                <p className="text-earth-700 text-sm leading-relaxed">
                  {season.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── 5. WHAT TO PACK ─── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>
              What to Pack &mdash; Safari Essentials Checklist
            </SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              Being well-prepared makes all the difference on a jungle safari.
              Here is everything you should bring along.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {packingList.map((entry) => (
              <motion.div
                key={entry.item}
                variants={listItemVariants}
                className="flex items-start gap-3 bg-white rounded-xl p-4 border border-earth-100 shadow-sm"
              >
                <CheckSquare className="w-5 h-5 text-forest-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-forest-900 text-sm">
                    {entry.item}
                  </p>
                  <p className="text-earth-500 text-xs mt-0.5 leading-relaxed">
                    {entry.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── 6. PARK RULES ─── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>
              Park Rules &mdash; Do&apos;s and Don&apos;ts
            </SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              Respecting the rules of the jungle ensures a safe experience for you
              and a protected habitat for the wildlife. Please follow these
              guidelines strictly.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* DO'S */}
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="bg-green-50 border border-green-200 rounded-2xl p-6 md:p-8"
            >
              <h3 className="font-heading text-xl md:text-2xl font-bold text-green-800 mb-6 flex items-center gap-3">
                <CheckCircle className="w-7 h-7 text-green-600" />
                Do&apos;s
              </h3>
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-3"
              >
                {dosList.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={listItemVariants}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-green-900 text-sm leading-relaxed">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* DON'TS */}
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="bg-red-50 border border-red-200 rounded-2xl p-6 md:p-8"
            >
              <h3 className="font-heading text-xl md:text-2xl font-bold text-red-800 mb-6 flex items-center gap-3">
                <XCircle className="w-7 h-7 text-red-600" />
                Don&apos;ts
              </h3>
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-3"
              >
                {dontsList.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={listItemVariants}
                    className="flex items-start gap-3"
                  >
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-red-900 text-sm leading-relaxed">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 7. SAFARI TIMINGS NOTE ─── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
              <div className="flex items-start gap-4">
                <Clock className="w-7 h-7 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-amber-900 mb-2">
                    Safari Timings
                  </h3>
                  <p className="text-amber-800 leading-relaxed">
                    Safari timings change with every season and are updated by the
                    Uttarakhand Forest Department regularly. Morning and afternoon
                    safari slots are available. Contact our team for the latest
                    timings applicable to your travel dates.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 8. ENTRY GATES ─── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>Entry Gates of Jim Corbett</SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              Each zone of Jim Corbett National Park is accessed through a
              designated entry gate. Your safari permit specifies the gate and zone
              for your visit.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
          >
            {entryGates.map((entry) => (
              <motion.div
                key={entry.gate}
                variants={cardVariants}
                className="bg-cream rounded-xl p-5 border border-earth-100 flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-forest-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-forest-900 text-sm">
                    {entry.gate}
                  </p>
                  <p className="text-earth-500 text-sm mt-0.5">{entry.zone}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className="bg-earth-50 border border-earth-200 rounded-xl p-5 flex items-start gap-3 max-w-2xl mx-auto">
              <Info className="w-5 h-5 text-earth-500 mt-0.5 flex-shrink-0" />
              <p className="text-earth-700 text-sm leading-relaxed">
                Distances from Ramnagar to each gate vary. Contact us for
                detailed directions and pickup arrangements from your
                accommodation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 9. PERMIT & BOOKING INFO ─── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>Permit &amp; Booking Information</SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              All safaris within Jim Corbett require a valid permit. Here is what
              you need to know about the booking process.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="max-w-3xl mx-auto space-y-4 mb-12"
          >
            {[
              'All safari permits are issued by the Uttarakhand Forest Department.',
              'Online permits can be booked through the official Corbett Tiger Reserve (CTR) website.',
              'Permits are zone-specific and date-specific \u2014 you must choose your zone and date at the time of booking.',
              'Dhikala permits are the most difficult to secure due to extremely high demand and limited capacity. Book well in advance.',
              'Indian nationals and foreign nationals have different permit categories with separate availability and pricing.',
            ].map((point, i) => (
              <motion.div
                key={i}
                variants={listItemVariants}
                className="flex items-start gap-3 bg-white rounded-xl p-4 border border-earth-100 shadow-sm"
              >
                <ShieldCheck className="w-5 h-5 text-forest-500 mt-0.5 flex-shrink-0" />
                <p className="text-earth-700 text-sm leading-relaxed">{point}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center"
          >
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white text-base font-semibold rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Let Us Handle the Paperwork &mdash; Contact Our Safari Expert
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── 10. FLORA OF JIM CORBETT ─── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>Flora of Jim Corbett</SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              Jim Corbett&apos;s forests are among the richest and most diverse in
              northern India. The vegetation ranges from dense Sal forests to
              riverine grasslands, supporting an extraordinary range of wildlife.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {floraData.map((plant) => (
              <motion.div
                key={plant.name}
                variants={cardVariants}
                className="bg-green-50 border border-green-100 rounded-xl p-5 hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start gap-3">
                  <Leaf className="w-5 h-5 text-forest-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-forest-900 text-sm mb-1">
                      {plant.name}
                    </p>
                    <p className="text-earth-600 text-sm leading-relaxed">
                      {plant.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── 11. RIVERS OF CORBETT ─── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>Rivers of Corbett</SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              The rivers flowing through and around Jim Corbett shape its
              landscape, support its aquatic biodiversity, and draw wildlife to
              their banks throughout the year.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {riversData.map((river) => (
              <motion.div
                key={river.name}
                variants={cardVariants}
                className="bg-white rounded-2xl p-6 border border-earth-100 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Waves className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-forest-900 mb-2">
                      {river.name}
                    </h4>
                    <p className="text-earth-700 text-sm leading-relaxed">
                      {river.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── 12. CONSERVATION & PROJECT TIGER ─── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeading center>
              Conservation &amp; Project Tiger
            </SectionHeading>
            <p className="text-earth-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
              Jim Corbett holds a historic place in India&apos;s conservation
              story. It was the first national park in the country to be part of
              Project Tiger, launched in 1973.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <motion.div
                variants={cardVariants}
                className="bg-forest-900 text-white rounded-2xl p-6 md:p-8"
              >
                <TreePine className="w-8 h-8 text-amber-400 mb-4" />
                <h4 className="font-heading text-xl font-bold mb-3">
                  A Pioneer in Tiger Conservation
                </h4>
                <p className="text-cream/80 text-sm leading-relaxed">
                  Jim Corbett was the very first national park in India to join
                  Project Tiger in 1973. This landmark initiative was designed to
                  protect the Royal Bengal Tiger from the brink of extinction
                  through dedicated reserves, anti-poaching patrols, and habitat
                  restoration.
                </p>
              </motion.div>

              <motion.div
                variants={cardVariants}
                className="bg-amber-50 border border-amber-200 rounded-2xl p-6 md:p-8"
              >
                <Droplets className="w-8 h-8 text-amber-600 mb-4" />
                <h4 className="font-heading text-xl font-bold text-forest-900 mb-3">
                  Growing Tiger Population
                </h4>
                <p className="text-earth-700 text-sm leading-relaxed">
                  The current tiger population in Corbett stands at 260 and
                  above, showing a consistent and encouraging upward trend. This
                  success is a testament to sustained conservation efforts over
                  decades.
                </p>
              </motion.div>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                {
                  title: 'Challenges',
                  text: 'Human-wildlife conflict along the park\u2019s boundaries, disruption of wildlife corridors due to development, and persistent poaching threats remain the key challenges facing Corbett\u2019s conservation efforts.',
                },
                {
                  title: 'Eco-Tourism as a Conservation Tool',
                  text: 'Responsible eco-tourism plays a vital role in supporting conservation. Revenue generated from park permits and tourism activities directly funds anti-poaching operations, habitat management, and community development around the park.',
                },
                {
                  title: 'How Tourists Contribute',
                  text: 'Every visitor contributes to Corbett\u2019s conservation through park entry fees, permit charges, and by practicing responsible tourism. Choosing ethical operators, following park rules, and spreading awareness all help protect this priceless ecosystem for future generations.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={listItemVariants}
                  className="bg-cream rounded-xl p-5 border border-earth-100"
                >
                  <h4 className="font-semibold text-forest-900 text-sm mb-1">
                    {item.title}
                  </h4>
                  <p className="text-earth-700 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── 13. CTA BANNER ─── */}
      <CTABanner
        title="Need Help Planning?"
        subtitle="Our local experts will craft your perfect Corbett itinerary — from permits to pickup to the perfect zone."
        showWhatsApp={true}
        showPhone={true}
      />
    </motion.div>
  )
}
