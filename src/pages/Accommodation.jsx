import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Leaf,
  Bed,
  Utensils,
  Droplets,
  Zap,
  Info,
  Hotel,
  Tent,
  TreePine,
  Building,
  Home,
  MapPin,
  Star,
  Shield,
} from 'lucide-react'

import HeroSection from '../components/HeroSection'
import Breadcrumbs from '../components/Breadcrumbs'
import CTABanner from '../components/CTABanner'

const breadcrumbItems = [
  { label: 'Home', path: '/' },
  { label: 'Accommodation' },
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

const restHouses = [
  {
    id: 'dhikala',
    name: 'Dhikala Forest Lodge',
    tagline: 'The most legendary wildlife accommodation in India',
    image:
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=900&q=80',
    location: 'Deep inside the park, far from Dhangari Gate entry point',
    description:
      'Surrounded by the famous Chaur grassland with the Ramganga River flowing in the background, Dhikala is where the magic of Corbett truly comes alive. Elephants walk past the lodge regularly. Tigers roar at night, sending shivers down your spine. Sunrise over the grassland is one of India\'s most iconic wildlife experiences — a sweeping panorama of gold and green where sambar, hog deer, and wild elephants graze under the watchful eye of raptors circling above. The lodge has hosted naturalists, photographers, and wildlife lovers from around the world for decades, and its reputation as the finest wildlife stay in India is well-deserved.',
    accommodationTypes: [
      'Log Huts',
      'New Forest Rest House',
      'Old Forest Rest House',
      'Annexe',
      'Hutment',
    ],
    amenities: [
      { icon: Bed, label: 'Beds & Blankets' },
      { icon: Utensils, label: 'Dining Hall (Meals Provided)' },
      { icon: Droplets, label: 'Hot Water Available' },
      { icon: Zap, label: 'Electricity (Limited Hours)' },
    ],
    amenitiesNote:
      'Basic but functional — attached bathrooms, no AC or heater.',
    special:
      'Guests get exclusive jeep safaris into Dhikala range not accessible to day visitors.',
    highlightBadge: 'Most Sought-After',
    cta: 'Ask Us About Dhikala Lodge Availability',
  },
  {
    id: 'bijrani',
    name: 'Bijrani Rest House',
    tagline: 'Colonial-era charm in the heart of sal forest',
    image:
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900&q=80',
    location: 'Inside Bijrani zone, accessible from Amdanda Gate',
    description:
      'A beautiful colonial-era rest house surrounded by towering sal trees, Bijrani offers a peaceful and intimate jungle experience that feels like stepping back in time. Deer graze right outside the rest house, and the quiet here is profound — broken only by birdsong and the occasional alarm call of a langur spotting a predator. The architecture carries an old-world charm with well-maintained rooms that blend heritage with comfort. Quieter and more intimate than Dhikala, Bijrani is perfect for those who seek solitude and a genuine connection with the forest.',
    accommodationTypes: ['Forest Rest House Rooms'],
    amenities: [
      { icon: Bed, label: 'Comfortable Beds' },
      { icon: Utensils, label: 'Meals Provided' },
      { icon: Droplets, label: 'Hot Water' },
      { icon: Zap, label: 'Basic Electricity' },
    ],
    amenitiesNote:
      'Well-maintained rooms with attached bathrooms and old-world charm.',
    special:
      'Deer graze right outside. One of the most photogenic rest houses in Corbett.',
    highlightBadge: null,
    cta: 'Enquire About Bijrani Stay',
  },
  {
    id: 'jhirna',
    name: 'Jhirna Rest House',
    tagline: 'The only rest house open year-round — even in monsoon',
    image:
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900&q=80',
    location: 'Inside Jhirna zone',
    description:
      'Jhirna holds a unique distinction — it is the only forest rest house in Jim Corbett that remains open throughout the year, including during the monsoon season when the rest of the park is closed. Surrounded by mixed deciduous forest and rocky terrain, the landscape here is dramatic and different from the flat grasslands of Dhikala. The zone is rich in wildlife, with frequent sightings of elephants, leopards, and various deer species. For those wanting a guaranteed jungle stay at any time of the year, Jhirna is the answer.',
    accommodationTypes: ['Forest Rest House Rooms'],
    amenities: [
      { icon: Bed, label: 'Beds & Blankets' },
      { icon: Utensils, label: 'Meals Available' },
      { icon: Droplets, label: 'Hot Water' },
      { icon: Zap, label: 'Electricity' },
    ],
    amenitiesNote:
      'Functional rooms with attached bathrooms. Open all 12 months.',
    special:
      'Year-round availability — perfect for monsoon jungle experiences when other zones are closed.',
    highlightBadge: 'Open Year-Round',
    cta: 'Check Jhirna Availability',
  },
  {
    id: 'sultan',
    name: 'Sultan Rest House',
    tagline: 'One of the most secluded stays in any Indian national park',
    image:
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&q=80',
    location: 'Between Dhangari and Dhikala, deep inside the park',
    description:
      'Tucked away on the road between Dhangari Gate and Dhikala, Sultan is a small, intimate rest house that offers a true wilderness experience with minimal other tourists around. The remoteness of this location is its greatest strength — you are completely immersed in the jungle, with nothing but forest in every direction. The silence here is absolute, punctuated only by the sounds of the wild. It is one of the most secluded accommodation options in any Indian national park, ideal for those who want to experience the raw, untouched core of Corbett.',
    accommodationTypes: ['Small Rest House Rooms'],
    amenities: [
      { icon: Bed, label: 'Basic Beds' },
      { icon: Utensils, label: 'Meals Arranged' },
      { icon: Droplets, label: 'Hot Water' },
      { icon: Zap, label: 'Limited Electricity' },
    ],
    amenitiesNote: 'Minimal, rustic accommodation. Very limited capacity.',
    special:
      'Extremely remote and intimate. Minimal tourists. A true wilderness immersion.',
    highlightBadge: 'Most Secluded',
    cta: 'Ask About Sultan Rest House',
  },
  {
    id: 'gairal',
    name: 'Gairal Rest House',
    tagline: 'Right on the Ramganga riverbank — scenery like nowhere else',
    image:
      'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=900&q=80',
    location: 'Near Ramganga River, deep inside the park',
    description:
      'Gairal is arguably the most scenic rest house location in all of Jim Corbett National Park. Perched right on the banks of the Ramganga River, you wake up to the gentle sound of flowing water, with the possibility of spotting mugger crocodiles basking on the rocks and smooth-coated otters playing in the shallows. The surrounding forest is dense and rich with birdlife. The capacity here is extremely limited, making it one of the most exclusive and sought-after stays. If you are a nature photographer or simply someone who values beauty and solitude above all, Gairal is your place.',
    accommodationTypes: ['Rest House Rooms'],
    amenities: [
      { icon: Bed, label: 'Basic Beds' },
      { icon: Utensils, label: 'Meals Provided' },
      { icon: Droplets, label: 'Water Available' },
      { icon: Zap, label: 'Limited Electricity' },
    ],
    amenitiesNote:
      'Very basic and rustic. Extremely limited capacity — book well in advance.',
    special:
      'Wake up to river sounds and potential crocodile and otter sightings from the rest house itself.',
    highlightBadge: 'Most Scenic',
    cta: 'Enquire About Gairal Stay',
  },
]

const popularAreas = [
  {
    name: 'Dhikuli',
    description:
      'The resort hub near Bijrani gate. Home to many luxury and mid-range resorts, Dhikuli is the most popular area for tourists with a wide range of accommodation options, restaurants, and easy access to safari gates.',
    highlight: 'Most Popular',
  },
  {
    name: 'Ramnagar Town',
    description:
      'Budget-friendly hotels close to the railway station, making it convenient for early morning safari departures. A practical base for travelers who prioritize affordability and connectivity.',
    highlight: 'Budget-Friendly',
  },
  {
    name: 'Kyari / Marchula',
    description:
      'Offbeat stays along the river with peaceful riverside camps, boutique properties, and a quieter atmosphere away from the tourist crowds. Ideal for those seeking tranquility and nature immersion.',
    highlight: 'Offbeat',
  },
  {
    name: 'Mohaan',
    description:
      'Near the Durga Devi gate entrance, Mohaan offers peaceful stays surrounded by dense forest. A favorite among birdwatchers and nature lovers who want to be close to the Himalayan foothills zone.',
    highlight: 'Nature Lovers',
  },
]

const accommodationCategories = [
  {
    icon: Hotel,
    name: 'Luxury Resorts',
    description:
      'Pool, spa, fine dining, and stunning jungle views. For those who want the comfort of a five-star experience paired with the thrill of wilderness right at their doorstep.',
  },
  {
    icon: Tent,
    name: 'Riverside Camps',
    description:
      'Tented luxury camps along the Kosi River with bonfire evenings, BBQ dinners, and star-gazing nights. A glamping experience that brings you close to nature without sacrificing comfort.',
  },
  {
    icon: TreePine,
    name: 'Jungle Lodges',
    description:
      'Mid-range properties close to park gates offering a good balance of comfort and budget. Well-equipped rooms, in-house dining, and knowledgeable staff to guide your safari plans.',
  },
  {
    icon: Building,
    name: 'Budget Hotels',
    description:
      'Clean, comfortable, and affordable stays in and around Ramnagar town. Perfect for solo travelers, backpackers, and groups who want to spend more on safaris and less on accommodation.',
  },
  {
    icon: Home,
    name: 'Homestays',
    description:
      'Experience the warmth of local Kumaoni hospitality with home-cooked meals, personal attention, and authentic cultural exchange. A charming alternative to commercial stays.',
  },
]

function AmenityPill({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 bg-cream px-3 py-1.5 rounded-full text-sm">
      <Icon className="w-4 h-4 text-forest-500 flex-shrink-0" />
      <span className="text-forest-900 font-medium">{label}</span>
    </div>
  )
}

function RestHouseCard({ house, index }) {
  const isOdd = index % 2 === 0

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      <div
        className={`flex flex-col ${
          isOdd ? 'lg:flex-row' : 'lg:flex-row-reverse'
        }`}
      >
        {/* Image */}
        <div className="w-full lg:w-1/2 flex-shrink-0 relative">
          <img
            src={house.image}
            alt={house.name}
            className="w-full aspect-video lg:aspect-auto lg:h-full object-cover"
            loading="lazy"
          />
          {house.highlightBadge && (
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full shadow-md bg-amber-500 text-white">
                <Star className="w-3.5 h-3.5" />
                {house.highlightBadge}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 p-6 md:p-8">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-1">
            {house.name}
          </h3>
          <p className="text-earth-500 italic text-base mb-4">
            {house.tagline}
          </p>

          {/* Location */}
          <div className="flex items-start gap-2 mb-4">
            <MapPin className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-earth-700">{house.location}</p>
          </div>

          {/* Description */}
          <p className="text-earth-700 leading-relaxed text-sm mb-5">
            {house.description}
          </p>

          {/* Accommodation Types */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-earth-600 uppercase tracking-wide mb-2">
              Room Types
            </p>
            <div className="flex flex-wrap gap-2">
              {house.accommodationTypes.map((type) => (
                <span
                  key={type}
                  className="bg-forest-50 text-forest-700 px-3 py-1 rounded-full text-xs font-medium"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-earth-600 uppercase tracking-wide mb-2">
              Amenities
            </p>
            <div className="flex flex-wrap gap-2">
              {house.amenities.map((amenity) => (
                <AmenityPill
                  key={amenity.label}
                  icon={amenity.icon}
                  label={amenity.label}
                />
              ))}
            </div>
            <p className="text-xs text-earth-500 mt-2 italic">
              {house.amenitiesNote}
            </p>
          </div>

          {/* Special Note */}
          <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-3 mb-5">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-amber-900 text-sm leading-relaxed">
                {house.special}
              </p>
            </div>
          </div>

          {/* CTA */}
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-md hover:shadow-lg text-sm"
          >
            {house.cta}
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function Accommodation() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO SECTION */}
      <HeroSection
        title="Sleep in the Jungle"
        subtitle="Night Stays in Jim Corbett — Where the Wild Comes to You"
        backgroundImage="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80"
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
              Stay Where the Wild Things Are
            </h2>
            <div className="w-20 h-1 bg-amber-600 rounded-full mb-8" />

            <div className="max-w-4xl space-y-6">
              <p className="text-earth-700 text-lg leading-relaxed">
                Imagine waking up to the alarm call of a barking deer echoing
                through sal trees, the distant trumpet of a wild elephant
                crossing the Ramganga River, and if you are truly lucky, the
                bone-deep resonance of a tiger roaring in the darkness just
                beyond your window. Staying inside Jim Corbett National Park is
                not just accommodation — it is an experience that rewires your
                senses. The forest rest houses, managed by the Uttarakhand
                Forest Department, are government-run properties nestled deep
                inside the park boundaries, offering a proximity to wildlife
                that no luxury resort outside the gates can ever match.
              </p>
              <p className="text-earth-700 text-lg leading-relaxed">
                Staying inside the park is a privilege, not a given. Rooms are
                extremely limited, demand is relentless — especially for
                Dhikala, which remains one of the most sought-after wildlife
                stays in all of India. Bookings are managed through official
                channels or authorized agents, and planning well in advance is
                essential. The experience is rustic and raw: there are no
                televisions, no room service menus, no infinity pools. What you
                get instead is infinitely more valuable — the forest itself,
                unfiltered, right at your doorstep. It is an absolutely
                unforgettable experience that every wildlife lover must have at
                least once in their lifetime.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. FOREST REST HOUSES INSIDE THE PARK */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Leaf className="w-7 h-7 text-forest-500" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900">
                Forest Rest Houses Inside the Park
              </h2>
            </div>
            <div className="w-20 h-1 bg-amber-600 rounded-full mx-auto mb-4" />
            <p className="text-earth-500 text-lg max-w-2xl mx-auto">
              Government-run stays deep inside the national park — where
              wildlife walks past your window and the jungle is your backyard.
            </p>
          </motion.div>

          <div className="space-y-12">
            {restHouses.map((house, index) => (
              <RestHouseCard key={house.id} house={house} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BOOKING NOTE BOX */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="bg-forest-50 border border-forest-200 rounded-xl p-6 md:p-8"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-forest-100 rounded-full flex items-center justify-center">
                <Info className="w-5 h-5 text-forest-700" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-forest-900 mb-2">
                  Important Booking Information
                </h3>
                <p className="text-forest-800 leading-relaxed">
                  All forest rest house bookings are managed by the Uttarakhand
                  Forest Department. Availability is limited and demand is
                  extremely high, especially for Dhikala. We recommend booking
                  well in advance — ideally several weeks to months before your
                  planned visit. Our team handles the entire permit and
                  accommodation booking process for you, end to end, completely
                  hassle-free. Just tell us your preferred dates, and we will
                  take care of the rest.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. OUTSIDE THE PARK — RAMNAGAR AND SURROUNDINGS */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Outside the Park — Ramnagar & Surroundings
            </h2>
            <div className="w-20 h-1 bg-amber-600 rounded-full mb-8" />
            <p className="text-earth-700 text-lg leading-relaxed max-w-4xl">
              Beyond the park gates, a vibrant ecosystem of accommodation
              options awaits — from lavish jungle resorts with swimming pools
              and spa treatments to cozy riverside camps, budget-friendly
              hotels, and warm homestays run by local families. Whether you
              want five-star luxury or a simple, comfortable base for your
              safari adventures, the areas surrounding Jim Corbett have
              something for every traveler and every budget.
            </p>
          </motion.div>

          {/* Popular Areas */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="mb-16"
          >
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-2">
              Popular Areas to Stay
            </h3>
            <div className="w-16 h-1 bg-amber-600 rounded-full mb-8" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {popularAreas.map((area) => (
                <motion.div
                  key={area.name}
                  variants={cardVariants}
                  className="bg-white rounded-xl shadow-md p-6 border border-cream-dark/50 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-heading text-xl font-bold text-forest-900">
                      {area.name}
                    </h4>
                    <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                      {area.highlight}
                    </span>
                  </div>
                  <p className="text-earth-700 text-sm leading-relaxed">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Accommodation Categories */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-2">
              Types of Accommodation
            </h3>
            <div className="w-16 h-1 bg-amber-600 rounded-full mb-8" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {accommodationCategories.map((category) => {
                const Icon = category.icon
                return (
                  <motion.div
                    key={category.name}
                    variants={cardVariants}
                    className="bg-white rounded-xl shadow-md p-6 border border-cream-dark/50 hover:shadow-lg transition-shadow duration-300 group"
                  >
                    <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-forest-100 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-forest-600" />
                    </div>
                    <h4 className="font-heading text-xl font-bold text-forest-900 mb-2">
                      {category.name}
                    </h4>
                    <p className="text-earth-700 text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <CTABanner
        title="Need Help Choosing Your Stay?"
        subtitle="Our team will recommend the perfect accommodation based on your budget, preferences, and travel dates."
        showWhatsApp={true}
        showPhone={true}
      />
    </motion.div>
  )
}
