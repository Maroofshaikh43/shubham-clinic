import { CLINIC } from '../data/clinic';

export function Footer() {
  return (
    <footer className="bg-[#0b3534] pb-24 pt-12 text-white sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-white">
              {CLINIC.name}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#d1e9e5]">
              {CLINIC.address}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-sm sm:text-right">
            <a
              href={CLINIC.phoneTel}
              className="font-semibold text-white underline-offset-4 hover:underline tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {CLINIC.phoneDisplay}
            </a>
            <span className="text-[#d1e9e5]">{CLINIC.tagline}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-[#c2e0db] sm:flex-row sm:items-center">
          <p className="font-medium text-white/95">{CLINIC.emergencyLine}</p>
          <p>© {new Date().getFullYear()} {CLINIC.name}</p>
        </div>
      </div>
    </footer>
  );
}
