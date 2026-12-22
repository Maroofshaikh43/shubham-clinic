import { ExternalLink, MapPin, MessageCircle, Smile, Star } from 'lucide-react';
import { CLINIC, TRUST_POINTS } from '../data/clinic';

const TRUST_ICONS = [Smile, MapPin, MessageCircle] as const;

export function TrustAndReviews() {
  return (
    <>
      <section className="bg-[#dff4f0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#102a2a]">
            Why patients trust us
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRUST_POINTS.map((point, index) => {
              const Icon = TRUST_ICONS[index];
              return (
                <article
                  key={point.title}
                  className="flex flex-col rounded-3xl border border-[#bfe3dc] bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fff1e6] text-[#f97316]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-[#102a2a]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#456060]">
                    {point.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0b3b3a] via-[#0f4c49] to-[#115e59] p-8 text-white shadow-xl shadow-[#0b3b3a]/15 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-7 w-7 fill-amber-400 text-amber-400 sm:h-8 sm:w-8"
                    />
                  ))}
                </div>
                <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight tracking-tight text-white tabular-nums">
                  {CLINIC.rating}★ on Google
                </h2>
                <p className="mt-2 text-base font-medium text-[#d1ece8] tabular-nums">
                  Based on {CLINIC.reviewCount} reviews on Google Maps
                </p>
              </div>

              <a
                href={CLINIC.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-[#0b3b3a] shadow-md shadow-[#052423]/20 transition-colors duration-150 hover:bg-[#ecfdf5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                Read reviews on Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
