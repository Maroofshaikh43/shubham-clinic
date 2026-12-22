import { useState } from 'react';
import { MessageCircle, Phone, Star, HeartHandshake } from 'lucide-react';
import { CLINIC, GENERAL_WHATSAPP_URL } from '../data/clinic';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#f0fdfa] via-[#f8fcfb] to-white"
    >
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-[#456060]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#102a2a] tabular-nums">
                <Star
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                {CLINIC.rating}★ on Google
              </span>
              <span aria-hidden="true" className="text-[#94b1ad]">
                ·
              </span>
              <span>{CLINIC.shortLocation}</span>
            </p>

            <h1 className="mt-4 text-[clamp(2.35rem,5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#102a2a]">
              {CLINIC.name}
            </h1>

            <p className="mt-4 max-w-xl text-xl font-medium leading-snug text-[#0f766e] sm:text-2xl">
              {CLINIC.tagline}
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#456060]">
              A simple, approachable neighbourhood clinic in Vasco da Gama. Reach
              out on WhatsApp to ask about timings or request a visit.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#0f766e] px-6 py-3 text-base font-semibold text-white transition-all duration-150 hover:bg-[#0d625c] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Book on WhatsApp
              </a>

              <a
                href={CLINIC.phoneTel}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl border border-[#b9d4d0] bg-white px-6 py-3 text-base font-semibold text-[#102a2a] transition-colors duration-150 hover:border-[#0f766e] hover:bg-[#f0fdfa] hover:text-[#0f766e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
              >
                <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#dce8e6] bg-[#e6f5f2] lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {!imageError ? (
                <img
                  src={CLINIC.heroImage}
                  alt="Calm sunlit clinic interior with white plaster wall and a soft teal vase holding eucalyptus"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#e6f7f4] to-[#f7fbfa] p-8 text-center">
                  <HeartHandshake
                    className="h-12 w-12 text-[#0f766e]"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg font-semibold text-[#102a2a]">
                    {CLINIC.name}
                  </p>
                  <p className="text-sm text-[#456060]">{CLINIC.shortLocation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
