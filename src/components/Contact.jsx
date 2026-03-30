import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import { MdEmail } from 'react-icons/md';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const contactInfo = [
  {
    icon: <FaLinkedin size={22} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/ushodaya-boddapati',
    href: 'https://www.linkedin.com/in/ushodaya-boddapati-38b409304/',
  },
  {
    icon: <FaGithub size={22} />,
    label: 'GitHub',
    value: 'github.com/ushodayaboddapati',
    href: 'https://github.com/ushodayaboddapati',
  },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  function validate(fields) {
    const errs = {};
    if (!fields.name.trim()) errs.name = 'Name is required.';
    if (!fields.email.trim()) errs.email = 'Email is required.';
    if (!fields.subject.trim()) errs.subject = 'Subject is required.';
    if (!fields.message.trim()) errs.message = 'Message is required.';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus('sending');
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm(initialForm);
      setErrors({});
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="py-20 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#f1f5f9' }}>
            Contact
          </h2>
          <div className="mx-auto h-1 w-16 rounded-full" style={{ background: '#06b6d4' }} />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Contact info cards */}
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-base mb-2" style={{ color: '#94a3b8' }}>
              Have a project in mind or want to collaborate? Feel free to reach out — I'd love to
              connect.
            </p>
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-5 flex items-center gap-4 transition-all hover:border-cyan-500/40 hover:shadow-[0_0_16px_rgba(6,182,212,0.2)]"
              >
                <span style={{ color: '#06b6d4' }}>{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#94a3b8' }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-medium" style={{ color: '#f1f5f9' }}>
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Status banners */}
            {status === 'success' && (
              <div
                className="mb-5 rounded-xl px-5 py-4 text-sm font-medium border"
                style={{ background: 'rgba(6,182,212,0.1)', borderColor: '#06b6d4', color: '#06b6d4' }}
              >
                Message sent successfully! I'll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div
                className="mb-5 rounded-xl px-5 py-4 text-sm font-medium border"
                style={{ background: 'rgba(239,68,68,0.1)', borderColor: '#ef4444', color: '#ef4444' }}
              >
                Message could not be sent. Please try again or email directly.
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1" style={{ color: '#94a3b8' }}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50"
                  style={{
                    background: '#111827',
                    border: `1px solid ${errors.name ? '#ef4444' : '#1f2937'}`,
                    color: '#f1f5f9',
                  }}
                />
                {errors.name && (
                  <p className="mt-1 text-xs" style={{ color: '#ef4444' }}>
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1" style={{ color: '#94a3b8' }}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50"
                  style={{
                    background: '#111827',
                    border: `1px solid ${errors.email ? '#ef4444' : '#1f2937'}`,
                    color: '#f1f5f9',
                  }}
                />
                {errors.email && (
                  <p className="mt-1 text-xs" style={{ color: '#ef4444' }}>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-1" style={{ color: '#94a3b8' }}>
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50"
                  style={{
                    background: '#111827',
                    border: `1px solid ${errors.subject ? '#ef4444' : '#1f2937'}`,
                    color: '#f1f5f9',
                  }}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs" style={{ color: '#ef4444' }}>
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1" style={{ color: '#94a3b8' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-cyan-500/50 resize-none"
                  style={{
                    background: '#111827',
                    border: `1px solid ${errors.message ? '#ef4444' : '#1f2937'}`,
                    color: '#f1f5f9',
                  }}
                />
                {errors.message && (
                  <p className="mt-1 text-xs" style={{ color: '#ef4444' }}>
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-xl py-3 text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: '#06b6d4', color: '#0a0a0f' }}
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
