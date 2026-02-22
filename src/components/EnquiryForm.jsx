import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, MessageCircle } from 'lucide-react'

const safariZones = [
  'Bijrani',
  'Jhirna',
  'Dhikala',
  'Durga Devi',
  'Sitabani',
  'Dhela',
]

const accommodationOptions = [
  'No Preference',
  'Inside Park',
  'Outside Park',
]

const interestOptions = [
  'Tiger Safari',
  'Bird Watching',
  'Night Stay',
  'River Rafting',
  'Photography',
  'Family Trip',
  'Corporate/Group',
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
}

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

const successVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const inputClasses =
  'w-full border border-gray-300 rounded-lg p-3 font-body text-forest-900 placeholder:text-gray-400 focus:border-forest-500 focus:ring-1 focus:ring-forest-500 focus:outline-none transition-colors duration-200'

const labelClasses = 'block font-medium text-sm text-earth-700 mb-1 font-body'

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    zone: '',
    travelDates: '',
    adults: 2,
    children: 0,
    accommodation: '',
    interests: [],
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            variants={successVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center py-8 md:py-12"
          >
            <div className="w-20 h-20 rounded-full bg-forest-500/10 flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-forest-500" />
            </div>

            <h3 className="font-heading text-2xl md:text-3xl font-bold text-forest-900 mb-3">
              Thank You!
            </h3>

            <p className="font-body text-earth-700 max-w-md leading-relaxed mb-8">
              Thank you for your enquiry! Our safari expert will contact you
              within 2 hours. Meanwhile, feel free to reach us on WhatsApp for
              instant assistance.
            </p>

            <a
              href="https://wa.me/919999999999?text=Hi%2C%20I%20just%20submitted%20an%20enquiry%20on%20Tiger%20Trail%20Safari."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-5"
          >
            {/* Name */}
            <motion.div variants={fieldVariants}>
              <label htmlFor="name" className={labelClasses}>
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={inputClasses}
              />
            </motion.div>

            {/* Phone */}
            <motion.div variants={fieldVariants}>
              <label htmlFor="phone" className={labelClasses}>
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={inputClasses}
              />
            </motion.div>

            {/* Email */}
            <motion.div variants={fieldVariants}>
              <label htmlFor="email" className={labelClasses}>
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClasses}
              />
            </motion.div>

            {/* Safari Zone */}
            <motion.div variants={fieldVariants}>
              <label htmlFor="zone" className={labelClasses}>
                Preferred Safari Zone
              </label>
              <select
                id="zone"
                name="zone"
                value={formData.zone}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Select Zone</option>
                {safariZones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </motion.div>

            {/* Travel Dates */}
            <motion.div variants={fieldVariants}>
              <label htmlFor="travelDates" className={labelClasses}>
                Travel Dates
              </label>
              <input
                type="text"
                id="travelDates"
                name="travelDates"
                value={formData.travelDates}
                onChange={handleChange}
                placeholder="e.g., 15 Mar - 18 Mar 2025"
                className={inputClasses}
              />
            </motion.div>

            {/* Adults & Children - side by side */}
            <motion.div
              variants={fieldVariants}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <label htmlFor="adults" className={labelClasses}>
                  Number of Adults
                </label>
                <input
                  type="number"
                  id="adults"
                  name="adults"
                  min={1}
                  max={20}
                  value={formData.adults}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="children" className={labelClasses}>
                  Number of Children
                </label>
                <input
                  type="number"
                  id="children"
                  name="children"
                  min={0}
                  max={10}
                  value={formData.children}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
            </motion.div>

            {/* Accommodation Preference */}
            <motion.div variants={fieldVariants}>
              <label htmlFor="accommodation" className={labelClasses}>
                Accommodation Preference
              </label>
              <select
                id="accommodation"
                name="accommodation"
                value={formData.accommodation}
                onChange={handleChange}
                className={inputClasses}
              >
                {accommodationOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </motion.div>

            {/* Interests */}
            <motion.div variants={fieldVariants}>
              <p className={labelClasses}>Interests</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-1">
                {interestOptions.map((interest) => {
                  const isSelected = formData.interests.includes(interest)
                  return (
                    <label
                      key={interest}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors duration-200 select-none ${
                        isSelected
                          ? 'border-forest-500 bg-forest-500/5 text-forest-900'
                          : 'border-gray-300 bg-white text-earth-700 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleInterestToggle(interest)}
                        className="w-4 h-4 rounded border-gray-300 text-forest-500 focus:ring-forest-500 accent-forest-500"
                      />
                      <span className="text-sm font-body">{interest}</span>
                    </label>
                  )
                })}
              </div>
            </motion.div>

            {/* Message */}
            <motion.div variants={fieldVariants}>
              <label htmlFor="message" className={labelClasses}>
                Message / Special Requests
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Any special requirements, dietary needs, accessibility needs, etc."
                className={inputClasses + ' resize-none'}
              />
            </motion.div>

            {/* Submit */}
            <motion.div variants={fieldVariants}>
              <button
                type="submit"
                className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-lg rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg cursor-pointer"
              >
                Send Enquiry
              </button>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
