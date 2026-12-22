import {
  Stethoscope,
  Thermometer,
  HeartPulse,
  CalendarCheck,
} from 'lucide-react';
import { SERVICES } from '../data/clinic';

const SERVICE_STYLES = [
  {
    Icon: Stethoscope,
    cardBg: 'bg-[#ecfdf5] border-[#bbeed9] hover:border-[#6ee7b7]',
    iconBg: 'bg-[#d1fae5] text-[#0f766e]',
    indexColor: 'text-[#0f766e]',
  },
  {
    Icon: Thermometer,
    cardBg: 'bg-[#f0f9ff] border-[#c5e4fa] hover:border-[#7dd3fc]',
    iconBg: 'bg-[#e0f2fe] text-[#0369a1]',
    indexColor: 'text-[#0369a1]',
  },
  {
    Icon: HeartPulse,
    cardBg: 'bg-[#fff7ed] border-[#fcd9b6] hover:border-[#fdba74]',
    iconBg: 'bg-[#ffedd5] text-[#c2410c]',
    indexColor: 'text-[#c2410c]',
  },
  {
    Icon: CalendarCheck,
    cardBg: 'bg-[#f5f3ff] border-[#ddd6fe] hover:border-[#c4b5fd]',
    iconBg: 'bg-[#ede9fe] text-[#6d28d9]',
    indexColor: 'text-[#6d28d9]',
  },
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
          <p className="text-sm font-medium text-[#4f6e6e]">
            Services to be confirmed
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const { Icon, cardBg, iconBg, indexColor } = SERVICE_STYLES[index];
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-colors duration-150 ${cardBg}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`text-xs font-semibold tracking-wide tabular-nums ${indexColor}`}
                    >
                      {service.id}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-[#102a2a]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3a5252]">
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
