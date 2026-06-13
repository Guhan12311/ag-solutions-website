import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { CheckCircle, Clock, Layers, HeartHandshake } from 'lucide-react'

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: 2000 })
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, value, motionVal])

  return <motion.span ref={ref}>{display}</motion.span>
}

const stats = [
  { icon: Layers, value: 7, suffix: '+', label: 'Projects Completed', sub: 'Delivered with excellence' },
  { icon: Clock, value: 5, suffix: '+', label: 'Ongoing Projects', sub: 'Currently in progress' },
  { icon: HeartHandshake, value: 100, suffix: '%', label: 'Client Satisfaction', sub: 'Full support always' },
  { icon: CheckCircle, value: 7, suffix: ' Days', label: 'Avg Delivery', sub: 'Fast turnaround' },
]

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-secondary/50 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                className="glass glass-hover rounded-2xl p-6 text-center relative overflow-hidden group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                {/* Glow bg on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover-radial-soft" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <div className="font-display text-3xl md:text-4xl font-bold gold-text mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="font-semibold text-text-primary text-sm mb-1">{stat.label}</div>
                  <div className="text-text-muted text-xs">{stat.sub}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
