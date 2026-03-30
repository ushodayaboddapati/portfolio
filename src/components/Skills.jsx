import { motion } from 'framer-motion';
import skills from '../data/skills.jsx';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6" style={{ background: '#0a0a0f' }}>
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
            Skills &amp; Technologies
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full" style={{ background: '#06b6d4' }} />
        </motion.div>

        {/* Categories */}
        <div className="flex flex-col gap-10">
          {skills.map((group) => (
            <motion.div
              key={group.category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              {/* Category heading */}
              <h3
                className="text-lg font-semibold mb-4 pl-3 border-l-2"
                style={{ color: '#f1f5f9', borderColor: '#06b6d4' }}
              >
                {group.category}
              </h3>

              {/* Badge row */}
              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={badgeVariants}
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur cursor-default select-none transition-all duration-200 hover:border-cyan-400 hover:shadow-[0_0_12px_#06b6d4]"
                    style={{ color: '#f1f5f9' }}
                  >
                    <span className="text-base" style={{ color: '#06b6d4' }}>{item.icon}</span>
                    <span className="text-sm font-medium" style={{ color: '#94a3b8' }}>
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
