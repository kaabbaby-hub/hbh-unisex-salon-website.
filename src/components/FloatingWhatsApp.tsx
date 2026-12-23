import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Phone, X } from 'lucide-react';
import { BRANCHES, buildWhatsAppUrl } from '../data/salonData';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Choose a branch to contact on WhatsApp"
          className="w-[min(300px,calc(100vw-2.5rem))] bg-[#141210] text-[#F8F5EF] border border-[#3A332B] p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#2F2A24]">
            <div>
              <p className="font-serif text-[21px] leading-tight text-[#F8F5EF]">
                Message HBH
              </p>
              <p className="mt-0.5 text-[12px] text-[#A89E90]">
                Choose your nearest branch
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp options"
              className="h-8 w-8 flex items-center justify-center text-[#B8AFA0] hover:text-[#F8F5EF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 divide-y divide-[#2F2A24]">
            {BRANCHES.map((branch) => {
              const waHref = buildWhatsAppUrl(
                branch.phoneDigits,
                `Hello HBH Unisex Salon (${branch.area}), I would like to enquire about your services and availability.`
              );
              return (
                <div key={branch.id} className="py-3.5 first:pt-2 last:pb-1 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-[19px] text-[#F8F5EF]">
                      {branch.area}
                    </span>
                    <span className="text-[12px] text-[#A89E90] tabular-nums">
                      {branch.phoneDisplay}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 text-[12px] font-medium bg-[#C9AD66] text-[#141210] hover:bg-[#D8BE79] transition-colors whitespace-nowrap"
                    >
                      WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={branch.telHref}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 text-[12px] font-medium text-[#F8F5EF] border border-[#3E372E] hover:border-[#C9AD66] transition-colors whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp contact options' : 'Contact HBH on WhatsApp'}
        className="h-13 w-13 sm:h-14 sm:w-14 rounded-full bg-[#141210] text-[#C9AD66] border border-[#C9AD66]/60 hover:bg-[#C9AD66] hover:text-[#141210] shadow-xl flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C9AD66]"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}
