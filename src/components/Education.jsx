import { motion } from 'framer-motion';
import { FiCalendar, FiAward } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi';

export default function Education() {
  return (
    <section id="education" className="py-20 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-3xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#f1f5f9' }}>
            Education
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full" style={{ background: '#06b6d4' }} />
        </motion.div>

        {/* Education card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-8 flex items-start gap-6 hover:border-cyan-400/40 transition-colors"
        >
          {/* Icon */}
          <div
            className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}
          >
            <HiAcademicCap size={28} style={{ color: '#06b6d4' }} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold" style={{ color: '#f1f5f9' }}>
              B.Tech in Computer Science and Engineering
            </h3>
            <p className="mt-1 font-semibold" style={{ color: '#06b6d4' }}>
              Shri Vishnu Engineering College for Women
            </p>

            <div className="flex flex-wrap gap-4 mt-3">
              <div className="flex items-center gap-1.5 text-sm" style={{ color: '#94a3b8' }}>
                <FiCalendar className="shrink-0" />
                <span>2022–2026</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm" style={{ color: '#94a3b8' }}>
                <FiAward className="shrink-0" />
                <span>CGPA: 8.88</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
