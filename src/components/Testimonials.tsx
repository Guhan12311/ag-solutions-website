import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Riya Sharma',
    role: 'B.Tech CSE Student, VIT Chennai',
    avatar: 'RS',
    rating: 5,
    text: "AG Solutions delivered my final year project in just 5 days! The code quality was absolutely top-notch, the documentation was perfect, and they helped me understand every part. I scored 98/100. Couldn't be happier!",
    color: 'from-blue-500/30 to-transparent',
  },
  {
    name: 'Karthik Menon',
    role: 'Founder, SpiceBox Foods',
    avatar: 'KM',
    rating: 5,
    text: 'We needed a complete e-commerce website in 2 weeks for a product launch. AG Solutions not only delivered on time but built something that looks like it cost 5x more. Our conversion rate has been amazing since launch.',
    color: 'from-emerald-500/30 to-transparent',
  },
  {
    name: 'Ananya Krishnan',
    role: 'MBA Student, IIM Bangalore',
    avatar: 'AK',
    rating: 5,
    text: 'The resume they designed for me was stunning. Within a week of using it, I got 3 interview calls from top MNCs. The attention to detail in the layout and content was impressive. Worth every rupee!',
    color: 'from-purple-500/30 to-transparent',
  },
  {
    name: 'Vikram Nair',
    role: 'Startup Founder, TechVault',
    avatar: 'VN',
    rating: 5,
    text: "We hired AG Solutions for our SaaS landing page and were blown away. They captured our brand perfectly, built it with amazing animations, and it's fully mobile responsive. The WhatsApp automation they set up has saved us hours every day.",
    color: 'from-amber-500/30 to-transparent',
  },
  {
    name: 'Priya Devi',
    role: 'Final Year, Anna University',
    avatar: 'PD',
    rating: 5,
    text: 'I had a very tight deadline for my IEEE project. AG Solutions completed it with full paper support in 3 days. The project was technically sound and my guide praised the implementation. Absolutely recommend!',
    color: 'from-rose-500/30 to-transparent',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={14} className="text-gold fill-gold" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const navigate = (dir: number) => {
    setDirection(dir)
    setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const t = setInterval(() => navigate(1), 5000)
    return () => clearInterval(t)
  }, [])

  const t = testimonials[active]

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="max-w-5xl mx-auto px-5 md:px-8 relative">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 mb-5">
            <span className="text-xs text-gold tracking-widest uppercase">Client Stories</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            What Our{' '}
            <span className="gold-text">Clients Say</span>
          </h2>
        </motion.div>

        {/* Testimonial card */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              {/* BG gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${t.color} opacity-40 pointer-events-none`} />

              <div className="relative">
                <Quote size={40} className="text-gold/20 mb-6" />
                <p className="text-text-primary text-lg md:text-xl leading-relaxed mb-8 max-w-3xl">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center font-display font-bold text-gold text-sm border border-gold/30">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-display font-bold text-text-primary">{t.name}</div>
                    <div className="text-text-muted text-sm">{t.role}</div>
                  </div>
                  <div className="ml-auto">
                    <StarRating count={t.rating} />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                  className={`transition-all duration-300 rounded-full ${
                    i === active ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <motion.button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-gold/40 transition-colors border border-white/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft size={18} className="text-text-muted" />
              </motion.button>
              <motion.button
                type="button"
                aria-label="Next testimonial"
                onClick={() => navigate(1)}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-gold/40 transition-colors border border-white/10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight size={18} className="text-text-muted" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
