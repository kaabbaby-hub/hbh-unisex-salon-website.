import { BRAND_ASSETS, BRAND_COPY } from '../data/salonData';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

export function About() {
  return (
    <section
      id="about"
      className="bg-[#F8F5EF] text-[#1C1815] py-20 sm:py-28 lg:py-32 border-b border-[#DDD5C7]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left column: Editorial statement + official HBH emblem */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-[13px] tracking-[0.05em] text-[#7D6226] mb-5">
                01. About HBH
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.14] font-normal text-[#141210]">
                Two neighbourhoods in Hyderabad, one standard of salon care.
              </h2>

              <p className="mt-7 font-serif text-[22px] sm:text-[25px] leading-[1.48] text-[#2A241E] max-w-[34ch]">
                {BRAND_COPY.description}
              </p>

              <p className="mt-6 text-[15px] leading-[1.75] text-[#5C554C] max-w-[54ch]">
                {BRAND_COPY.experienceNote}
              </p>
            </div>

            {/* Official logo lockup on subtle warm surface */}
            <div className="mt-12 pt-8 border-t border-[#DDD5C7] flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="h-24 w-24 shrink-0 rounded-full bg-[#EFEAE0] p-1.5 border border-[#D9D0C1] flex items-center justify-center">
                <img
                  src={BRAND_ASSETS.logoEmblem}
                  alt="Official HBH Unisex Salon circular gold emblem"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-[22px] text-[#141210]">
                  HBH Unisex Salon
                </p>
                <p className="mt-1 text-[13px] leading-[1.6] text-[#5C554C] max-w-[40ch]">
                  Serving walk-in and enquiry appointments across Khairtabad and Banjara
                  Hills. Contact your preferred branch for current pricing and timings.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right column: Real salon lounge photo with balanced full-height composition */}
          <Reveal delayMs={100} className="lg:col-span-6 flex flex-col">
            <SalonImage
              src={BRAND_ASSETS.lounge}
              alt="HBH Unisex Salon client reception desk, waiting lounge seating, and hair treatment zone."
              containerClassName="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[460px] w-full bg-[#EFEAE0]"
              className="hbh-photo-tone transition-transform duration-700 hover:scale-[1.02]"
            />
            <div className="mt-3 flex items-center justify-between text-[12px] text-[#5C554C]">
              <span>Reception and client waiting lounge</span>
              <span>HBH Unisex Salon, Hyderabad</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
