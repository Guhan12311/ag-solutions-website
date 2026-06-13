import { motion } from 'framer-motion'
import { Target, Eye, Rocket, Award } from 'lucide-react'

const pillars = [
  { icon: Target, title: 'Our Mission', desc: 'To make premium digital solutions accessible to every student, startup, and business — regardless of budget or scale.' },
  { icon: Eye, title: 'Our Vision', desc: 'To be the most trusted digital partner in India, known for transforming ideas into world-class digital experiences.' },
  { icon: Rocket, title: 'Our Approach', desc: 'We combine cutting-edge tech with creative design to deliver solutions that truly make an impact and drive growth.' },
  { icon: Award, title: 'Our Promise', desc: 'Premium quality on every project, on-time delivery, and complete support from start to finish — every single time.' },
]

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 mb-5">
            <span className="text-xs text-gold tracking-widest uppercase">About Us</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Built to{' '}
            <span className="gold-text">Empower</span>
            <br />
            Every Digital Dream
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            AG Solutions was born from a simple belief: premium digital work shouldn't be a luxury. 
            We bridge the gap between big-agency quality and real-world budgets.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass rounded-3xl p-1 relative">
              <div className="rounded-2xl bg-bg-secondary p-8 overflow-hidden relative">
                {/* Decorative circles */}
                <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full border border-gold/10" />
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full border border-gold/15" />

                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <div className="flex-1 h-6 rounded-lg bg-white/5 ml-2" />
                </div>

                <div className="space-y-3 font-mono text-sm">
                  <div className="flex gap-3">
                    <span className="text-text-muted/50">01</span>
                    <span className="text-blue-400">const</span>
                    <span className="text-emerald-400">agSolutions</span>
                    <span className="text-white/60">=</span>
                    <span className="text-yellow-300">&#123;</span>
                  </div>
                  <div className="flex gap-3 pl-4">
                    <span className="text-text-muted/50">02</span>
                    <span className="text-purple-400">mission</span>
                    <span className="text-white/60">:</span>
                    <span className="text-emerald-300 truncate">"Premium for All"</span>
                  </div>
                  <div className="flex gap-3 pl-4">
                    <span className="text-text-muted/50">03</span>
                    <span className="text-purple-400">quality</span>
                    <span className="text-white/60">:</span>
                    <span className="text-gold">"World-Class"</span>
                  </div>
                  <div className="flex gap-3 pl-4">
                    <span className="text-text-muted/50">04</span>
                    <span className="text-purple-400">delivery</span>
                    <span className="text-white/60">:</span>
                    <span className="text-emerald-300">"Always On Time"</span>
                  </div>
                  <div className="flex gap-3 pl-4">
                    <span className="text-text-muted/50">05</span>
                    <span className="text-purple-400">support</span>
                    <span className="text-white/60">:</span>
                    <span className="text-blue-300">"24/7 Always"</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-text-muted/50">06</span>
                    <span className="text-yellow-300">&#125;</span>
                  </div>
                </div>

                {/* Status bar */}
                <div className="mt-6 flex items-center gap-2 text-xs text-text-muted">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>All systems operational</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-5 leading-snug">
              From Student Projects to{' '}
              <span className="gold-text">Enterprise Solutions</span>
            </h3>
            <p className="text-text-muted leading-relaxed mb-6">
              We started as a small team passionate about great design and clean code. Today, we serve students 
              who need their final year projects, entrepreneurs building their first product, and businesses 
              that want a serious digital presence.
            </p>
            <p className="text-text-muted leading-relaxed mb-8">
              Every project, big or small, receives our full attention, creativity, and technical expertise. 
              We don't do cookie-cutter work — we craft experiences.
            </p>

            <div className="flex flex-wrap gap-3">
              {['Affordable', 'Premium Quality', 'Fast Delivery', 'Full Support'].map((tag) => (
                <span key={tag} className="px-4 py-1.5 rounded-full glass border border-gold/20 text-sm text-gold/80">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={i}
                className="glass glass-hover rounded-2xl p-6 relative overflow-hidden group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <Icon size={20} className="text-gold" />
                </div>
                <h4 className="font-display font-bold text-text-primary mb-2">{p.title}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
