import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import projects from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6" style={{ background: '#0a0a0f' }}>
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
            Projects
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full" style={{ background: '#06b6d4' }} />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 flex flex-col gap-3 hover:scale-105 transition-transform hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              {/* Category tag */}
              <span className="self-start bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full px-3 py-1 text-xs">
                {project.category}
              </span>

              {/* Title */}
              <h3 className="text-xl font-bold mt-3" style={{ color: '#f1f5f9' }}>
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm" style={{ color: '#94a3b8' }}>
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mt-1">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full px-2 py-0.5 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-auto pt-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: '#94a3b8' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#06b6d4')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <FaGithub size={20} />
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                    style={{ color: '#94a3b8' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#06b6d4')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
                    aria-label={`${project.title} live demo`}
                  >
                    <FiExternalLink size={20} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
