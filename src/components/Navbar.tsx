import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.jpeg'

const navLinks = ['Home', 'About', 'Services', 'Portfolio', 'Pricing', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase())
    el?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div
          className={`mx-4 md:mx-8 rounded-2xl transition-all duration-500 ${
            scrolled
              ? 'glass px-5 py-3 md:px-8'
              : 'px-5 py-3 md:px-8'
          }`}
        >
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            {/* Logo */}
            <motion.button
              onClick={() => scrollTo('home')}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-9 h-9 rounded-full overflow-hidden border border-gold/40 group-hover:border-gold/80 transition-colors">
                <img src={logo} alt="AG Solutions" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-bold text-lg tracking-wider gold-text">
                AG Solutions
              </span>
            </motion.button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="px-4 py-2 text-sm text-text-muted hover:text-text-primary transition-colors relative group"
                  whileHover={{ scale: 1.05 }}
                >
                  {link}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 group-hover:w-4 h-[1px] bg-gold transition-all duration-300" />
                </motion.button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <motion.button
                onClick={() => scrollTo('contact')}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold font-display bg-gold text-black hover:bg-gold-light transition-all duration-300"
                whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(212,175,55,0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                Start Project
              </motion.button>
            </div>

            {/* Mobile menu toggle */}
            <motion.button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-text-muted hover:text-gold transition-colors p-2"
              whileTap={{ scale: 0.9 }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-bg-primary/95 backdrop-blur-xl" onClick={() => setMenuOpen(false)} />
            <motion.div
              className="relative flex flex-col items-center justify-center h-full gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              {navLinks.map((link, i) => (
                <motion.button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="font-display text-2xl font-bold text-text-muted hover:text-gold transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {link}
                </motion.button>
              ))}
              <motion.button
                onClick={() => scrollTo('contact')}
                className="mt-4 px-8 py-3 rounded-xl bg-gold text-black font-display font-bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Start Project
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
