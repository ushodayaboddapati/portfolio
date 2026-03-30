import { motion } from 'framer-motion';
import { ReactTyped as Typed } from 'react-typed';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: '#06b6d4' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: '#7c3aed' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left: Content */}
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Greeting */}
            <p className="text-lg mb-2" style={{ color: '#94a3b8' }}>
              Hi, I'm
            </p>

            {/* Name */}
            <h1
              className="text-4xl md:text-6xl font-bold mb-4"
              style={{ color: '#f1f5f9' }}
            >
              Ushodaya Boddapati
            </h1>

            {/* Typing animation */}
            <div className="text-xl md:text-2xl font-medium mb-6" style={{ color: '#06b6d4' }}>
              <Typed
                strings={[
                  'Full-Stack Developer',
                  'AI & ML Enthusiast',
                  'Problem Solver',
                  'Java & Python Developer',
                ]}
                typeSpeed={80}
                backSpeed={50}
                loop
              />
            </div>

            {/* Tagline */}
            <p className="text-base md:text-lg mb-8 max-w-xl" style={{ color: '#94a3b8' }}>
              Building AI-driven scalable applications and solving real-world problems through
              full-stack development
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                style={{ background: '#06b6d4', color: '#0a0a0f' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#22d3ee')}
                onMouseLeave={e => (e.currentTarget.style.background = '#06b6d4')}
              >
                View My Work
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-5 justify-center md:justify-start">
              <a
                href="https://github.com/ushodayaboddapati"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl transition-colors duration-200"
                style={{ color: '#94a3b8' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#06b6d4')}
                onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/ushodaya-boddapati-38b409304/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl transition-colors duration-200"
                style={{ color: '#94a3b8' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#06b6d4')}
                onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              
            </div>
          </motion.div>

          {/* Right: Avatar */}
          <motion.div
            className="flex-shrink-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            {/* Glowing animated ring */}
            <motion.div
              className="relative flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{
                width: 260,
                height: 260,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #06b6d4, #7c3aed, #06b6d4)',
                padding: 3,
              }}
            >
              {/* Inner static avatar */}
              <motion.div
                className="flex items-center justify-center rounded-full w-full h-full"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  background: '#111827',
                  borderRadius: '50%',
                }}
              >
                <span
                  className="text-5xl font-bold select-none"
                  style={{ color: '#06b6d4' }}
                >
                  UB
                </span>
              </motion.div>
            </motion.div>

            {/* Glow shadow */}
            <div
              className="absolute rounded-full blur-2xl opacity-30 pointer-events-none"
              style={{
                width: 220,
                height: 220,
                background: 'radial-gradient(circle, #06b6d4, #7c3aed)',
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
