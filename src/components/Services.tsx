import { motion } from 'framer-motion'
import { GraduationCap, Globe, FileText, UserCircle, Cpu, Smartphone, Palette, MessageCircle, BarChart2, Search, Layers } from 'lucide-react'

const studentServices = [
  { icon: GraduationCap, title: 'Final Year Projects', desc: 'Complete IEEE and non-IEEE final year project development with documentation, paper, and presentation.', tag: 'Academic' },
  { icon: Cpu, title: 'Mini Projects', desc: 'Affordable mini project development with source code, report, and full technical support.', tag: 'Academic' },
  { icon: Layers, title: 'IEEE Projects', desc: 'Research-grade IEEE paper implementation with working demo and complete documentation.', tag: 'Research' },
  { icon: FileText, title: 'PPT & Documentation', desc: 'Professional project reports, technical documentation, and presentation design services.', tag: 'Academic' },
  { icon: UserCircle, title: 'Resume Design', desc: 'ATS-optimized, visually stunning resumes crafted to get you shortlisted every time.', tag: 'Career' },
  { icon: Globe, title: 'Portfolio Websites', desc: 'Personal portfolio websites that make recruiters notice you. Built fast, looks premium.', tag: 'Web' },
]

const businessServices = [
  { icon: Globe, title: 'Website Development', desc: 'Stunning, high-performance websites — landing pages, business sites, e-commerce, and portals.', tag: 'Web' },
  { icon: Smartphone, title: 'App Development', desc: 'Cross-platform mobile apps for Android and iOS that work beautifully and convert users.', tag: 'Mobile' },
  { icon: Palette, title: 'Branding & UI/UX', desc: 'Logo design, brand identity, and user experience design that communicates premium quality.', tag: 'Design' },
  { icon: MessageCircle, title: 'WhatsApp Automation', desc: 'Automated WhatsApp business workflows, chatbots, and CRM integrations for growth.', tag: 'Automation' },
  { icon: Search, title: 'SEO Services', desc: 'Data-driven SEO strategy to rank your website higher and drive quality organic traffic.', tag: 'Marketing' },
  { icon: BarChart2, title: 'Digital Marketing', desc: 'Comprehensive digital marketing — social media management, ads, and growth strategy.', tag: 'Marketing' },
]

function ServiceCard({ service, index }: { service: typeof studentServices[0]; index: number }) {
  const Icon = service.icon
  return (
    <motion.div
      className="glass glass-hover rounded-2xl p-6 relative overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      whileHover={{ y: -4 }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none hover-radial-gold" />

      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
          <Icon size={20} className="text-gold" />
        </div>
        <span className="text-xs text-gold/60 border border-gold/20 px-2 py-0.5 rounded-full">{service.tag}</span>
      </div>

      <h4 className="font-display font-bold text-text-primary mb-2 text-base">{service.title}</h4>
      <p className="text-text-muted text-sm leading-relaxed">{service.desc}</p>

      <div className="mt-4 flex items-center gap-1 text-gold/60 text-xs group-hover:text-gold transition-colors">
        <span>Learn more</span>
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-bg-secondary/30">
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
            <span className="text-xs text-gold tracking-widest uppercase">What We Do</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Services Built for{' '}
            <span className="gold-text">Every Need</span>
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Whether you're a student with a deadline or a business ready to scale — we have the right service for you.
          </p>
        </motion.div>

        {/* Student Services */}
        <div className="mb-16">
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <GraduationCap size={22} className="text-gold" />
              <h3 className="font-display text-xl font-bold text-text-primary">Student Services</h3>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-gold/30 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {studentServices.map((s, i) => <ServiceCard key={i} service={s} index={i} />)}
          </div>
        </div>

        {/* Business Services */}
        <div>
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <Globe size={22} className="text-gold" />
              <h3 className="font-display text-xl font-bold text-text-primary">Business Services</h3>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-gold/30 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {businessServices.map((s, i) => <ServiceCard key={i} service={s} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
