import { motion } from 'framer-motion';
import { FaTrophy, FaCertificate } from 'react-icons/fa';
import achievements from '../data/achievements';

export default function Achievements() {
  const { achievements: achievementList, certifications } = achievements;

  return (
    <section id="achievements" className="py-20 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#f1f5f9' }}>
            Achievements &amp; Certifications
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full" style={{ background: '#06b6d4' }} />
        </motion.div>

        {/* Two sub-sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Achievements */}
          <div>
            <h3 className="text-xl font-semibold mb-5" style={{ color: '#f1f5f9' }}>
              🏆 Achievements
            </h3>
            <div className="flex flex-col gap-4">
              {achievementList.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-5 flex items-start gap-4 hover:border-amber-400/40 transition-colors"
                >
                  <FaTrophy size={22} style={{ color: '#f59e0b', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <p className="font-bold" style={{ color: '#f1f5f9' }}>{item.title}</p>
                    <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xl font-semibold mb-5" style={{ color: '#f1f5f9' }}>
              📜 Certifications
            </h3>
            <div className="flex flex-col gap-4">
              {certifications.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-5 flex items-start gap-4 hover:border-cyan-400/40 transition-colors"
                >
                  <FaCertificate size={22} style={{ color: '#06b6d4', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <p className="font-bold" style={{ color: '#f1f5f9' }}>{item.title}</p>
                    <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
                      Issued by {item.issuer}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
