import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Car,
  Bus,
  Binoculars,
  Moon,
  Bird,
  Waves,
  TreePine,
  Camera,
  Fish,
  MapPin,
  CheckCircle,
  Snowflake,
  Sun,
  CloudRain,
  Leaf,
  ArrowRight,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import StatCounter from '../components/StatCounter'
import WildlifeCard from '../components/WildlifeCard'
import ZoneCard from '../components/ZoneCard'
import TestimonialCard from '../components/TestimonialCard'
import CTABanner from '../components/CTABanner'
import EnquiryForm from '../components/EnquiryForm'

import zones from '../data/zones'
import wildlife from '../data/wildlife'
import birds from '../data/birds'
import testimonials from '../data/testimonials'
import nearbyAttractions from '../data/nearbyAttractions'

/* ───────────────────── Shared Animation Helpers ───────────────────── */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: 'easeOut' },
}

/* ───────────────────── Section Heading Component ───────────────────── */

function SectionHeading({ children, center = true, sub }) {
  return (
    <motion.div {...fadeUp} className={center ? 'text-center' : ''}>
      <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest-900">
        {children}
      </h2>
      <div
        className={`w-16 h-1 bg-amber-500 rounded-full mt-4 mb-6 ${center ? 'mx-auto' : ''}`}
      />
      {sub && (
        <p className="text-earth-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          {sub}
        </p>
      )}
    </motion.div>
  )
}

/* ───────────────────── Highlights Data ───────────────────── */

const highlights = [
  {
    icon: Car,
    name: 'Jeep Safari',
    desc: 'Explore the core and buffer zones in open-top 4x4 Gypsys with expert naturalist guides.',
  },
  {
    icon: Bus,
    name: 'Canter Safari',
    desc: 'Join a shared 16-seater open-top canter ride through the legendary Dhikala zone.',
  },
  {
    icon: Binoculars,
    name: 'Elephant Safari',
    desc: 'Get up close with wildlife on elephant-back safaris in select zones of the park.',
  },
  {
    icon: Moon,
    name: 'Night Stay in Forest',
    desc: 'Spend unforgettable nights at forest rest houses deep inside the national park.',
  },
  {
    icon: Bird,
    name: 'Bird Watching',
    desc: 'Spot over 650 species of resident and migratory birds across diverse habitats.',
  },
  {
    icon: Waves,
    name: 'River Rafting',
    desc: 'Navigate the rapids of the Kosi River with thrilling white-water rafting adventures.',
  },
  {
    icon: TreePine,
    name: 'Nature Walks',
    desc: 'Guided walking safaris through the Sitabani buffer zone and surrounding forest trails.',
  },
  {
    icon: Camera,
    name: 'Photography Tours',
    desc: 'Specialised photography-focused safaris designed for the perfect wildlife shot.',
  },
  {
    icon: Fish,
    name: 'Fishing',
    desc: 'Enjoy catch-and-release angling for golden mahseer in the crystal-clear Ramganga River.',
  },
]

/* ───────────────────── Seasons Data ───────────────────── */

