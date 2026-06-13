import { motion } from 'framer-motion'
import { ArrowRight, Play, TrendingUp, Code2, Layers, Zap, Globe, Smartphone } from 'lucide-react'

const floatingCards = [
  {
    icon: TrendingUp,
    title: 'Revenue Growth',
    value: '+240%',
    sub: 'This Quarter',
    color: 'from-emerald-500/20 to-emerald-500/5',
  },
  {
    icon: Code2,
    title: 'Projects Delivered',
    value: '50+',
    sub: 'Completed',
    color: 'from-blue-500/20 to-blue-500/5',
  },
  {
    icon: Layers,
    title: 'Active Clients',
    value: '12',
    sub: 'This Month',
    color: 'from-purple-500/20 to-purple-500/5',
  },
  {
    icon: Zap,
    title: 'Avg Delivery',
    value: '7 Days',
    sub: 'Fast Turnaround',
    color: 'from-yellow-500/20 to-yellow-500/5',
  },
]

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 ambient-glow" />

      {/* Radial glow top right */}
      <div className="hero-glow-top absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full" />
      <div className="hero-glow-bottom absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-sm text-text-muted tracking-wider">Available for projects</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-display text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] mb-6"
            >
              Premium{' '}
              <span className="gold-text">Websites,</span>{' '}
              Apps &{' '}
              <br className="hidden md:block" />
              Student Projects{' '}
              <span className="shimmer-text">— All In One Place.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="text-text-muted text-lg leading-relaxed mb-10 max-w-lg"
            >
              We help students, startups, and businesses build powerful digital solutions with creativity, innovation, and premium quality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gold text-black font-display font-bold text-sm tracking-wide"
                whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(212,175,55,0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                Start Your Project
                <ArrowRight size={16} />
              </motion.button>

              <motion.button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl glass border border-gold/20 text-text-primary font-semibold text-sm hover:border-gold/40 transition-all"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Play size={14} className="text-gold" />
                View Portfolio
              </motion.button>
            </motion.div>

            {/* Tech stack pill badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="flex flex-wrap gap-2 mt-10"
            >
              {['React', 'Node.js', 'Flutter', 'Python', 'UI/UX', 'WordPress'].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full text-xs text-text-muted border border-white/8 bg-white/3">
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — Floating UI */}
          <div className="relative hidden lg:flex items-center justify-center h-[560px]">
            {/* Central glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full hero-glow-top" />
            </div>

            {/* Center device mockup */}
            <motion.div
              className="relative w-56 rounded-[2rem] overflow-hidden glass border border-gold/20"
              style={{ boxShadow: '0 0 60px rgba(212,175,55,0.2)' }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Mock app UI */}
              <div className="bg-[#0D0D0D] p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                    <Globe size={14} className="text-gold" />
                  </div>
                  <div>
                    <div className="w-20 h-2 bg-white/20 rounded mb-1" />
                    <div className="w-14 h-1.5 bg-white/10 rounded" />
                  </div>
                </div>
                {/* Chart bars */}
                <div className="flex items-end gap-2 h-20 mb-3">
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-sm bg-gold/30"
                      style={{ height: `${h}%` }}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
                    />
                  ))}
                </div>
                <div className="space-y-2">
                  {['w-[90%]', 'w-[60%]', 'w-[75%]'].map((widthClass, i) => (
                    <div key={i} className={`h-1.5 rounded bg-white/10 ${widthClass}`} />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating stat cards */}
            {floatingCards.map((card, i) => {
              const positions = [
                { top: '5%', left: '-10%' },
                { top: '5%', right: '-10%' },
                { bottom: '15%', left: '-12%' },
                { bottom: '15%', right: '-12%' },
              ]
              const delays = [0, 0.5, 1, 1.5]
              const Icon = card.icon

              return (
                <motion.div
                  key={i}
                  className={`absolute glass border border-gold/20 rounded-2xl p-4 w-44 bg-gradient-to-br ${card.color}`}
                  style={positions[i]}
                  animate={{ y: [0, i % 2 === 0 ? -8 : 8, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: delays[i] }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <Icon size={18} className="text-gold mb-2" />
                  <div className="text-xl font-display font-bold text-text-primary">{card.value}</div>
                  <div className="text-xs font-semibold text-text-primary/80">{card.title}</div>
                  <div className="text-xs text-text-muted">{card.sub}</div>
                </motion.div>
              )
            })}

            {/* Mobile app mockup bottom */}
            <motion.div
              className="absolute bottom-0 right-8 w-32 glass border border-gold/20 rounded-2xl overflow-hidden"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            >
              <div className="p-3 bg-[#0D0D0D]">
                <Smartphone size={14} className="text-gold mb-2" />
                <div className="space-y-1.5">
                  {['w-[80%]', 'w-[60%]', 'w-[90%]', 'w-[70%]'].map((widthClass, i) => (
                    <div key={i} className={`h-1.5 rounded bg-white/10 ${widthClass}`} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
    </section>
  )
}
