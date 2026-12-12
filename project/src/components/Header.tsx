import { useEffect, useState } from 'react';
import { PawPrint, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#features', label: 'Возможности' },
  { href: '#why', label: 'Почему ЛапаРядом' },
  { href: '#preorder', label: 'Предзаказ' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-sand/60'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20">
        <a href="#top" onClick={closeMenu} className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest text-white shadow-md">
            <PawPrint className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-xl font-bold tracking-tight text-forest">
            ЛапаРядом
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#preorder"
            className="rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-forest-light hover:-translate-y-0.5"
          >
            Оформить предзаказ
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-forest transition-colors hover:bg-forest/10 md:hidden"
        >
          {menuOpen ? (
            <X className="h-6 w-6" aria-hidden />
          ) : (
            <Menu className="h-6 w-6" aria-hidden />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-sand/60 bg-white px-4 pb-6 pt-2 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-cream hover:text-forest"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#preorder"
              onClick={closeMenu}
              className="mt-3 rounded-full bg-forest px-6 py-3 text-center text-base font-semibold text-white shadow-md"
            >
              Оформить предзаказ
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
