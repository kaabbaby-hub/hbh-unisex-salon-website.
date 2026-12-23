import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BRAND_ASSETS,
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../data/salonData';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');

  const categoryCounts = useMemo(() => {
    return {
      All: SERVICES.length,
      Hair: SERVICES.filter((s) => s.category === 'Hair').length,
      Beauty: SERVICES.filter((s) => s.category === 'Beauty').length,
      Other: SERVICES.filter((s) => s.category === 'Other').length,
    };
  }, []);

  const groupedServices = useMemo(() => {
    const categoriesToShow: ServiceCategory[] =
      activeCategory === 'All' ? ['Hair', 'Beauty', 'Other'] : [activeCategory];

    return categoriesToShow.map((category) => ({
      category,
      items: SERVICES.filter((s) => s.category === category),
    }));
  }, [activeCategory]);

  return (
    <section
      id="services"
      className="bg-[#EFEAE0] text-[#1C1815] py-20 sm:py-28 lg:py-32 border-b border-[#D9D0C1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header + category filter */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#CFC5B4]">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.05em] text-[#7D6226] mb-4">
              02. Our Services
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.1] font-normal text-[#141210]">
              Hair, beauty and grooming menu.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#5C554C] max-w-[54ch]">
              Browse the services available at HBH Unisex Salon. Select any service below
              to enquire directly with your preferred branch for pricing and availability.
            </p>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E5DEC9]/75 border border-[#CFC5B4] self-start lg:self-end shrink-0"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#7D6226] ${
                    isActive
                      ? 'bg-[#141210] text-[#F8F5EF]'
                      : 'text-[#4F483F] hover:text-[#141210]'
                  }`}
                >
                  {category}{' '}
                  <span
                    className={`ml-1 tabular-nums text-[12px] ${
                      isActive ? 'text-[#C9AD66]' : 'text-[#756C5F]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Two-column editorial layout: sticky visual anchor + ruled service catalog */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky real photography & consultation note */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <SalonImage
              src={BRAND_ASSETS.mirrorsWash}
              alt="HBH Unisex Salon illuminated styling mirrors and shampoo lounge."
              containerClassName="aspect-[4/3] w-full bg-[#E3DCD0]"
              className="hbh-photo-tone transition-transform duration-700 hover:scale-[1.03]"
            />

            <div className="pt-2 space-y-3">
              <h3 className="font-serif text-[24px] text-[#141210]">
                Pricing &amp; Consultation
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#5C554C]">
                Service pricing and session timing are provided directly by the Khairtabad
                and Banjara Hills branches based on your hair type, length, or occasion
                needs.
              </p>
              <button
                type="button"
                onClick={() => onSelectService('General pricing enquiry')}
                className="inline-flex items-center gap-2 pt-2 text-[13px] font-medium text-[#141210] border-b border-[#141210] pb-0.5 hover:text-[#7D6226] hover:border-[#7D6226] transition-colors cursor-pointer"
              >
                Ask about pricing &amp; availability
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          {/* Clean ruled service catalog */}
          <div className="lg:col-span-7 space-y-12">
            {groupedServices.map(({ category, items }) => (
              <Reveal key={category}>
                <div className="flex items-baseline justify-between pb-3 border-b border-[#141210]">
                  <h3 className="font-serif text-[28px] sm:text-[32px] font-normal text-[#141210]">
                    {category}
                  </h3>
                  <span className="text-[13px] text-[#5C554C] tabular-nums">
                    {items.length} {items.length === 1 ? 'service' : 'services'}
                  </span>
                </div>

                <ul className="divide-y divide-[#CFC5B4]">
                  {items.map((service, idx) => (
                    <li
                      key={service.id}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#F8F5EF]/60 px-2 -mx-2"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="text-[12px] text-[#7D6226] tabular-nums shrink-0 w-6">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[16px] sm:text-[17px] text-[#1C1815] font-normal truncate">
                          {service.name}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectService(service.name)}
                        aria-label={`Enquire about ${service.name}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5C554C] group-hover:text-[#141210] transition-colors whitespace-nowrap shrink-0 py-1.5 px-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#7D6226]"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
