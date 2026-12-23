import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRANCHES,
  SERVICES,
  buildWhatsAppUrl,
  formatEnquiryMessage,
  getBranchById,
  type BranchId,
} from '../data/salonData';
import { Reveal } from './Reveal';

interface ContactEnquiryProps {
  selectedBranch: BranchId;
  onBranchChange: (branchId: BranchId) => void;
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface PreparedEnquiry {
  branchArea: string;
  phoneDisplay: string;
  telHref: string;
  whatsappUrl: string;
  message: string;
}

export function ContactEnquiry({
  selectedBranch,
  onBranchChange,
  selectedService,
  onServiceChange,
}: ContactEnquiryProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const branch = getBranchById(selectedBranch);

  // Clear stale prepared summary if user switches branch or service before resending
  useEffect(() => {
    setPrepared(null);
    setCopied(false);
  }, [selectedBranch, selectedService]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setCopied(false);

    const trimmedName = name.trim();
    const phoneDigitsOnly = phone.replace(/\D/g, '');

    if (!trimmedName) {
      setError('Please enter your name so the branch knows who is enquiring.');
      return;
    }

    if (phoneDigitsOnly.length < 8) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    const message = formatEnquiryMessage({
      branch,
      name: trimmedName,
      phone: phone.trim(),
      service: selectedService || 'General pricing enquiry',
      preferredTime,
      notes,
    });

    const whatsappUrl = buildWhatsAppUrl(branch.phoneDigits, message);

    setPrepared({
      branchArea: branch.area,
      phoneDisplay: branch.phoneDisplay,
      telHref: branch.telHref,
      whatsappUrl,
      message,
    });
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const hairServices = SERVICES.filter((s) => s.category === 'Hair');
  const beautyServices = SERVICES.filter((s) => s.category === 'Beauty');
  const otherServices = SERVICES.filter((s) => s.category === 'Other');

  return (
    <section
      id="contact"
      className="bg-[#EFEAE0] text-[#1C1815] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left column: Direct branch directory */}
          <Reveal className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-[13px] tracking-[0.05em] text-[#7D6226] mb-4">
                05. Contact &amp; Enquiry
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.1] font-normal text-[#141210]">
                Speak with your preferred branch.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#5C554C]">
                Choose a branch to prepare a WhatsApp enquiry message or call directly for
                pricing, service details, and availability.
              </p>
            </div>

            <div className="space-y-8 pt-2 border-t border-[#CFC5B4]">
              {BRANCHES.map((item) => (
                <div
                  key={item.id}
                  className="pt-6 border-b border-[#CFC5B4] pb-6 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-[25px] text-[#141210]">
                      {item.area}
                    </h3>
                    <span className="text-[12px] text-[#5C554C] tabular-nums">
                      {item.hoursDisplay}
                    </span>
                  </div>

                  <p className="mt-2 text-[14px] leading-[1.65] text-[#5C554C]">
                    {item.address}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
                    <a
                      href={item.telHref}
                      className="inline-flex items-center gap-1.5 font-medium text-[#141210] hover:text-[#7D6226] transition-colors tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {item.phoneDisplay}
                    </a>

                    <a
                      href={item.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#5C554C] hover:text-[#141210] transition-colors"
                    >
                      Directions
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    {item.instagramUrl && (
                      <a
                        href={item.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#5C554C] hover:text-[#141210] transition-colors"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        Instagram
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right column: Working WhatsApp enquiry form */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="bg-[#F8F5EF] border border-[#D9D0C1] p-7 sm:p-10">
              <div className="pb-6 border-b border-[#DDD5C7]">
                <h3 className="font-serif text-[28px] sm:text-[32px] font-normal text-[#141210]">
                  Appointment Enquiry
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5C554C]">
                  This form prepares a WhatsApp message for your chosen branch. Submitting
                  does not confirm a booking until the salon replies.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-6" noValidate>
                {/* Branch selection */}
                <fieldset>
                  <legend className="text-[13px] font-medium text-[#1C1815] mb-2.5">
                    Select branch
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BRANCHES.map((item) => {
                      const active = selectedBranch === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onBranchChange(item.id)}
                          aria-pressed={active}
                          className={`text-left px-4 py-3.5 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6226] ${
                            active
                              ? 'border-[#141210] bg-[#141210] text-[#F8F5EF]'
                              : 'border-[#CFC5B4] bg-transparent text-[#1C1815] hover:border-[#7D6226]'
                          }`}
                        >
                          <span className="block font-serif text-[20px] leading-tight">
                            {item.area}
                          </span>
                          <span
                            className={`block mt-0.5 text-[12px] tabular-nums ${
                              active ? 'text-[#C9AD66]' : 'text-[#5C554C]'
                            }`}
                          >
                            {item.phoneDisplay}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name and phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-[13px] font-medium text-[#1C1815] mb-2"
                    >
                      Your name <span className="text-[#7D6226]">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#CFC5B4] text-[15px] text-[#1C1815] placeholder:text-[#8E8477] focus:outline-none focus:border-[#141210] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[13px] font-medium text-[#1C1815] mb-2"
                    >
                      Phone number <span className="text-[#7D6226]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98765 43210"
                      className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#CFC5B4] text-[15px] text-[#1C1815] placeholder:text-[#8E8477] focus:outline-none focus:border-[#141210] transition-colors tabular-nums"
                    />
                  </div>
                </div>

                {/* Service and preferred time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-[13px] font-medium text-[#1C1815] mb-2"
                    >
                      Service of interest
                    </label>
                    <select
                      id="enquiry-service"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#CFC5B4] text-[15px] text-[#1C1815] focus:outline-none focus:border-[#141210] transition-colors"
                    >
                      <option value="General pricing enquiry">
                        General pricing enquiry
                      </option>
                      <optgroup label="Hair">
                        {hairServices.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Beauty">
                        {beautyServices.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Other">
                        {otherServices.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block text-[13px] font-medium text-[#1C1815] mb-2"
                    >
                      Preferred day or time (optional)
                    </label>
                    <input
                      id="enquiry-time"
                      type="text"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      placeholder="e.g. Saturday afternoon"
                      className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#CFC5B4] text-[15px] text-[#1C1815] placeholder:text-[#8E8477] focus:outline-none focus:border-[#141210] transition-colors"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-[13px] font-medium text-[#1C1815] mb-2"
                  >
                    Questions or notes (optional)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ask about pricing, hair length considerations, bridal consultations, or availability."
                    className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#CFC5B4] text-[15px] text-[#1C1815] placeholder:text-[#8E8477] focus:outline-none focus:border-[#141210] transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-[13px] text-[#8B2E24] bg-[#F5E7E5] border border-[#D8B4AF] px-4 py-3"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium text-[#F8F5EF] bg-[#141210] hover:bg-[#2B251F] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7D6226]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C9AD66]" />
                    Prepare WhatsApp Enquiry
                  </button>

                  <a
                    href={branch.telHref}
                    className="text-[13px] text-[#5C554C] hover:text-[#141210] transition-colors tabular-nums"
                  >
                    Or call {branch.area}: {branch.phoneDisplay}
                  </a>
                </div>
              </form>

              {/* Transparent WhatsApp hand-off panel (never fakes a booking confirmation) */}
              {prepared && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 border border-[#A6863E] bg-[#EFEAE0] p-6 space-y-4"
                >
                  <div>
                    <p className="text-[12px] tracking-[0.05em] text-[#7D6226]">
                      Ready to send · Not yet confirmed
                    </p>
                    <h4 className="mt-1 font-serif text-[23px] text-[#141210]">
                      Your enquiry for {prepared.branchArea} is ready.
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#4F483F]">
                      Open WhatsApp below to send your message directly to HBH{' '}
                      {prepared.branchArea} ({prepared.phoneDisplay}). Your appointment is
                      only confirmed once the salon responds.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-[13px] leading-[1.6] text-[#2B251F] bg-[#F8F5EF] border border-[#D9D0C1] p-4">
                    {prepared.message}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={prepared.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium text-[#141210] bg-[#C9AD66] hover:bg-[#D8BE79] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Open in WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-[#1C1815] border border-[#1C1815]/30 hover:border-[#141210] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          Message copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy message
                        </>
                      )}
                    </button>

                    <a
                      href={prepared.telHref}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-[#1C1815] border border-[#1C1815]/30 hover:border-[#141210] transition-colors whitespace-nowrap"
                    >
                      <Phone className="h-4 w-4" />
                      Call {prepared.branchArea}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
