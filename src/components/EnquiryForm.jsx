import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, MessageCircle, X } from 'lucide-react'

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

const inputClasses =
  'w-full border border-gray-300 rounded-lg p-3 font-body text-forest-900 placeholder:text-gray-400 focus:border-forest-500 focus:ring-1 focus:ring-forest-500 focus:outline-none transition-colors duration-200'

const labelClasses = 'block font-medium text-sm text-earth-700 mb-1 font-body'

const WEB3FORMS_KEY = '77041a46-7faa-4759-9ac0-b2d75c5cb8ce'

const initialFormData = {
  name: '',
  phone: '',
  email: '',
  zone: '',
  checkIn: '',
  checkOut: '',
  adults: 2,
  children: 0,
  accommodation: '',
  interests: [],
  message: '',
}

function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0, y: -40, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: -40, x: '-50%' }}
      className={`fixed top-6 left-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl max-w-md ${
        type === 'success'
          ? 'bg-forest-700 text-white'
          : 'bg-red-600 text-white'
      }`}
    >
      {type === 'success' ? (
        <CheckCircle className="w-6 h-6 shrink-0" />
      ) : (
        <X className="w-6 h-6 shrink-0" />
      )}
      <p className="font-body text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="ml-2 shrink-0 hover:opacity-70 transition-opacity cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

export default function EnquiryForm() {
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [formData, setFormData] = useState(initialFormData)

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setToast(null)

    const travelDates =
      formData.checkIn && formData.checkOut
        ? `${formData.checkIn} to ${formData.checkOut}`
        : formData.checkIn || formData.checkOut || 'Not specified'

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Safari Enquiry from ${formData.name}`,
          from_name: 'Tiger Trail Safari',
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          preferred_zone: formData.zone || 'No preference',
          travel_dates: travelDates,
          adults: formData.adults,
          children: formData.children,
          accommodation: formData.accommodation || 'No preference',
          interests: formData.interests.join(', ') || 'None selected',
          message: formData.message || 'No message',
        }),
      })

      const data = await response.json()
      if (data.success) {
        setToast({
          type: 'success',
          message: 'Thank you! Your enquiry has been sent. Our safari expert will contact you within 2 hours.',
        })
        setFormData(initialFormData)
      } else {
        setToast({
          type: 'error',
          message: 'Something went wrong. Please try again or contact us on WhatsApp.',
        })
      }
    } catch {
      setToast({
        type: 'error',
        message: 'Network error. Please try again or contact us on WhatsApp.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>

      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <motion.form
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
          <motion.div
            variants={fieldVariants}
            className="grid grid-cols-2 gap-4"
          >
            <div>
              <label htmlFor="checkIn" className={labelClasses}>
                Check-in Date
              </label>
              <input
                type="date"
                id="checkIn"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
            <div>
              <label htmlFor="checkOut" className={labelClasses}>
                Check-out Date
              </label>
              <input
                type="date"
                id="checkOut"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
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
              disabled={loading}
              className="w-full py-4 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 disabled:cursor-not-allowed text-white font-semibold text-lg rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg cursor-pointer"
            >
              {loading ? 'Sending...' : 'Send Enquiry'}
            </button>
          </motion.div>
        </motion.form>
      </div>
    </>
  )
}
