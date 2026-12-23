import { ArrowRight, MapPin } from 'lucide-react';
import { BRAND_ASSETS, BRANCHES } from '../data/salonData';
import { SalonImage } from './SalonImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] bg-[#141210] text-[#F8F5EF] flex flex-col justify-between pt-20 overflow-hidden"
    >
      {/* Full-bleed authentic salon floor backdrop with measured contrast scrim */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={BRAND_ASSETS.heroWide}
          alt=""
          className="w-full h-full object-cover object-center hbh-photo-tone-dark opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/82 to-[#141210]/62" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-[#141210]/55" />
      </div>

      {/* Main focal viewport */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex items-center py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center w-full">
          {/* Editorial lead column */}
          <div className="lg:col-span-7 max-w-2xl">
            <p className="hero-enter text-[13px] tracking-[0.06em] text-[#C9AD66] mb-5">
              Khairtabad &amp; Banjara Hills · Hyderabad
            </p>

            <h1 className="hero-enter hero-enter-delay-1 font-serif font-normal text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] tracking-[-0.015em] text-[#F8F5EF]">
              Professional hair, beauty and bridal care in Hyderabad.
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-6 text-[16px] sm:text-[17px] leading-[1.7] text-[#DDD5C7] max-w-[54ch]">
              HBH Unisex Salon welcomes clients across two Hyderabad addresses—bringing
              hair styling, colour, keratin care, grooming, and bridal services together
              under one roof.
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium tracking-[0.02em] text-[#141210] bg-[#C9AD66] hover:bg-[#D8BE79] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] focus-visible:ring-[#C9AD66]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href="#branches"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium tracking-[0.02em] text-[#F8F5EF] border border-[#F8F5EF]/35 hover:border-[#C9AD66] hover:text-[#C9AD66] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210] focus-visible:ring-[#C9AD66]"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                Find Your Branch
              </a>
            </div>
          </div>

          {/* Right editorial framed salon detail */}
          <div className="hidden lg:block lg:col-span-5 hero-enter hero-enter-delay-2">
            <figure className="relative">
              <div className="p-2.5 border border-[#C9AD66]/35 bg-[#141210]/40 backdrop-blur-[2px]">
                <SalonImage
                  src={BRAND_ASSETS.heroDetail}
                  alt="Backlit styling mirrors and black-and-gold wash chair inside HBH Unisex Salon."
                  loading="eager"
                  containerClassName="aspect-[4/5] w-full bg-[#1D1A16]"
                  className="hbh-photo-tone transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[12px] text-[#B8AFA0]">
                <span>HBH Unisex Salon interior</span>
                <span>Authentic branch photography</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom hairline Google ratings ribbon */}
      <div className="relative z-10 border-t border-white/12 bg-[#141210]/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 items-center">
          {BRANCHES.map((branch) => (
            <a
              key={branch.id}
              href={`#branch-${branch.id}`}
              className="group flex items-baseline justify-between sm:justify-start gap-4 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
            >
              <span className="font-serif text-[20px] text-[#F8F5EF] group-hover:text-[#C9AD66] transition-colors whitespace-nowrap">
                {branch.area}
              </span>
              <span className="text-[#C8BFAF] tabular-nums whitespace-nowrap">
                {branch.googleRating}/5 Google · {branch.googleReviewCount} reviews
              </span>
            </a>
          ))}

          <div className="hidden lg:flex justify-end text-[12px] text-[#B5AB9D]">
            <span>Ratings sourced from Google Business listings</span>
          </div>
        </div>
      </div>
    </section>
  );
}
