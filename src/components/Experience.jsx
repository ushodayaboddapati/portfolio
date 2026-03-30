import { motion } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';
import experience from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Experience</h2>
          <div className="w-16 h-1 bg-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-cyan-500" />

          <div className="space-y-10">
            {experience.map((entry, index) => (
              <motion.div
                key={index}
                className="relative pl-14"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                {/* Glowing dot */}
                <div className="absolute left-2.5 top-6 w-3 h-3 rounded-full bg-cyan-400 -translate-x-1/2 shadow-[0_0_8px_2px_rgba(6,182,212,0.7)]" />

                {/* Card */}
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white">{entry.role}</h3>
                  <p className="text-cyan-400 font-semibold mt-1">{entry.org}</p>

                  <div className="flex items-center gap-1.5 mt-2 text-sm text-slate-400">
                    <FiCalendar className="shrink-0" />
                    <span>{entry.duration}</span>
                  </div>

                  <p className="mt-3 text-slate-400 leading-relaxed">{entry.description}</p>

                  {entry.tech?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {entry.tech.map((tag) => (
                        <span
                          key={tag}
                          className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full px-3 py-1 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
