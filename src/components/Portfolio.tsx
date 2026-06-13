import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'FinTrack Pro',
    category: 'Dashboard',
    desc: 'A real-time financial analytics dashboard with interactive charts, expense tracking, and AI-powered insights.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    color: 'from-blue-500/20',
  },
  {
    title: 'LuxeStore',
    category: 'E-Commerce',
    desc: 'A premium fashion e-commerce platform with immersive product previews, seamless checkout, and inventory management.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    tags: ['React', 'Stripe', 'Firebase', 'Tailwind'],
    color: 'from-purple-500/20',
  },
  {
    title: 'MediScan AI',
    category: 'Final Year Project',
    desc: 'Machine learning based disease detection system using CNNs for early diagnosis of skin conditions from medical images.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
    tags: ['Python', 'TensorFlow', 'Flask', 'OpenCV'],
    color: 'from-emerald-500/20',
  },
  {
    title: 'AgriConnect',
    category: 'Mobile App',
    desc: 'A farmer-to-market mobile app bridging direct connections between farmers and buyers, with real-time pricing.',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80',
    tags: ['Flutter', 'Firebase', 'Google Maps', 'Dart'],
    color: 'from-yellow-500/20',
  },
  {
    title: 'BuildVerse Studio',
    category: 'Portfolio Website',
    desc: 'An award-winning architecture firm portfolio with immersive 3D project galleries and client showcase sections.',
    image: 'https://images.unsplash.com/photo-1545486332-9e0999c535b2?w=600&q=80',
    tags: ['Next.js', 'Three.js', 'GSAP', 'Framer'],
    color: 'from-rose-500/20',
  },
  {
    title: 'SmartIoT Hub',
    category: 'Student Project',
    desc: 'IEEE-standard IoT home automation system with real-time device monitoring, energy analytics, and mobile control.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    tags: ['Arduino', 'Python', 'MQTT', 'React'],
    color: 'from-cyan-500/20',
  },
  {
    title: 'NomadBlog',
    category: 'Portfolio Website',
    desc: 'A cinematic travel blog with immersive photo galleries, map-based story exploration, and newsletter integration.',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
    tags: ['Gatsby', 'GraphQL', 'Cloudinary', 'MDX'],
    color: 'from-amber-500/20',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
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
            <span className="text-xs text-gold tracking-widest uppercase">Our Work</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Projects That{' '}
            <span className="gold-text">Speak for Themselves</span>
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Every pixel is intentional, every line of code purposeful. Here's a glimpse of what we build.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="group glass rounded-2xl overflow-hidden glass-hover cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} to-transparent opacity-60`} />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 to-transparent" />

                {/* Category badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass text-xs text-gold border border-gold/20">
                  {project.category}
                </div>

                {/* Hover action buttons */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="w-8 h-8 rounded-lg glass flex items-center justify-center cursor-pointer hover:bg-gold/20 transition-colors">
                    <ExternalLink size={14} className="text-text-primary" />
                  </div>
                  <div className="w-8 h-8 rounded-lg glass flex items-center justify-center cursor-pointer hover:bg-gold/20 transition-colors">
                    <Github size={14} className="text-text-primary" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h4 className="font-display font-bold text-text-primary text-base mb-1.5">{project.title}</h4>
                <p className="text-text-muted text-sm leading-relaxed mb-4">{project.desc}</p>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded text-xs bg-white/5 text-text-muted border border-white/8">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-xl bg-gold text-black font-display font-bold text-sm tracking-wide hover:bg-gold-light transition-all"
          >
            Start Your Project →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
