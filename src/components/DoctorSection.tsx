export function DoctorSection() {
  return (
    <section
      id="doctor"
      className="border-y border-[#d1f0e3] bg-[#ecfdf5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#ccebd9] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            <div
              aria-label="Doctor monogram placeholder"
              className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#0f766e] to-[#059669] shadow-lg shadow-[#0f766e]/20 sm:h-44 sm:w-44"
            >
              <span className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                Dr
              </span>
            </div>
          </div>

          <div className="text-center lg:col-span-8 lg:text-left">
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#102a2a]">
              About the doctor
            </h2>
            <p className="mt-3 text-lg font-semibold text-[#0f766e]">
              Doctor details to be added
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#456060]">
              Doctor details, timings and treatments will be added soon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
