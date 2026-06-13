import { motion } from 'framer-motion'
import { MessageCircle, Phone, Instagram, Mail, ArrowUpRight } from 'lucide-react'
import logo from '../assets/logo.jpeg'

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Pricing', id: 'pricing' },
  { label: 'Contact', id: 'contact' },
]

const services = [
  'Final Year Projects', 'Mini Projects', 'Website Development',
  'App Development', 'Branding & SEO', 'Resume Design'
]

const socials = [
  { icon: MessageCircle, href: 'https://wa.me/918056832186', label: 'WhatsApp' },
  { icon: Instagram, href: 'https://instagram.com/_ag_solution', label: 'Instagram' },
  { icon: Mail, href: 'mailto:ag.solutions179@gmail.com', label: 'Email' },
  { icon: Phone, href: 'tel:+919150452186', label: 'Phone' },
]

export default function Footer() {
  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden bg-bg-secondary border-t border-white/5">
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/40">
                <img src={logo} alt="AG Solutions" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-bold text-lg tracking-wider gold-text">AG Solutions</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Smart Solutions For The Digital Era. Premium digital work for students, startups, and businesses.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s, i) => {
                const Icon = s.icon
                return (
                  <motion.a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl glass flex items-center justify-center border border-white/10 hover:border-gold/40 hover:text-gold text-text-muted transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={s.label}
                  >
                    <Icon size={16} />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-bold text-text-primary text-sm tracking-wider uppercase mb-5">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scroll(link.id)}
                    className="text-text-muted hover:text-gold text-sm transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all text-gold">→</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-text-primary text-sm tracking-wider uppercase mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scroll('services')}
                    className="text-text-muted hover:text-gold text-sm transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all text-gold">→</span>
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-text-primary text-sm tracking-wider uppercase mb-5">Contact</h4>
            <div className="space-y-3 text-sm text-text-muted">
              <a href="https://wa.me/918056832186" className="flex items-start gap-2 hover:text-gold transition-colors">
                <MessageCircle size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                WhatsApp: 8056832186
              </a>
              <a href="tel:+919150452186" className="flex items-start gap-2 hover:text-gold transition-colors">
                <Phone size={15} className="mt-0.5 shrink-0 text-blue-400" />
                Phone: 9150452186
              </a>
              <a href="https://instagram.com/_ag_solution" className="flex items-start gap-2 hover:text-gold transition-colors">
                <Instagram size={15} className="mt-0.5 shrink-0 text-pink-400" />
                @_ag_solution
              </a>
              <a href="mailto:ag.solutions179@gmail.com" className="flex items-start gap-2 hover:text-gold transition-colors">
                <Mail size={15} className="mt-0.5 shrink-0 text-purple-400" />
                ag.solutions179@gmail.com
              </a>
            </div>

            <motion.button
              onClick={() => scroll('contact')}
              className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-black font-display font-bold text-xs tracking-wide"
              whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(212,175,55,0.35)' }}
              whileTap={{ scale: 0.97 }}
            >
              Start a Project
              <ArrowUpRight size={14} />
            </motion.button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <span>© {new Date().getFullYear()} AG Solutions. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with{' '}
            <span className="text-gold">♦</span>
            {' '}by AG Solutions Team
          </span>
        </div>
      </div>
    </footer>
  )
}
