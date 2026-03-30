import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Custom hook: animates from 0 to target over ~1.5s using requestAnimationFrame
function useCountUp(target, duration = 1500, inView = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime = null;
    const start = 0;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = start + (target - start) * progress;
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    }

    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return count;
}

const stats = [
  { value: 4, suffix: '+', label: 'Projects Built', isDecimal: false },
  { value: 2, suffix: '+', label: 'Internships', isDecimal: false },
  { value: 6, suffix: '+', label: 'Certifications', isDecimal: false },
  { value: 8.88, suffix: '', label: 'CGPA', isDecimal: true },
];

function StatCard({ value, suffix, label, isDecimal, inView }) {
  const count = useCountUp(value, 1500, inView);
  const display = isDecimal ? count.toFixed(2) : Math.floor(count);

  return (
    <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-5 flex flex-col items-center gap-1">
      <span className="text-3xl font-bold" style={{ color: '#06b6d4' }}>
        {display}{suffix}
      </span>
      <span className="text-sm" style={{ color: '#94a3b8' }}>
        {label}
      </span>
    </div>
  );
}

const codeSnippet = `const ushodaya = {
  name: "Ushodaya Boddapati",
  role: "Full-Stack Developer",
  education: {
    degree: "B.Tech CSE",
    college: "SVECW",
    cgpa: 8.88,
    year: "2022–2026",
  },
  skills: [
    "React", "Spring Boot",
    "Node.js", "Python",
    "TensorFlow", "MySQL",
  ],
  passion: "AI-driven applications",
  status: "open_to_opportunities",
};`;

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} className="py-20 px-6" style={{ background: '#0a0a0f' }}>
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
            About Me
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full" style={{ background: '#06b6d4' }} />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: Bio + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-base md:text-lg leading-relaxed mb-8" style={{ color: '#94a3b8' }}>
              I'm Ushodaya Boddapati, a Computer Science Engineering student at Shri Vishnu
              Engineering College for Women (2022–2026) with a CGPA of 8.88. I'm passionate about
              building AI-driven, scalable full-stack applications that solve real-world problems.
              I love working across the entire stack — from crafting clean UIs to designing robust
              backend architectures.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} inView={inView} />
              ))}
            </div>
          </motion.div>

          {/* Right: Decorative code block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="rounded-xl border border-white/10 overflow-hidden"
              style={{ background: '#111827' }}
            >
              {/* Terminal title bar */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b border-white/10"
                style={{ background: '#0a0a0f' }}
              >
                <span className="w-3 h-3 rounded-full" style={{ background: '#ef4444' }} />
                <span className="w-3 h-3 rounded-full" style={{ background: '#f59e0b' }} />
                <span className="w-3 h-3 rounded-full" style={{ background: '#22c55e' }} />
                <span className="ml-3 text-xs" style={{ color: '#94a3b8' }}>
                  ushodaya.js
                </span>
              </div>

              {/* Code content */}
              <pre
                className="font-mono text-sm p-5 overflow-x-auto leading-relaxed whitespace-pre"
                style={{ color: '#f1f5f9' }}
              >
                {codeSnippet.split('\n').map((line, i) => {
                  // Simple token coloring via dangerouslySetInnerHTML per line
                  const highlighted = line
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(
                      /("[\w\s\-–/]+")\s*:/g,
                      `<span style="color:#67e8f9">$1</span>:`
                    )
                    .replace(
                      /:\s*(".*?")/g,
                      `: <span style="color:#fcd34d">$1</span>`
                    )
                    .replace(
                      /:\s*(\d+\.?\d*)/g,
                      `: <span style="color:#a78bfa">$1</span>`
                    )
                    .replace(
                      /\b(const)\b/g,
                      `<span style="color:#06b6d4">$1</span>`
                    );
                  return (
                    <span
                      key={i}
                      dangerouslySetInnerHTML={{ __html: highlighted + '\n' }}
                    />
                  );
                })}
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
