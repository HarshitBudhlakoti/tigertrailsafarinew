import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Car,
  Bus,
  Mountain,
  Bird,
  Waves,
  TreePine,
  Fish,
  Camera,
  Tent,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  Calendar,
  Gauge,
  Timer,
  ArrowRight,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import Breadcrumbs from '../components/Breadcrumbs'
import CTABanner from '../components/CTABanner'

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Activities & Adventures' },
]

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
      staggerChildren: 0.06,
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

const activities = [
  {
    id: 'jeep-safari',
    title: 'Jeep Safari',
    icon: Car,
    image:
      'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=900&q=80',
    tagline: 'The classic way to explore tiger territory',
    pills: [
      { icon: Timer, text: '3-4 hours per safari' },
      { icon: Calendar, text: 'Seasonal timings' },
      { icon: Users, text: '6 passengers + guide' },
    ],
    description:
      'The open-top 4x4 Maruti Gypsy ride is the quintessential Jim Corbett experience. Each safari takes you deep into the forest zones, driving through towering sal forests, crossing rocky riverbeds, and navigating winding jungle trails. A professional naturalist guide accompanies every vehicle, tracking animal calls, identifying pugmarks, and maximizing your chances of a wildlife encounter. Morning and afternoon safaris are available, though exact timings are seasonal and determined by the forest department.',
    zones: [
      'Bijrani',
      'Jhirna',
      'Dhikala (overnight guests only)',
      'Durga Devi',
      'Dhela',
    ],
    zonesLabel: 'Available Zones',
    whatToCarry: [
      'Binoculars for distant sightings',
      'Camera with zoom lens (200mm+)',
      'Water bottle and light snacks',
      'Sunscreen and wide-brimmed hat',
      'Neutral-colored clothing (olive, brown, khaki — no bright colors)',
    ],
    seasonalNote: true,
  },
  {
    id: 'canter-safari',
    title: 'Canter Safari',
    icon: Bus,
    image:
      'https://images.unsplash.com/photo-1504173010664-32509aeebb62?w=900&q=80',
    tagline: 'The Dhikala grassland experience by open bus',
    pills: [
      { icon: Timer, text: 'Full day trip' },
      { icon: MapPin, text: 'Dhikala zone only' },
      { icon: Users, text: '16-20 passengers' },
    ],
    description:
      'The canter safari is a large, open-roof vehicle that operates exclusively in the legendary Dhikala zone. You enter the park in the morning and return by evening, spending the entire day immersed in the vast Dhikala grasslands, the Ramganga reservoir, and the Patli Dun valley. This is where massive elephant herds graze in the open, mugger crocodiles bask on the riverbanks, and the chances of a tiger sighting across the expansive grassland are always alive. The canter safari is a day trip only — overnight stays in Dhikala are not available with this option. It is an excellent alternative when Dhikala jeep permits are unavailable, offering the same iconic landscape at a more accessible price point.',
    highlights: [
      'Famous Dhikala grassland and Ramganga reservoir views',
      'Massive elephant herds and basking crocodiles',
      'Potential tiger sighting across open grasslands',
      'Great option when Dhikala jeep permits are unavailable',
      'Day trip only — cannot stay overnight with canter',
    ],
    seasonalNote: true,
  },
  {
    id: 'elephant-safari',
    title: 'Elephant Safari',
    icon: Mountain,
    image:
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=900&q=80',
    tagline: 'The traditional way to explore the Indian jungle',
    pills: [
      { icon: Calendar, text: 'Seasonal & limited' },
      { icon: Gauge, text: 'Subject to availability' },
    ],
    description:
      'Riding elephant-back through the forest is the most traditional way of exploring Indian jungles, and Jim Corbett was one of the last parks to offer this unique experience. From atop an elephant, you gain a completely different perspective of the forest — elevated above the undergrowth, silent in movement, and able to access terrain where jeeps simply cannot go. Elephants can navigate dense thickets, cross deeper streams, and approach wildlife without causing the same alarm that a motor vehicle does.',
    highlights: [
      'Unique elevated perspective of the forest',
      'Elephants can access terrain where jeeps cannot go',
      'Traditional method of exploring Indian jungles',
      'Availability limited in recent years — check with our team',
      'Contact us for current availability status before planning',
    ],
    seasonalNote: false,
    specialNote:
      'Elephant safari availability has been limited in recent years due to policy changes. Please contact our team to check the current status before including this in your itinerary.',
  },
  {
    id: 'bird-watching',
    title: 'Bird Watching Tours',
    icon: Bird,
    image:
      'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=900&q=80',
    tagline: '650+ species in a designated Important Bird Area',
    pills: [
      { icon: Calendar, text: 'Best: Nov to March' },
      { icon: MapPin, text: 'Durga Devi, Sitabani, Rivers' },
      { icon: Gauge, text: 'All skill levels' },
    ],
    description:
      'Jim Corbett National Park is a designated Important Bird Area (IBA) with over 650 recorded species, making it one of the richest birding destinations in Asia. From the dramatic Great Hornbill soaring over the canopy to the elusive Wallcreeper clinging to riverside cliffs, the park offers extraordinary sightings for both casual birdwatchers and serious listers. The best birding zones are Durga Devi (for Himalayan foothill species), Sitabani (no permit needed, excellent for forest birds), and the banks of the Kosi and Ramganga rivers for waterfowl and raptors. Dedicated birding guides with extensive local knowledge are available to ensure you make the most of every outing.',
    mustSee: [
      'Great Hornbill',
      "Pallas's Fish Eagle",
      'Wallcreeper',
      'Crested Serpent Eagle',
      'Red Junglefowl',
      'Ibisbill',
      'Long-tailed Broadbill',
      'Tawny Fish Owl',
    ],
    whatToCarry: [
      'Binoculars (8x42 or 10x42 recommended)',
      'Field guide to Indian birds',
      'Camera with 400mm+ lens for photography',
      'Notebook for recording sightings',
    ],
    seasonalNote: false,
  },
  {
    id: 'river-rafting',
    title: 'River Rafting on Kosi River',
    icon: Waves,
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?w=900&q=80',
    tagline: 'Splash through rapids with jungle-lined banks',
    pills: [
      { icon: Timer, text: '1-2 hours' },
      { icon: Gauge, text: 'Grade I-II (beginner)' },
      { icon: Calendar, text: 'Post-monsoon & spring' },
    ],
    description:
      'The Kosi River near Ramnagar offers an exhilarating rafting experience that combines the thrill of whitewater with the stunning beauty of the Corbett landscape. With Grade I-II rapids, this stretch is ideal for beginners and families while still delivering plenty of fun splashes and exciting moments. The river winds through jungle-lined banks, offering glimpses of birdlife and lush vegetation as you paddle through each rapid. After the monsoon and during spring, the river flow is at its best — strong enough for exciting rapids but safe enough for first-timers. This is a refreshing adventure to complement your safari experience.',
    highlights: [
      'Grade I-II rapids — safe for families and beginners',
      'Scenic jungle-lined river banks',
      'Refreshing adventure to complement safari trips',
      'Professional rafting guides and safety equipment provided',
      'Location near Ramnagar — easy to access',
    ],
    seasonalNote: false,
  },
  {
    id: 'nature-walks',
    title: 'Nature & Jungle Walks',
    icon: TreePine,
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80',
    tagline: 'No engine noise — just the pure sounds of the jungle',
    pills: [
      { icon: MapPin, text: 'Sitabani & resort areas' },
      { icon: Gauge, text: 'Easy — all ages' },
      { icon: Users, text: 'Families & nature lovers' },
    ],
    description:
      'For those who want to experience the jungle at a slower pace, guided nature walks offer an intimate connection with the forest that no vehicle can provide. In the Sitabani zone (which requires no entry permit), experienced local naturalists lead you along forest trails, teaching you to identify tree species, read animal tracks in the mud, recognize bird calls, discover medicinal plants used by local communities, and understand the intricate ecology that makes this jungle thrive. Without the rumble of an engine, you hear every rustle of leaves, every distant alarm call, and every birdsong — an entirely different sensory experience from a jeep safari.',
    highlights: [
      'Sitabani zone requires no entry permit',
      'Learn tree identification and animal tracking',
      'Discover medicinal plants and jungle ecology',
      'Pure jungle sounds — no vehicle noise',
      'Perfect for families, photographers, and nature enthusiasts',
      'Guided by experienced local naturalists',
    ],
    seasonalNote: false,
  },
  {
    id: 'fishing',
    title: 'Fishing & Angling',
    icon: Fish,
    image:
      'https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?w=900&q=80',
    tagline: 'Battle the legendary Golden Mahseer — Tiger of the River',
    pills: [
      { icon: Calendar, text: 'Best: Winters' },
      { icon: MapPin, text: 'Ramganga & Kosi Rivers' },
      { icon: Gauge, text: 'Permits required' },
    ],
    description:
      'The rivers around Jim Corbett are home to some of the most prized freshwater game fish in the world. The Golden Mahseer, often called the "Tiger of the River," is a powerful, fight-heavy fish that has drawn anglers from across the globe to these waters for over a century. The Ramganga River (with proper permits) and Kosi River offer excellent angling spots, where you can also target the formidable Goonch Catfish and, in higher stretches, Trout. A strict catch-and-release policy is followed to protect these incredible species. Fishing permits are mandatory and must be arranged in advance. For passionate anglers, landing a Golden Mahseer in the shadow of the Himalayan foothills is a genuine bucket-list experience.',
    highlights: [
      'Golden Mahseer — a bucket-list catch for anglers worldwide',
      'Goonch Catfish and Trout in select stretches',
      'Strict catch-and-release conservation policy',
      'Permits mandatory — arranged in advance',
      'Best during winter months when water is clear',
    ],
    seasonalNote: false,
  },
  {
    id: 'photography',
    title: 'Photography Tours',
    icon: Camera,
    image:
      'https://images.unsplash.com/photo-1500463959177-e0869687df26?w=900&q=80',
    tagline: 'Capture the wild — from misty mornings to golden hour',
    pills: [
      { icon: Timer, text: 'Extended safari sessions' },
      { icon: Calendar, text: 'Best: Early morning & late afternoon' },
      { icon: Gauge, text: 'All skill levels' },
    ],
    description:
      'Jim Corbett is a photographer\'s paradise, and our dedicated photography tours are designed to maximize your time at prime locations — waterholes where animals gather, known animal corridors, and forest clearings where the light filters through the canopy in spectacular ways. Unlike standard safaris, photography-focused outings prioritize patience and positioning over covering maximum ground. The misty winter mornings at Dhikala are legendary among wildlife photographers, creating ethereal conditions where elephants and deer emerge from the fog like apparitions. Specialized photography hides are available at select locations, allowing you to shoot from a concealed position at extremely close range.',
    whatToCarry: [
      'DSLR or mirrorless camera with 100-400mm or 150-600mm lens',
      'Monopod or beanbag for vehicle support (no tripods in vehicles)',
      'Extra batteries and memory cards',
      'Lens cleaning kit for dusty conditions',
    ],
    highlights: [
      'Extended time at waterholes and animal corridors',
      'Misty winter mornings at Dhikala — legendary conditions',
      'Specialized photography hides at select locations',
      'Early morning and late afternoon golden light sessions',
      'Patience-focused approach for the best shots',
    ],
    seasonalNote: true,
  },
  {
    id: 'camping',
    title: 'Camping Near Corbett',
    icon: Tent,
    image:
      'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=900&q=80',
    tagline: 'Bonfires, stargazing, and the sounds of the jungle at night',
    pills: [
      { icon: Calendar, text: 'Best: Oct to March' },
      { icon: Users, text: 'Groups, families, corporates' },
      { icon: MapPin, text: 'Kosi River & Sitabani edge' },
    ],
    description:
      'Camping near Jim Corbett is an experience that extends the adventure well beyond the safari. Riverside camps along the Kosi River and jungle-edge camps near Sitabani offer a chance to sleep within earshot of the forest, with the sounds of crickets, owls, and distant animal calls as your nighttime soundtrack. With minimal light pollution in this region, the stargazing is extraordinary — the Milky Way is clearly visible on clear winter nights. Evenings are spent around a crackling bonfire with barbecue dinners, sharing stories of the day\'s sightings and soaking in the stillness of the jungle night. Camp options range from luxury glamping with comfortable beds and attached washrooms to more basic tent setups for those who want a rugged, authentic experience.',
    highlights: [
      'Riverside camps along Kosi River',
      'Jungle-edge camps near Sitabani',
      'Bonfire nights with BBQ dinner',
      'Extraordinary stargazing — minimal light pollution',
      'Options from luxury glamping to basic tents',
      'Perfect for groups, families, and corporate retreats',
    ],
    seasonalNote: false,
  },
]

