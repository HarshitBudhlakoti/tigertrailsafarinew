import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      {/* Hover Label (Desktop only) */}
      <span className="hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-white text-forest-900 text-sm font-medium px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200">
        Chat with us
      </span>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917983084510"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg hover:shadow-xl transition-all duration-200 animate-pulse-glow"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  )
}
