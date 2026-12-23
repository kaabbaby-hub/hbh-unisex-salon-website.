import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND_ASSETS, BRAND_COPY, BRANCHES } from '../data/salonData';

export function Footer() {
  return (
    <footer className="bg-[#141210] text-[#F8F5EF] pt-16 pb-12 border-t border-[#2F2A24]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#2F2A24]">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
            >
              <img
                src={BRAND_ASSETS.logoEmblem}
                alt="HBH Unisex Salon official logo"
                className="h-12 w-12 rounded-full object-contain shrink-0"
              />
              <span className="font-serif text-[25px] font-normal text-[#F8F5EF]">
                HBH Unisex Salon
              </span>
            </a>

            <p className="text-[14px] leading-[1.7] text-[#A89E90] max-w-[34ch]">
              {BRAND_COPY.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="text-[12px] tracking-[0.06em] text-[#C9AD66] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#D6CEC2]">
              {[
                { label: 'About HBH', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Our Branches', href: '#branches' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#C9AD66] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Both branches */}
          {BRANCHES.map((branch) => (
            <div key={branch.id} className="lg:col-span-3 space-y-2.5">
              <p className="text-[12px] tracking-[0.06em] text-[#C9AD66] mb-4">
                {branch.area}
              </p>
              <p className="text-[13px] leading-[1.65] text-[#A89E90]">
                {branch.address}
              </p>
              <p>
                <a
                  href={branch.telHref}
                  className="text-[14px] text-[#F8F5EF] hover:text-[#C9AD66] transition-colors tabular-nums"
                >
                  {branch.phoneDisplay}
                </a>
              </p>
              <p className="text-[12px] text-[#8F8578] tabular-nums">
                {branch.googleRating}/5 Google ({branch.googleReviewCount} reviews) ·{' '}
                {branch.hoursDisplay}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px]">
                <a
                  href={branch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#C9AD66] hover:text-[#E2C87F] transition-colors"
                >
                  Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {branch.instagramUrl && (
                  <a
                    href={branch.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#D6CEC2] hover:text-[#C9AD66] transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    Instagram
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#8F8578]">
          <p>© {new Date().getFullYear()} HBH Unisex Salon, Hyderabad.</p>
          <p>Enquiries are sent directly to the branch you select.</p>
        </div>
      </div>
    </footer>
  );
}
