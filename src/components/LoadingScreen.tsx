import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import logo from '../assets/logo.jpeg'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(onComplete, 600)
          return 100
        }
        return prev + 2
      })
    }, 30)
    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-primary overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 ambient-glow pointer-events-none" />

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-gold"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.3,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Logo */}
      <motion.div
        className="relative mb-10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        {/* Pulsing ring */}
        <motion.div
          className="absolute inset-0 rounded-full border border-gold/30"
          animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border border-gold/20"
          animate={{ scale: [1, 1.6], opacity: [0.4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.4 }}
        />

        <motion.div
          className="relative w-28 h-28 rounded-full overflow-hidden"
          style={{ boxShadow: '0 0 60px rgba(212,175,55,0.4)' }}
          animate={{ boxShadow: ['0 0 40px rgba(212,175,55,0.3)', '0 0 80px rgba(212,175,55,0.6)', '0 0 40px rgba(212,175,55,0.3)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <img src={logo} alt="AG Solutions" className="w-full h-full object-cover" />
        </motion.div>
      </motion.div>

      {/* Brand name */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <h1 className="font-display text-3xl font-bold gold-text tracking-widest uppercase mb-2">
          AG Solutions
        </h1>
        <p className="text-text-muted text-sm tracking-[0.3em] uppercase">
          Smart Solutions For The Digital Era
        </p>
      </motion.div>

      {/* Progress bar */}
      <motion.div
        className="w-64"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex justify-between text-xs text-text-muted mb-2">
          <span className="tracking-wider">Loading</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden rounded-full">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gold-gradient rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
