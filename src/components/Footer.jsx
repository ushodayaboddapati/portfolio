import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const socialLinks = [
  {
    href: 'https://github.com/ushodayaboddapati',
    icon: <FaGithub />,
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/ushodaya-boddapati-38b409304/',
    icon: <FaLinkedin />,
    label: 'LinkedIn',
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-8 px-6 flex flex-col items-center gap-4"
      style={{ borderTop: '1px solid #1f2937', background: '#0a0a0f' }}
    >
      <div className="flex gap-5">
        {socialLinks.map(({ href, icon, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-xl transition-colors duration-200"
            style={{ color: '#94a3b8' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#06b6d4')}
            onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
          >
            {icon}
          </a>
        ))}
      </div>

      <p className="text-sm" style={{ color: '#94a3b8' }}>
        © {year} Ushodaya Boddapati. All rights reserved.
      </p>
    </footer>
  );
}
