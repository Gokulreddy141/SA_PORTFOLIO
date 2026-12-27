import { profile } from '../app/data';

const icons = {
  Email: <path d="M3 5h18v14H3z M3 6l9 7 9-7" />,
  Phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  LinkedIn: <path d="M4 4h16v16H4z M8 11v5 M8 8v.01 M12 16v-5 M12 13c0-3 4-3 4 0v3" />,
  GitHub: <path d="M9 19c-4 1.4-4-2.5-6-3m12 5v-3.5c0-1 .1-1.400-.5-2 2.8-.3 5.5-1.400 5.5-6a4.600 4.600 0 0 0-1.3-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 1.800 5.400 2.100 5.400 2.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 8.500c0 4.600 2.700 5.700 5.5 6-.6.600-.6 1.200-.5 2V20" />,
};

export default function Socials({ showText = false }) {
  const links = [
    ['Email', `mailto:${profile.email}`, profile.email],
    ['Phone', `tel:+44${profile.phone.replace(/\s/g, '').slice(1)}`, profile.phone],
    ['LinkedIn', `https://${profile.linkedin}`, profile.linkedin],
    ['GitHub', `https://${profile.github}`, profile.github],
  ];
  return (
    <ul className={showText ? 'socials list' : 'socials'}>
      {links.map(([name, href, text]) => (
        <li key={name}>
          <a href={href} aria-label={name} title={name} target={href.startsWith('https') ? '_blank' : undefined} rel="noreferrer">
            <span className="icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
            </span>
            {showText && <span>{text}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
