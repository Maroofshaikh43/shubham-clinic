import { ExternalLink, MapPin, MessageCircle, Smile, Star } from 'lucide-react';
import { CLINIC, TRUST_POINTS } from '../data/clinic';

const TRUST_ICONS = [Smile, MapPin, MessageCircle] as const;

export function TrustAndReviews() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#102a2a]">
            Why patients trust us
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#e3efed] pt-10 md:grid-cols-3 md:gap-10">
            {TRUST_POINTS.map((point, index) => {
              const Icon = TRUST_ICONS[index];
              return (
                <div key={point.title} className="flex flex-col">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f0fdfa] text-[#0f766e]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-[#102a2a]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#456060]">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div
          id="reviews"
          className="mt-16 rounded-3xl border border-[#dce8e6] bg-[#f4f9f8] p-6 sm:mt-20 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-1" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((starIndex) => (
                  <Star
                    key={starIndex}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#102a2a] tabular-nums">
                {CLINIC.rating}★ on Google
              </h2>
              <p className="mt-1 text-sm font-medium text-[#456060] tabular-nums">
                Based on {CLINIC.reviewCount} reviews on Google Maps
              </p>
            </div>

            <a
              href={CLINIC.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#0f766e] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0d625c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e] sm:text-base"
            >
              Read reviews on Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
