import { contactLinks } from '@/data/contactLinks';

export default function Footer() {
  return (
    <footer className="bg-[#4A9FE8] text-white">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="quicksand-font text-lg font-semibold">Jean Yang</p>

        <ul className="flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
          {contactLinks.map(({ label, handle, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${handle}`}
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {handle}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-white/70">© {new Date().getFullYear()} Jean Yang</p>
      </div>
    </footer>
  );
}
