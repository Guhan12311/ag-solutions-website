import { motion } from 'framer-motion'
import { useState, type MouseEvent } from 'react'
import { MessageCircle, Phone, Instagram, Mail, Send, CheckCircle } from 'lucide-react'

const contactMethods = [
  { icon: MessageCircle, label: 'WhatsApp', value: '8056832186', href: 'https://wa.me/918056832186', color: 'from-emerald-500/20' },
  { icon: Phone, label: 'Phone', value: '9150452186', href: 'tel:+919150452186', color: 'from-blue-500/20' },
  { icon: Instagram, label: 'Instagram', value: '@_ag_solution', href: 'https://instagram.com/_ag_solution', color: 'from-pink-500/20' },
  { icon: Mail, label: 'Email', value: 'ag.solutions179@gmail.com', href: 'mailto:ag.solutions179@gmail.com', color: 'from-purple-500/20' },
]

const services = [
  'Final Year Project', 'Mini Project', 'IEEE Project', 'Portfolio Website',
  'Resume Design', 'PPT & Documentation', 'Business Website', 'App Development',
  'Branding & SEO', 'WhatsApp Automation', 'UI/UX Design', 'Other'
]

const budgetRanges = ['Below ₹500', '₹500 - ₹2,000', '₹2,000 - ₹5,000', '₹5,000 - ₹15,000', '₹15,000+', 'Discuss Later']

type FormData = {
  name: string; phone: string; whatsapp: string; email: string;
  service: string; projectType: string; budget: string;
  deadline: string; college: string; department: string;
  description: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '', phone: '', whatsapp: '', email: '', service: '',
    projectType: '', budget: '', deadline: '', college: '', department: '', description: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const set = (k: keyof FormData, v: string) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    const msg = `Hello AG Solutions! 👋%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AService: ${form.service}%0ABudget: ${form.budget}%0ADeadline: ${form.deadline}%0ACollege: ${form.college}%0ADept: ${form.department}%0ADescription: ${form.description}`
    window.open(`https://wa.me/918056832186?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const inputClass = "w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-300/80 focus:border-[#D4AF37] focus:bg-[#1a1a1a] focus:outline-none transition-all autofill:bg-[#111111]"

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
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
            <span className="text-xs text-gold tracking-widest uppercase">Contact Us</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Let's Build{' '}
            <span className="gold-text">Something Great</span>
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Tell us about your project and we'll get back to you within hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Contact methods */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-xl font-bold text-text-primary mb-6">Reach Us Directly</h3>
            {contactMethods.map((m, i) => {
              const Icon = m.icon
              return (
                <motion.a
                  key={i}
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 glass glass-hover rounded-2xl p-5 group bg-gradient-to-r ${m.color} to-transparent`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                >
                  <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors shrink-0">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted mb-0.5">{m.label}</div>
                    <div className="text-sm font-semibold text-text-primary">{m.value}</div>
                  </div>
                  <span className="ml-auto text-gold/40 group-hover:text-gold transition-colors text-lg">→</span>
                </motion.a>
              )
            })}

            {/* Working hours */}
            <div className="glass rounded-2xl p-5 mt-6">
              <h4 className="font-display font-bold text-text-primary text-sm mb-3">Working Hours</h4>
              <div className="space-y-2 text-sm text-text-muted">
                <div className="flex justify-between">
                  <span>Mon – Fri</span>
                  <span className="text-text-primary">9 AM – 9 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-text-primary">10 AM – 6 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gold">By Appointment</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass rounded-3xl p-7 md:p-8">
              <h3 className="font-display text-xl font-bold text-text-primary mb-6">Project Inquiry Form</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs text-text-muted mb-1.5 block">Full Name *</label>
                  <input id="contact-name" type="text" autoComplete="name" aria-label="Full name" placeholder="Your full name" className={inputClass} value={form.name} onChange={e => set('name', e.target.value)} />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="text-xs text-text-muted mb-1.5 block">Phone Number *</label>
                  <input id="contact-phone" type="tel" autoComplete="tel" aria-label="Phone number" placeholder="10-digit number" className={inputClass} value={form.phone} onChange={e => set('phone', e.target.value)} />
                </div>
                <div>
                  <label htmlFor="contact-whatsapp" className="text-xs text-text-muted mb-1.5 block">WhatsApp Number</label>
                  <input id="contact-whatsapp" type="tel" autoComplete="tel" aria-label="WhatsApp number" placeholder="WhatsApp number" className={inputClass} value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs text-text-muted mb-1.5 block">Email Address</label>
                  <input id="contact-email" type="email" autoComplete="email" aria-label="Email address" placeholder="your@email.com" className={inputClass} value={form.email} onChange={e => set('email', e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contact-service" className="text-xs text-text-muted mb-1.5 block">Service Needed *</label>
                  <select id="contact-service" aria-label="Service needed" className={inputClass} value={form.service} onChange={e => set('service', e.target.value)}>
                    <option value="">Select a service</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-budget" className="text-xs text-text-muted mb-1.5 block">Budget Range</label>
                  <select id="contact-budget" aria-label="Budget range" className={inputClass} value={form.budget} onChange={e => set('budget', e.target.value)}>
                    <option value="">Select budget</option>
                    {budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-deadline" className="text-xs text-text-muted mb-1.5 block">Deadline</label>
                  <input id="contact-deadline" type="date" aria-label="Project deadline" className={inputClass} value={form.deadline} onChange={e => set('deadline', e.target.value)} />
                </div>
                <div>
                  <label htmlFor="contact-college" className="text-xs text-text-muted mb-1.5 block">College Name</label>
                  <input id="contact-college" type="text" autoComplete="organization" aria-label="College name" placeholder="Your institution" className={inputClass} value={form.college} onChange={e => set('college', e.target.value)} />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="contact-dept" className="text-xs text-text-muted mb-1.5 block">Department / Stream</label>
                <input id="contact-dept" type="text" aria-label="Department or stream" placeholder="e.g. B.Tech CSE, MBA, BBA" className={inputClass} value={form.department} onChange={e => set('department', e.target.value)} />
              </div>

              <div className="mb-6">
                <label htmlFor="contact-description" className="text-xs text-text-muted mb-1.5 block">Project Description *</label>
                <textarea
                  id="contact-description"
                  aria-label="Project description"
                  rows={4}
                  placeholder="Describe your project requirements, goals, and any specific features needed..."
                  className={inputClass + ' resize-none'}
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                />
              </div>

              <motion.button
                onClick={handleSubmit}
                className={`w-full py-4 rounded-xl font-display font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all ${
                  submitted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gold text-black hover:bg-gold-light'
                }`}
                whileHover={{ scale: submitted ? 1 : 1.02, boxShadow: '0 0 40px rgba(212,175,55,0.35)' }}
                whileTap={{ scale: 0.97 }}
              >
                {submitted ? (
                  <><CheckCircle size={18} /> Sent to WhatsApp!</>
                ) : (
                  <><Send size={16} /> Start Your Project</>
                )}
              </motion.button>
              <p className="text-xs text-text-muted text-center mt-3">
                This will open WhatsApp with your details pre-filled.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <motion.a
        href="https://wa.me/918056832186"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg"
        whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(34,197,94,0.5)' }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <MessageCircle size={26} className="text-white" />
      </motion.a>
    </section>
  )
}
