import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube, Phone, Mail, MapPin, TreePine } from 'lucide-react'

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Safari Zones', path: '/safari-zones' },
  { label: 'Accommodation', path: '/accommodation' },
  { label: 'Activities', path: '/activities' },
  { label: 'Travel Guide', path: '/travel-guide' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

const safariZones = [
  'Bijrani',
  'Jhirna',
  'Dhikala',
  'Durga Devi',
  'Sitabani',
  'Dhela',
]

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: About Summary */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <TreePine className="w-6 h-6 text-amber-400 transition-transform duration-300 group-hover:scale-110" />
              <span className="font-heading text-xl font-bold text-white">
                Tiger Trail Safari
              </span>
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed mb-6">
              Your gateway to the wild heart of Jim Corbett National Park.
              We offer unforgettable safari experiences, comfortable stays,
              and expert-guided wildlife adventures in India's oldest national park.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-cream/70 hover:bg-amber-600 hover:text-white transition-all duration-200"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream/70 hover:text-amber-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Safari Zones */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-4">
              Safari Zones
            </h3>
            <ul className="space-y-2.5">
              {safariZones.map((zone) => (
                <li key={zone}>
                  <Link
                    to="/safari-zones"
                    className="text-cream/70 hover:text-amber-400 text-sm transition-colors duration-200"
                  >
                    {zone}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-4">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="tel:+919999999999"
                    className="text-cream/70 hover:text-amber-400 text-sm transition-colors duration-200"
                  >
                    +91 99999 99999
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="mailto:info@tigertrailsafari.com"
                    className="text-cream/70 hover:text-amber-400 text-sm transition-colors duration-200"
                  >
                    info@tigertrailsafari.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-cream/70 text-sm leading-relaxed">
                  Ramnagar, Nainital District,<br />
                  Uttarakhand 244715
                </p>
              </li>
            </ul>

            {/* Plan Your Safari CTA */}
            <Link
              to="/contact"
              className="inline-flex items-center mt-6 px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-full transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Plan Your Safari
            </Link>
          </div>
        </div>
      </div>

      {/* Divider and Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-cream/50 text-sm">
            &copy; 2024 Tiger Trail Safari. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
