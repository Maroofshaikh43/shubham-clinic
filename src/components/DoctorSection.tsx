export function DoctorSection() {
  return (
    <section
      id="doctor"
      className="border-y border-[#e3efed] bg-[#f0fdfa] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#d6e8e5] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            <div
              aria-label="Doctor monogram placeholder"
              className="flex h-40 w-40 items-center justify-center rounded-3xl border border-[#cde5e0] bg-gradient-to-br from-[#e6f7f4] to-[#f4fbfa] sm:h-48 sm:w-48"
            >
              <span className="font-display text-5xl font-bold tracking-tight text-[#0f766e] sm:text-6xl">
                Dr
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-[#102a2a]">
              About the doctor
            </h2>
            <p className="mt-3 text-lg font-medium text-[#456060]">
              Doctor details to be added
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[#e3efed] pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold text-[#5c7878]">
                  Doctor name
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#102a2a]">
                  To be confirmed
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#5c7878]">
                  Clinic timings
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#102a2a]">
                  To be confirmed
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#5c7878]">
                  Treatments
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#102a2a]">
                  To be confirmed
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