const seasons = [
  {
    name: 'Winter',
    months: 'November - February',
    icon: Snowflake,
    recommended: true,
    description:
      'Winter is the most popular and rewarding time to visit Jim Corbett. The deciduous trees shed their leaves, dramatically improving visibility across the forest floor and making wildlife spotting considerably easier. Migratory birds arrive in large numbers, turning the park into a birding paradise. The cool, crisp mornings create a magical atmosphere as mist drifts across the grasslands at dawn.',
    highlights: ['Best visibility for tiger sightings', 'Migratory bird season', 'Dhikala zone open', 'Pleasant weather for safaris'],
  },
  {
    name: 'Summer',
    months: 'March - June',
    icon: Sun,
    recommended: true,
    description:
      'Summer transforms Corbett into a wildlife photographer\'s dream. As water sources shrink, animals congregate around remaining waterholes and rivers, leading to extraordinary concentrations of wildlife in predictable locations. The thinned canopy and dry undergrowth offer the clearest views of the year. While the afternoons can be warm, the early morning and late afternoon safari slots remain productive and comfortable.',
    highlights: ['Animals gather at waterholes', 'Highest tiger sighting probability', 'Excellent photography conditions', 'Clear forest visibility'],
  },
  {
    name: 'Monsoon',
    months: 'July - September',
    icon: CloudRain,
    recommended: false,
    description:
      'The monsoon season brings Corbett to life with lush greenery, cascading waterfalls, and swollen rivers. Most core zones close during this period, but Jhirna and Dhela remain accessible for safaris. The forest regenerates with spectacular intensity, and the landscape transforms into an emerald paradise. This is the breeding season for many species, and the forest resonates with bird calls and amphibian choruses.',
    highlights: ['Lush green landscapes', 'Jhirna and Dhela zones open', 'Breeding season for wildlife', 'Fewer crowds and budget-friendly'],
  },
  {
    name: 'Post-Monsoon',
    months: 'October',
    icon: Leaf,
    recommended: false,
    description:
      'October marks the transition as the rains recede and the park begins reopening its core zones. The forest is at its greenest and most lush, with full rivers and active waterfalls creating a stunning backdrop. Wildlife is well-fed and active after the monsoon abundance. This brief window offers a unique combination of verdant scenery, refreshed habitats, and the excitement of the new safari season beginning.',
    highlights: ['Park zones begin reopening', 'Lush post-rain scenery', 'Active and well-fed wildlife', 'New safari season begins'],
  },
]

/* ───────────────────── Gallery Images ───────────────────── */

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=800&q=80',
    alt: 'Royal Bengal Tiger in grasslands',
  },
  {
    src: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80',
    alt: 'Asian Elephant herd at river',
  },
  {
    src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800&q=80',
    alt: 'Leopard resting on tree branch',
  },
  {
    src: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=800&q=80',
    alt: 'Dhikala grasslands at sunrise',
  },
  {
    src: 'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=800&q=80',
    alt: 'Great Hornbill in flight',
  },
  {
    src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
    alt: 'Misty hills of Durga Devi zone',
  },
  {
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
    alt: 'Sunlight through sal forest canopy',
  },
  {
    src: 'https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=800&q=80',
    alt: 'Spotted deer herd in morning light',
  },
]

/* ───────────────────── Stats Data ───────────────────── */

const stats = [
  { value: '520.8 sq km', label: 'Core Area', icon: 'MapPin' },
  { value: '260+', label: 'Tigers', icon: 'Shield' },
  { value: '650+', label: 'Bird Species', icon: 'Bird' },
  { value: '6', label: 'Safari Zones', icon: 'Map' },
  { value: '488+', label: 'Tree Species', icon: 'TreePine' },
  { value: '36+', label: 'Reptile Species', icon: 'Bug' },
  { value: '1936', label: 'Established', icon: 'Calendar' },
  { value: '1973', label: 'Project Tiger Since', icon: 'Award' },
]

