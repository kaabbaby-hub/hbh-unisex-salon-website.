import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import { BRANCHES, type BranchId } from '../data/salonData';
import { Reveal } from './Reveal';

interface BranchesProps {
  onEnquireBranch: (branchId: BranchId) => void;
}

export function Branches({ onEnquireBranch }: BranchesProps) {
  return (
    <section
      id="branches"
      className="bg-[#141210] text-[#F8F5EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#2F2A24]">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.05em] text-[#C9AD66] mb-4">
              03. Our Branches
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.1] font-normal text-[#F8F5EF]">
              Visit HBH in Khairtabad or Banjara Hills.
            </h2>
          </div>
          <p className="text-[14px] leading-[1.65] text-[#B8AFA0] max-w-[38ch]">
            Each branch has a dedicated phone number, directions link, and enquiry
            contact. Ratings shown below are from Google Business listings.
          </p>
        </Reveal>

        {/* Two dedicated branch panels */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {BRANCHES.map((branch, index) => (
            <Reveal
              key={branch.id}
              delayMs={index * 80}
              className="flex flex-col h-full"
            >
              <article
                id={`branch-${branch.id}`}
                className="flex flex-col justify-between h-full bg-[#1C1916] border border-[#2F2A24] p-7 sm:p-10 transition-colors duration-300 hover:border-[#C9AD66]/50"
              >
                <div>
                  {/* Header row: branch index + Google rating */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2F2A24]">
                    <span className="text-[12px] tracking-[0.06em] text-[#C9AD66] tabular-nums">
                      {branch.label} · Hyderabad
                    </span>

                    <div className="flex items-center gap-2 text-[13px] text-[#E6DFD3] tabular-nums">
                      <Star
                        className="h-3.5 w-3.5 text-[#C9AD66] fill-[#C9AD66] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-medium">{branch.googleRating}/5</span>
                      <span className="text-[#9E9487]">
                        ({branch.googleReviewCount} Google reviews)
                      </span>
                    </div>
                  </div>

                  {/* Branch name */}
                  <div className="mt-7">
                    <h3 className="font-serif text-[34px] sm:text-[40px] leading-[1.08] font-normal text-[#F8F5EF]">
                      {branch.area}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#B8AFA0]">
                      {branch.businessName}
                    </p>
                  </div>

                  {/* Structured branch details */}
                  <dl className="mt-8 space-y-5 text-[14px] sm:text-[15px]">
                    <div className="flex items-start gap-3.5">
                      <MapPin
                        className="h-4 w-4 text-[#C9AD66] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">Address</dt>
                        <dd className="leading-[1.65] text-[#DFD8CC]">
                          {branch.address}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Phone
                        className="h-4 w-4 text-[#C9AD66] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">Phone number</dt>
                        <dd>
                          <a
                            href={branch.telHref}
                            className="text-[#F8F5EF] font-medium tabular-nums hover:text-[#C9AD66] transition-colors"
                          >
                            {branch.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock
                        className="h-4 w-4 text-[#C9AD66] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">Hours</dt>
                        <dd className="text-[#DFD8CC]">
                          <span className="font-medium text-[#F8F5EF]">
                            {branch.hoursDisplay}
                          </span>
                          <span className="block text-[13px] text-[#9E9487] mt-0.5">
                            {branch.hoursNote}
                          </span>
                        </dd>
                      </div>
                    </div>

                    {branch.instagramUrl && branch.instagramHandle && (
                      <div className="flex items-start gap-3.5">
                        <Instagram
                          className="h-4 w-4 text-[#C9AD66] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="sr-only">Instagram</dt>
                          <dd>
                            <a
                              href={branch.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[#DFD8CC] hover:text-[#C9AD66] transition-colors"
                            >
                              {branch.instagramHandle}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Branch action buttons */}
                <div className="mt-10 pt-7 border-t border-[#2F2A24] space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => onEnquireBranch(branch.id)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium text-[#141210] bg-[#C9AD66] hover:bg-[#D8BE79] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1916] focus-visible:ring-[#C9AD66]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      Enquire with Branch
                    </button>

                    <a
                      href={branch.telHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium text-[#F8F5EF] border border-[#F8F5EF]/25 hover:border-[#C9AD66] hover:text-[#C9AD66] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9AD66]"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      Call {branch.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={branch.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 py-1.5 text-[13px] text-[#C9AD66] hover:text-[#E2C87F] transition-colors"
                    >
                      Get Directions on Google Maps
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    {branch.verifiedBookingUrl && (
                      <a
                        href={branch.verifiedBookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-1.5 text-[13px] text-[#DFD8CC] hover:text-[#F8F5EF] transition-colors"
                      >
                        Book Online
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
