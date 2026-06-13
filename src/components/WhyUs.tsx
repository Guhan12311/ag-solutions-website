import { motion } from 'framer-motion'
import { IndianRupee, Sparkles, Zap, GraduationCap, Palette, HeadphonesIcon } from 'lucide-react'

const features = [
  {
    icon: IndianRupee,
    title: 'Affordable Pricing',
    desc: 'Premium quality at prices that make sense — whether you have a ₹500 budget or ₹50,000.',
    gradient: 'from-emerald-500/20 to-transparent',
  },
  {
    icon: Sparkles,
    title: 'Premium Quality',
    desc: "Every project is crafted with agency-level attention to detail. We don't do average work.",
    gradient: 'from-gold/20 to-transparent',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    desc: 'Tight deadlines? No problem. We move fast without ever compromising on quality.',
    gradient: 'from-yellow-500/20 to-transparent',
  },
  {
    icon: GraduationCap,
    title: 'Student Friendly',
    desc: 'Special packages and understanding for students on a budget with the highest academic standards.',
    gradient: 'from-blue-500/20 to-transparent',
  },
  {
    icon: Palette,
    title: 'Modern UI/UX',
    desc: 'Interfaces that users love — beautiful, intuitive, and conversion-optimized by design.',
    gradient: 'from-purple-500/20 to-transparent',
  },
  {
    icon: HeadphonesIcon,
    title: 'Full Support',
    desc: 'We stay with you through every revision, question, and challenge — until you are 100% satisfied.',
    gradient: 'from-rose-500/20 to-transparent',
  },
]

export default function WhyUs() {
  return (
    <section className="py-24 relative overflow-hidden bg-bg-secondary/40">
      <div className="absolute inset-0 ambient-glow pointer-events-none" />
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
            <span className="text-xs text-gold tracking-widest uppercase">Why AG Solutions</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            The Difference Is in the{' '}
            <span className="gold-text">Details</span>
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            We're not just another digital agency. Here's why clients keep coming back.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={i}
                className="glass glass-hover rounded-2xl p-7 relative overflow-hidden group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
              >
                {/* Gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${feat.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />

                <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                  <Icon size={22} className="text-gold" />
                </div>
                <h4 className="font-display font-bold text-text-primary text-lg mb-2">{feat.title}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          className="mt-16 glass rounded-2xl p-8 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="absolute inset-0 opacity-30 hover-radial-gold" />
          <div className="relative">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Ready to build something{' '}
              <span className="gold-text">extraordinary?</span>
            </h3>
            <p className="text-text-muted mb-6">Join the growing list of students and businesses who trust AG Solutions.</p>
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-xl bg-gold text-black font-display font-bold text-sm tracking-wide"
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(212,175,55,0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              Let's Get Started →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