/* ═══════════════════════════════════════════════════════════════════ */
/*                         HOME PAGE COMPONENT                        */
/* ═══════════════════════════════════════════════════════════════════ */

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ─────────── 1. HERO SECTION ─────────── */}
      <HeroSection
        title="Tiger Trail Safari"
        subtitle="Your Gateway to Jim Corbett National Park — Explore the Wild. Experience the Adventure."
        backgroundImage="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&h=1080&fit=crop&q=80"
        height="full"
        ctaText="Plan Your Safari"
        ctaLink="#enquiry"
      />

      {/* ─────────── 2. INTRODUCTION SECTION ─────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading>Discover Jim Corbett National Park</SectionHeading>

          <div className="mt-12 flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
            {/* Text */}
            <motion.div {...fadeUp} className="lg:w-3/5">
              <p className="text-earth-700 text-base md:text-lg leading-relaxed mb-6">
                Welcome to <strong className="text-forest-900">Jim Corbett National Park</strong> — India's first and oldest national park, established in 1936 as Hailey National Park to protect the endangered Bengal tiger and its habitat. Named after the legendary hunter-turned-conservationist Edward James "Jim" Corbett, this iconic reserve is located in the Nainital district of Uttarakhand, nestled at the foothills of the mighty Himalayas.
              </p>
              <p className="text-earth-700 text-base md:text-lg leading-relaxed mb-6">
                Spanning an impressive <strong className="text-forest-900">520.8 square kilometres of core area</strong> and an additional 797.72 square kilometres of buffer zone, Jim Corbett is part of the larger Corbett Tiger Reserve and serves as a critical corridor for wildlife movement between the Terai and the Himalayan foothills. The park is divided into five main tourist zones — Bijrani, Jhirna, Dhikala, Durga Devi, and Dhela — along with the Sitabani buffer zone, each offering a distinct terrain and wildlife experience.
              </p>
              <p className="text-earth-700 text-base md:text-lg leading-relaxed mb-6">
                As the <strong className="text-forest-900">birthplace of Project Tiger in 1973</strong>, Corbett holds a place of unparalleled significance in the history of wildlife conservation. The park is centred around the Ramganga River valley, whose waters sustain an extraordinary ecosystem of hills, riverine belts, marshes, expansive grasslands, and dense sal forests. The altitude ranges from 385 metres to 1,100 metres above sea level, creating a remarkable diversity of habitats that support over 260 tigers, 650 bird species, and hundreds of other mammals, reptiles, and amphibians.
              </p>
              <p className="text-earth-700 text-base md:text-lg leading-relaxed">
                Whether you are a first-time safari goer or a seasoned wildlife enthusiast, Jim Corbett promises an experience that is raw, real, and profoundly moving — a chance to witness nature at its most magnificent in one of the last great wild landscapes of the Indian subcontinent.
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-2/5"
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1615824996195-f780bba7cfab?w=800&q=80"
                  alt="Jim Corbett National Park landscape with sal forest and grasslands"
                  className="w-full h-[300px] md:h-[420px] object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-sm text-earth-500 mt-3 text-center italic">
                The lush sal forests and open grasslands of Jim Corbett National Park
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────── 3. LEGACY OF JIM CORBETT ─────────── */}
      <section className="py-16 md:py-24 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="max-w-4xl mx-auto bg-cream-dark rounded-2xl p-8 md:p-12 shadow-sm border border-forest-100"
          >
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-forest-900 mb-2">
              The Legacy of Jim Corbett
            </h2>
            <div className="w-16 h-1 bg-amber-500 rounded-full mt-3 mb-6" />

            <div className="space-y-5 text-earth-700 text-base md:text-lg leading-relaxed">
              <p>
                <strong className="text-forest-800">Edward James "Jim" Corbett (1875 - 1955)</strong> was born in Nainital and grew up in the forests that would one day bear his name. A legendary hunter who tracked and killed several infamous man-eating tigers and leopards terrorising the villages of Kumaon and Garhwal, Corbett's extraordinary courage and jungle craft made him a living legend in the hills of Uttarakhand.
              </p>
              <p>
                Yet it is his transformation from hunter to conservationist that defines his greatest legacy. Realising that the very tigers he had hunted were vanishing from the Indian landscape, Corbett became one of the earliest and most passionate advocates for wildlife preservation in India. He documented his extraordinary experiences in celebrated books — <em className="text-forest-800">Man-Eaters of Kumaon</em> and <em className="text-forest-800">The Man-Eating Leopard of Rudraprayag</em> — which captivated readers worldwide and brought international attention to the plight of India's wildlife.
              </p>
              <p>
                In 1956, a year after his passing, the park was renamed from Hailey National Park to <strong className="text-forest-800">Jim Corbett National Park</strong> in his honour — a tribute to the man who spent his life protecting the forests and their magnificent inhabitants. Visitors can explore Corbett's legacy further at the <strong className="text-forest-800">Corbett Museum in Kaladhungi</strong>, his restored winter home, which houses his personal effects, photographs, and first-edition books.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-forest-200">
              <blockquote className="text-forest-700 italic text-base md:text-lg font-heading">
                "The tiger is a large-hearted gentleman with boundless courage and when he is exterminated — as exterminated he will be unless public opinion rallies to his support — India will be the poorer by the loss of the finest of her fauna."
              </blockquote>
              <p className="text-earth-500 text-sm mt-3">— Jim Corbett, <em>My India</em></p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────── 4. QUICK HIGHLIGHTS — What Awaits You ─────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading sub="From thrilling jeep safaris and overnight stays deep inside the forest to birdwatching, river rafting, and photography tours — Jim Corbett offers adventures for every kind of explorer.">
            What Awaits You
          </SectionHeading>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="bg-forest-50 rounded-xl p-4 md:p-5 text-center hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-forest-100 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-forest-700" />
                  </div>
                  <h3 className="font-heading font-bold text-forest-900 text-sm md:text-base">
                    {item.name}
                  </h3>
                  <p className="text-earth-600 text-xs md:text-sm mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─────────── 5. WILDLIFE SECTION ─────────── */}
      <section className="py-16 md:py-24 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            sub="Jim Corbett is home to over 260 Royal Bengal Tigers, along with a remarkable diversity of mammals, reptiles, and amphibians. From the mighty Asian Elephant to the critically endangered Gharial, every safari brings the possibility of an unforgettable encounter."
          >
            Wildlife of Jim Corbett
          </SectionHeading>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {wildlife.slice(0, 12).map((animal) => (
              <WildlifeCard key={animal.id} animal={animal} />
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-10">
            <Link
              to="/wildlife"
              className="inline-flex items-center gap-2 px-8 py-3 bg-forest-700 hover:bg-forest-800 text-white font-semibold rounded-full transition-colors duration-200 shadow-md"
            >
              View All Wildlife
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─────────── 6. BIRDER'S PARADISE ─────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            sub="With over 650 species of resident and migratory birds recorded, Jim Corbett is one of the richest birding destinations in Asia. The best birding zones are Durga Devi, Sitabani, and along the Ramganga River, with the peak season from November to March."
          >
            A Birder's Paradise
          </SectionHeading>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {birds.slice(0, 8).map((bird, index) => (
              <motion.div
                key={bird.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="bg-forest-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={bird.image}
                    alt={bird.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  {bird.rpiority && bird.rpiority !== 'common' && (
                    <span
                      className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        bird.rpiority === 'rare'
                          ? 'bg-amber-500 text-white'
                          : 'bg-forest-600 text-white'
                      }`}
                    >
                      {bird.rpiority === 'rare' ? 'Rare' : 'Must-See'}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="font-heading font-bold text-forest-900 text-sm md:text-base leading-tight">
                    {bird.name}
                  </h4>
                  <p className="text-earth-500 text-xs italic mt-0.5">
                    {bird.scientificName}
                  </p>
                  <p className="text-earth-600 text-xs md:text-sm mt-2 line-clamp-2 leading-relaxed">
                    {bird.description}
                  </p>
                  {bird.bestMonths && (
                    <p className="text-xs text-forest-600 font-medium mt-2">
                      Best: {bird.bestMonths}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="mt-8 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-3 text-sm text-earth-600">
              <span className="px-3 py-1 bg-forest-50 rounded-full font-medium">Best Zones: Durga Devi, Sitabani, Ramganga River</span>
              <span className="px-3 py-1 bg-amber-50 rounded-full font-medium">Peak Season: November - March</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────── 7. SAFARI ZONES OVERVIEW ─────────── */}
      <section className="py-16 md:py-24 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            sub="Jim Corbett is divided into distinct safari zones, each with its own character, terrain, and wildlife specialities. Choose the zone that matches your interests and experience level."
          >
            Explore Our Safari Zones
          </SectionHeading>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {zones.map((zone) => (
              <ZoneCard key={zone.id} zone={zone} />
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-10">
            <Link
              to="/safari-zones"
              className="inline-flex items-center gap-2 px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-md"
            >
              View All Zones
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─────────── 8. SEASONS SECTION ─────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            sub="Each season transforms Jim Corbett into a different world, offering unique wildlife encounters, landscapes, and experiences throughout the year."
          >
            Jim Corbett Through the Seasons
          </SectionHeading>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {seasons.map((season, index) => {
              const Icon = season.icon
              return (
                <motion.div
                  key={season.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative bg-forest-50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
                >
                  {season.recommended && (
                    <span className="absolute -top-3 right-4 px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full shadow-sm">
                      Recommended
                    </span>
                  )}

                  <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-forest-700" />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-forest-900">
                    {season.name}
                  </h3>
                  <p className="text-amber-700 text-sm font-medium mt-1">
                    {season.months}
                  </p>

                  <p className="text-earth-600 text-sm mt-4 leading-relaxed flex-1">
                    {season.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-forest-100 space-y-2">
                    {season.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-earth-700"
                      >
                        <CheckCircle className="w-4 h-4 text-forest-500 shrink-0 mt-0.5" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─────────── 9. PARK STATISTICS ─────────── */}
      <section className="py-16 md:py-24 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading>Jim Corbett at a Glance</SectionHeading>
          <div className="mt-10">
            <StatCounter stats={stats} />
          </div>
        </div>
      </section>

      {/* ─────────── 10. GALLERY PREVIEW ─────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading sub="A glimpse into the breathtaking wildlife and landscapes of Jim Corbett National Park, captured through the lens of our explorers.">
            The Wild Through Our Lens
          </SectionHeading>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="rounded-lg overflow-hidden aspect-[4/3] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="text-center mt-10">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3 bg-forest-700 hover:bg-forest-800 text-white font-semibold rounded-full transition-colors duration-200 shadow-md"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─────────── 11. TESTIMONIALS ─────────── */}
      <section className="py-16 md:py-24 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading sub="Hear from travellers who explored Jim Corbett with Tiger Trail Safari and created memories that will last a lifetime.">
            What Our Explorers Say
          </SectionHeading>

          {/* Mobile: horizontal scroll */}
          <div className="mt-12 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar lg:hidden">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="snap-start shrink-0 w-[85vw] sm:w-[380px]"
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>

          {/* Desktop: grid */}
          <div className="mt-12 hidden lg:grid lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── 12. NEARBY ATTRACTIONS ─────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading sub="Extend your trip beyond the park boundaries and discover the rich cultural heritage, stunning landscapes, and thrilling adventures that surround Jim Corbett.">
            Explore Beyond the Park
          </SectionHeading>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyAttractions.map((attraction, index) => (
              <motion.div
                key={attraction.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-forest-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading text-lg font-bold text-forest-900">
                    {attraction.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs text-amber-700 font-medium mt-1">
                    <MapPin className="w-3 h-3" />
                    {attraction.distance}
                  </span>
                  <p className="text-earth-600 text-sm mt-3 leading-relaxed flex-1">
                    {attraction.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {attraction.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-0.5 bg-cream text-earth-700 text-xs rounded-full border border-earth-200"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── 13. CTA BANNER ─────────── */}
      <CTABanner
        title="Ready to Explore the Jungle?"
        subtitle="Talk to our safari expert today and plan your dream wildlife adventure!"
        showWhatsApp={true}
        showPhone={true}
      />

      {/* ─────────── 14. ENQUIRY SECTION ─────────── */}
      <section id="enquiry" className="py-16 md:py-24 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading sub="Let our safari experts craft the perfect Jim Corbett experience for you. Fill in the form and we will get back to you within 2 hours.">
            Plan Your Safari
          </SectionHeading>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left — Why contact us */}
            <motion.div {...fadeUp}>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-forest-900 mb-6">
                Why Book With Tiger Trail Safari?
              </h3>
              <ul className="space-y-4">
                {[
                  'Expert naturalist guides with 10+ years of experience in Jim Corbett',
                  'Guaranteed safari permits — we handle all bookings and paperwork',
                  'Customised itineraries for families, photographers, birders, and solo travellers',
                  'Handpicked accommodation options inside and outside the park',
                  'Complimentary pick-up and drop from Ramnagar railway station',
                  '24/7 WhatsApp support before, during, and after your trip',
                  'Best price guarantee — no hidden charges, transparent pricing',
                  'Small group sizes for a more intimate and personalised safari experience',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-forest-600 shrink-0 mt-0.5" />
                    <span className="text-earth-700 text-sm md:text-base leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-5 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-amber-800 text-sm md:text-base leading-relaxed">
                  <strong>Quick Tip:</strong> Safari permits for popular zones like Bijrani and Dhikala sell out weeks in advance, especially during the winter season (November - February). We recommend booking at least 2-3 weeks ahead to secure your preferred zone and dates.
                </p>
              </div>
            </motion.div>

            {/* Right — Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <EnquiryForm />
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