function InfoPill({ icon: Icon, text }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-cream-dark text-earth-700 px-3 py-1.5 rounded-full text-sm font-medium">
      <Icon className="w-3.5 h-3.5 text-amber-600" />
      {text}
    </span>
  )
}

function ActivitySection({ activity, index }) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="scroll-mt-8"
      id={activity.id}
    >
      <div
        className={`flex flex-col ${
          isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
        } gap-8 lg:gap-12 items-start`}
      >
        {/* Image */}
        <div className="w-full lg:w-1/2 flex-shrink-0">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img
              src={activity.image}
              alt={activity.title}
              className="w-full aspect-video object-cover"
              loading="lazy"
            />
            {/* Icon badge */}
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center justify-center w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-md">
                <activity.icon className="w-5 h-5 text-forest-700" />
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2">
          {/* Title */}
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-1">
            {activity.title}
          </h3>

          {/* Tagline */}
          <p className="text-earth-500 italic text-base mb-4">
            {activity.tagline}
          </p>

          {/* Info Pills */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-5"
          >
            {activity.pills.map((pill, i) => (
              <motion.div key={i} variants={pillVariant}>
                <InfoPill icon={pill.icon} text={pill.text} />
              </motion.div>
            ))}
          </motion.div>

          {/* Description */}
          <p className="text-earth-700 leading-relaxed mb-6">
            {activity.description}
          </p>

          {/* Zones (Jeep Safari) */}
          {activity.zones && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-earth-600 uppercase tracking-wide mb-3">
                {activity.zonesLabel}
              </h4>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {activity.zones.map((zone) => (
                  <motion.span
                    key={zone}
                    variants={pillVariant}
                    className="bg-forest-50 text-forest-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {zone}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          )}

          {/* Must-See Species (Bird Watching) */}
          {activity.mustSee && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-earth-600 uppercase tracking-wide mb-3">
                Must-See Species
              </h4>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {activity.mustSee.map((species) => (
                  <motion.span
                    key={species}
                    variants={pillVariant}
                    className="bg-forest-50 text-forest-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {species}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          )}

          {/* Highlights */}
          {activity.highlights && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-earth-600 uppercase tracking-wide mb-3">
                Highlights
              </h4>
              <ul className="space-y-2">
                {activity.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-forest-500 mt-0.5 flex-shrink-0" />
                    <span className="text-earth-700 text-sm leading-relaxed">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* What to Carry */}
          {activity.whatToCarry && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-earth-600 uppercase tracking-wide mb-3">
                What to Carry
              </h4>
              <ul className="space-y-2">
                {activity.whatToCarry.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-earth-700 text-sm leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Special Note */}
          {activity.specialNote && (
            <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-amber-900 text-sm italic leading-relaxed">
                  {activity.specialNote}
                </p>
              </div>
            </div>
          )}

          {/* Seasonal timings note */}
          {activity.seasonalNote && (
            <p className="text-earth-500 text-xs italic mb-5">
              Timings vary by season — contact our team for current schedules
            </p>
          )}

          {/* CTA Button */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-md hover:shadow-lg text-sm"
          >
            Contact Us for Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Divider */}
      {index < activities.length - 1 && (
        <div className="mt-16 mb-0">
          <div className="h-px bg-gradient-to-r from-transparent via-earth-200 to-transparent" />
        </div>
      )}
    </motion.div>
  )
}

export default function Activities() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO SECTION */}
      <HeroSection
        title="Beyond the Safari"
        subtitle="Adventures & Experiences in Jim Corbett"
        backgroundImage="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80"
        height="medium"
      />

      {/* 2. BREADCRUMBS */}
      <Breadcrumbs items={breadcrumbItems} />

      {/* 3. INTRO SECTION */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Activities & Adventures
            </h2>
            <div className="w-20 h-1 bg-amber-600 rounded-full mb-8" />

            <p className="text-earth-700 text-lg leading-relaxed max-w-4xl">
              Jim Corbett isn't just about safaris. The region surrounding
              India's oldest national park offers adventures for every kind of
              traveler — from heart-pounding jeep rides through tiger territory
              to peaceful riverside angling, from dedicated birding expeditions
              that have recorded over 650 species to camping under a canopy of
              stars with zero light pollution. Whether you seek adrenaline or
              tranquility, the Corbett landscape delivers experiences that stay
              with you long after you leave.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. ACTIVITY SECTIONS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Choose Your Adventure
            </h2>
            <div className="w-20 h-1 bg-amber-600 rounded-full mx-auto mb-4" />
            <p className="text-earth-500 text-lg max-w-2xl mx-auto">
              Nine distinct experiences, each offering a unique way to connect
              with the wild landscape of Jim Corbett National Park.
            </p>
          </motion.div>

          <div className="space-y-16">
            {activities.map((activity, index) => (
              <ActivitySection
                key={activity.id}
                activity={activity}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. GENERAL TIMINGS NOTE */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 md:p-8 max-w-4xl mx-auto">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 rounded-full">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-forest-900 mb-3">
                    A Note on Activity Timings
                  </h3>
                  <p className="text-earth-700 leading-relaxed">
                    All activity timings are seasonal and updated regularly by
                    the forest department. Morning and afternoon slots are
                    available for safaris. River rafting, nature walks, and other
                    outdoor activities also follow seasonal schedules based on
                    weather, water levels, and daylight hours. Contact our team
                    for the latest schedule applicable to your travel dates — we
                    will ensure you have the most accurate and up-to-date
                    information for planning your trip.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. CTA BANNER */}
      <CTABanner
        title="Ready for Your Jungle Adventure?"
        subtitle="Tell us your interests and we'll craft the perfect Corbett experience for you!"
        showWhatsApp={true}
        showPhone={true}
      />
    </motion.div>
  )
}
