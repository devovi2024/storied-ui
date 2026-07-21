// src/components/Footer/FooterComponents.jsx
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUp } from 'react-icons/fi';
import logo from '../../assets/deepryc.png'

export const Brand = memo(({ socialLinks }) => (
  <div className="space-y-4">
    <Link to="/" className="inline-block">
      <div className="flex items-center">
        <div className="flex h-11 w-11 items-center justify-center relative">
          <img src={logo} alt="DeepRyc Logo" className="h-8 w-8 object-contain relative z-10" />
          <span className="absolute left-[32px] top-1/2 -translate-y-1/2 text-2xl font-extrabold text-gray-800 whitespace-nowrap z-0">
            eepryc
          </span>
        </div>
      </div>
    </Link>

    <p className="text-sm leading-relaxed text-gray-600">
      Empowering the next generation of creators through quality education,
      innovative tools, and a supportive community that turns ideas into
      reality.
    </p>

    <div className="flex flex-wrap gap-2 pt-2">
      {socialLinks.map((social, idx) => (
        <a
          key={idx}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/40 bg-white/70 text-gray-500 shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-md ${social.color}`}
          aria-label={social.label}
        >
          <social.icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  </div>
));

Brand.displayName = 'Brand';

// QuickLinks Component - Memoized
export const QuickLinks = memo(({ links }) => (
  <div>
    <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-800">
      <span className="h-0.5 w-6 bg-amber-400" />
      Quick Links
    </h3>

    <ul className="space-y-2.5">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            to={link.href}
            className="group flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-amber-600"
          >
            {link.icon && (
              <link.icon className="h-3.5 w-3.5 text-amber-400 opacity-0 transition-opacity group-hover:opacity-100" />
            )}

            <span className="inline-block transition-transform group-hover:translate-x-1">
              {link.label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
));

QuickLinks.displayName = 'QuickLinks';

// LegalLinks Component - Memoized
export const LegalLinks = memo(({ links, onOpenModal }) => (
  <div>
    <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-800">
      <span className="h-0.5 w-6 bg-amber-400" />
      Legal
    </h3>

    <ul className="space-y-2.5">
      {links.map((link) => (
        <li key={link.label}>
          <button
            type="button"
            onClick={() => onOpenModal(link.modal)}
            className="group flex w-full items-center gap-2 text-left text-sm text-gray-600 transition-colors hover:text-amber-600"
          >
            <link.icon className="h-3.5 w-3.5 shrink-0 text-amber-400 opacity-0 transition-opacity group-hover:opacity-100" />

            <span className="inline-block transition-transform group-hover:translate-x-1">
              {link.label}
            </span>
          </button>
        </li>
      ))}
    </ul>
  </div>
));

LegalLinks.displayName = 'LegalLinks';

// Contact Component - Memoized
export const Contact = memo(
  ({ contactInfo}) => (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-800">
        <span className="h-0.5 w-6 bg-amber-400" />
        Contact
      </h3>

      <div className="space-y-2.5">
        {contactInfo.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 text-sm text-gray-600"
          >
            <item.icon className="h-4 w-4 shrink-0 text-amber-500" />

            {item.href ? (
              <a
                href={item.href}
                className="transition-colors hover:text-amber-600"
              >
                {item.text}
              </a>
            ) : (
              <span>{item.text}</span>
            )}
          </div>
        ))}
      </div>

  
    </div>
  ),
);

Contact.displayName = 'Contact';

// BottomBar Component - Memoized
export const BottomBar = memo(({ onScrollTop }) => (
  <div className="flex flex-col items-center justify-between gap-4 text-xs text-gray-500 sm:flex-row">
    <span>© 2026 deepryc. All rights reserved.</span>

    <div className="flex items-center gap-4">


      <button
        type="button"
        onClick={onScrollTop}
        className="rounded-lg border border-amber-200/40 bg-white/70 p-2 backdrop-blur-sm transition-all hover:scale-110 hover:bg-amber-50 hover:shadow-md"
        aria-label="Scroll to top"
      >
        <FiArrowUp className="h-4 w-4 text-amber-600" />
      </button>
    </div>
  </div>
));

BottomBar.displayName = 'BottomBar';