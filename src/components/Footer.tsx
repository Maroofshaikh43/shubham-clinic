import { CLINIC } from '../data/clinic';

export function Footer() {
  return (
    <footer className="border-t border-[#e3efed] bg-[#f8fcfb] pb-24 pt-10 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[#102a2a]">
              {CLINIC.name}
            </p>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#456060]">
              {CLINIC.address}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-sm text-[#456060] sm:text-right">
            <a
              href={CLINIC.phoneTel}
              className="font-semibold text-[#0f766e] hover:underline tabular-nums"
            >
              {CLINIC.phoneDisplay}
            </a>
            <span>{CLINIC.tagline}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#dce8e6] pt-6 text-xs text-[#5c7878] sm:flex-row sm:items-center">
          <p>{CLINIC.emergencyLine}</p>
          <p>© {new Date().getFullYear()} {CLINIC.name}</p>
        </div>
      </div>
    </footer>
  );
}
