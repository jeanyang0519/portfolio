import { contactLinks } from '@/data/contactLinks';

export default function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-20">
      <nav className="max-w-6xl mx-auto flex justify-end gap-6 px-6 py-5">
        {contactLinks.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white text-sm font-medium drop-shadow hover:opacity-80 transition-opacity"
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
