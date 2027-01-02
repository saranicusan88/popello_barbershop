export default function SocialLinks() {
  const instagram = import.meta.env.VITE_INSTAGRAM_URL;
  const facebook = import.meta.env.VITE_FACEBOOK_URL;
  if (!instagram && !facebook) return null;

  return (
    <div className="social-links">
      {instagram && <a
        href={instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" />
          <circle cx="12" cy="12" r="4.6" />
          <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      </a>}
      {facebook && <a
        href={facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23 12a11 11 0 1 0-12.72 10.87v-7.69H7.49V12h2.79V9.58c0-2.76 1.64-4.28 4.15-4.28 1.2 0 2.46.21 2.46.21v2.7H15.5c-1.37 0-1.79.85-1.79 1.72V12h3.05l-.49 3.18h-2.56v7.69A11 11 0 0 0 23 12Z" />
        </svg>
      </a>}
    </div>
  );
}
