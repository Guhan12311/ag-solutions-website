import { motion } from 'framer-motion'
import { Check, GraduationCap, Briefcase } from 'lucide-react'

const studentPricing = [
  {
    title: 'Resume Design',
    price: '₹99',
    features: ['ATS Optimized', 'Modern Template', '2 Revisions', 'PDF + Word Format'],
    highlight: false,
  },
  {
    title: 'PPT & Documentation',
    price: '₹499',
    features: ['Project Report', 'Presentation Slides', 'Abstract Writing', '2 Revisions'],
    highlight: false,
  },
  {
    title: 'Portfolio Website',
    price: '₹999',
    features: ['Custom Design', 'Mobile Responsive', 'Contact Form', 'Hosting Guidance'],
    highlight: true,
  },
  {
    title: 'Mini Projects',
    price: '₹1,999',
    features: ['Source Code', 'Documentation', 'Report & PPT', 'Viva Support'],
    highlight: false,
  },
  {
    title: 'Final Year Projects',
    price: '₹4,999',
    features: ['Full Implementation', 'IEEE Paper Support', 'Complete Documentation', 'Demo + Viva Help'],
    highlight: false,
  },
]

const businessPricing = [
  {
    title: 'Branding & SEO',
    price: '₹1,999',
    features: ['Logo Design', 'Brand Guidelines', 'On-page SEO', 'Social Kit'],
    highlight: false,
  },
  {
    title: 'Landing Page',
    price: '₹2,999',
    features: ['Single Page', 'Mobile Responsive', 'Contact Form', '3 Revisions'],
    highlight: false,
  },
  {
    title: 'Business Website',
    price: '₹3,999',
    features: ['5+ Pages', 'CMS Integration', 'SEO Ready', 'Hosting Support'],
    highlight: true,
  },
  {
    title: 'E-Commerce Store',
    price: '₹5,999',
    features: ['Product Catalog', 'Payment Gateway', 'Admin Panel', 'Mobile App'],
    highlight: false,
  },
  {
    title: 'App Development',
    price: '₹9,999',
    features: ['Android & iOS', 'Backend API', 'Admin Dashboard', '3 Months Support'],
    highlight: false,
  },
]

function PricingCard({ item, index }: { item: typeof studentPricing[0]; index: number }) {
  return (
    <motion.div
      className={`relative rounded-2xl p-6 flex flex-col ${
        item.highlight
          ? 'bg-gold/10 border border-gold/40'
          : 'glass border border-white/8'
      } glass-hover overflow-hidden group`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      whileHover={{ y: -4 }}
    >
      {item.highlight && (
        <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-gold text-black text-xs font-bold font-display">
          Popular
        </div>
      )}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none hover-radial-gold" />

      <h4 className="font-display font-bold text-text-primary mb-1">{item.title}</h4>
      <div className="font-display text-3xl font-bold gold-text mb-1">
        {item.price}
        <span className="text-base text-text-muted font-normal"> onwards</span>
      </div>
      <div className="w-full h-px bg-white/8 my-4" />
      <ul className="space-y-2.5 flex-1">
        {item.features.map((f, i) => (
          <li key={i} className="flex items-center gap-2.5 text-sm text-text-muted">
            <Check size={14} className="text-gold shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <motion.button
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className={`mt-5 w-full py-2.5 rounded-xl text-sm font-semibold font-display transition-all ${
          item.highlight
            ? 'bg-gold text-black hover:bg-gold-light'
            : 'glass border border-gold/20 text-gold hover:border-gold/40'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        Get Started
      </motion.button>
    </motion.div>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-bg-secondary/30">
      <div className="absolute inset-0 grid-bg opacity-15" />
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
            <span className="text-xs text-gold tracking-widest uppercase">Pricing</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Transparent Pricing,{' '}
            <span className="gold-text">Zero Surprises</span>
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Premium work at prices that won't break the bank. Every package includes our full commitment to quality.
          </p>
        </motion.div>

        {/* Student Pricing */}
        <div className="mb-16">
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <GraduationCap size={22} className="text-gold" />
              <h3 className="font-display text-xl font-bold text-text-primary">Student Packages</h3>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-gold/30 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {studentPricing.map((item, i) => <PricingCard key={i} item={item} index={i} />)}
          </div>
        </div>

        {/* Business Pricing */}
        <div>
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <Briefcase size={22} className="text-gold" />
              <h3 className="font-display text-xl font-bold text-text-primary">Business Packages</h3>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-gold/30 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {businessPricing.map((item, i) => <PricingCard key={i} item={item} index={i} />)}
          </div>
        </div>

        <motion.p
          className="text-center text-text-muted text-sm mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          * All prices are starting prices. Final cost depends on project complexity. 
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-gold hover:underline ml-1"
          >
            Get a custom quote →
          </button>
        </motion.p>
      </div>
    </section>
  )
}
