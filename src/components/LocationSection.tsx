import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC } from '../data/clinic';

export function LocationSection() {
  return (
    <section id="location" className="bg-[#ecfdf5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#102a2a]">
          Find us in Baina
        </h2>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="h-[320px] w-full overflow-hidden rounded-3xl border border-[#c3ead9] bg-white shadow-sm sm:h-[380px] lg:h-full lg:min-h-[380px]">
              <iframe
                title="Shubham Clinic, Opp. Post Office, Baina, Vasco da Gama"
                src={CLINIC.mapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#c3ead9] bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e3f7ee] text-[#0f766e]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#102a2a]">
                    Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#456060]">
                    {CLINIC.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e3f7ee] text-[#0f766e]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#102a2a]">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href={CLINIC.phoneTel}
                    className="mt-1 inline-block text-sm font-medium text-[#0f766e] hover:underline tabular-nums"
                  >
                    {CLINIC.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e3f7ee] text-[#0f766e]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#102a2a]">
                    Clinic timings
                  </h3>
                  <p className="mt-1 text-sm text-[#456060]">To be confirmed</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={CLINIC.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0d625c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={CLINIC.phoneTel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-[#b9d4d0] bg-white px-5 py-3 text-sm font-semibold text-[#102a2a] transition-colors duration-150 hover:border-[#0f766e] hover:text-[#0f766e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call for timings
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
