import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, BRANCHES } from '../data/salonData';

interface NavbarProps {
  onEnquireClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Branches', href: '#branches' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#141210]/95 backdrop-blur-md border-b border-[#2F2A24]'
            : 'bg-[#141210]/45 backdrop-blur-[2px] border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            onClick={handleLinkClick}
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66] rounded-sm"
            aria-label="HBH Unisex Salon home"
          >
            <img
              src={BRAND_ASSETS.logoEmblem}
              alt="HBH Unisex Salon official logo"
              className="h-10 w-10 rounded-full object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-serif text-[21px] sm:text-[23px] font-medium tracking-[0.02em] text-[#F8F5EF] whitespace-nowrap shrink-0">
              HBH Unisex Salon
            </span>
          </a>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] tracking-[0.04em] text-[#E6DFD3] hover:text-[#F8F5EF] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-[#C9AD66] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onEnquireClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.03em] text-[#141210] bg-[#C9AD66] hover:bg-[#D8BE79] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] focus-visible:ring-[#C9AD66]"
            >
              Enquire
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 text-[#F8F5EF] border border-white/20 hover:border-[#C9AD66] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height editorial menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 top-20 z-30 bg-[#141210] text-[#F8F5EF] transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-full flex flex-col justify-between px-6 py-10 overflow-y-auto">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-baseline justify-between py-5 border-b border-[#2F2A24] text-[#F8F5EF] hover:text-[#C9AD66] transition-colors"
              >
                <span className="font-serif text-3xl font-normal">
                  {link.label}
                </span>
                <span className="text-xs text-[#A89E90] tabular-nums">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onEnquireClick();
              }}
              className="w-full py-3.5 px-6 text-sm font-medium tracking-[0.03em] text-[#141210] bg-[#C9AD66] hover:bg-[#D8BE79] transition-colors cursor-pointer"
            >
              Send an Enquiry
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#2F2A24]">
              {BRANCHES.map((branch) => (
                <a
                  key={branch.id}
                  href={branch.telHref}
                  className="block py-2 text-sm text-[#D6CEC2] hover:text-[#C9AD66] transition-colors"
                >
                  <span className="block text-xs text-[#9C9284]">
                    {branch.area}
                  </span>
                  <span className="tabular-nums font-medium">
                    {branch.phoneDisplay}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
