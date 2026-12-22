import { useState } from 'react';
import { HeartHandshake, MessageCircle, Phone, Star } from 'lucide-react';
import { CLINIC, GENERAL_WHATSAPP_URL } from '../data/clinic';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="bg-gradient-to-br from-[#0f766e] via-[#0d826e] to-[#059669] text-white"
    >
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-white/95">
              <span className="inline-flex items-center gap-1 font-semibold text-white tabular-nums">
                <Star
                  className="h-4 w-4 fill-amber-300 text-amber-300"
                  aria-hidden="true"
                />
                {CLINIC.rating}★ on Google
              </span>
              <span aria-hidden="true" className="text-white/60">
                ·
              </span>
              <span>{CLINIC.shortLocation}</span>
            </p>

            <h1 className="mt-4 text-[clamp(2.35rem,5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
              {CLINIC.name}
            </h1>

            <p className="mt-4 max-w-xl text-xl font-medium leading-snug text-white sm:text-2xl">
              {CLINIC.tagline}
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90">
              A simple, approachable neighbourhood clinic in Vasco da Gama. Reach
              out on WhatsApp to ask about timings or request a visit.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-6 py-3 text-base font-semibold text-[#0f766e] shadow-md shadow-[#064e3b]/20 transition-all duration-150 hover:bg-[#ecfdf5] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Book on WhatsApp
              </a>

              <a
                href={CLINIC.phoneTel}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl border-2 border-white/85 bg-transparent px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/20 bg-[#0d6e66] shadow-xl shadow-[#064e3b]/25 lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {!imageError ? (
                <img
                  src={CLINIC.heroImage}
                  alt="Friendly illustration of a stethoscope, warm coral heart, and medical cross in teal and mint tones"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f766e] to-[#059669] p-8 text-center text-white">
                  <HeartHandshake
                    className="h-12 w-12 text-amber-300"
                    aria-hidden="true"
                  />
                  <p className="font-display text-lg font-semibold">
                    {CLINIC.name}
                  </p>
                  <p className="text-sm text-white/90">{CLINIC.shortLocation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
