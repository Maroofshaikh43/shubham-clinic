import {
  Stethoscope,
  Thermometer,
  HeartPulse,
  CalendarCheck,
} from 'lucide-react';
import { SERVICES } from '../data/clinic';

const SERVICE_ICONS = [
  Stethoscope,
  Thermometer,
  HeartPulse,
  CalendarCheck,
] as const;

export function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#102a2a]">
              Services
            </h2>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-[#456060]">
              Everyday care focused on keeping local families comfortable and
              informed.
            </p>
          </div>
          <p className="text-sm font-medium text-[#5c7878]">
            Services to be confirmed
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-[#dce8e6] bg-[#f4f9f8] p-6 transition-colors duration-150 hover:border-[#b7d6d1]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e3f4f1] text-[#0f766e]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tracking-wide text-[#5c7878] tabular-nums">
                      {service.id}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-[#102a2a]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#456060]">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
