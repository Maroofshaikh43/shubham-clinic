import { type FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CLINIC } from '../data/clinic';

interface FormValues {
  name: string;
  phone: string;
  date: string;
  reason: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  reason?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentForm() {
  const today = useMemo(() => getTodayIsoDate(), []);
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    date: '',
    reason: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');

  function validate(current: FormValues): FormErrors {
    const next: FormErrors = {};
    if (!current.name.trim()) {
      next.name = 'Please enter the patient name.';
    }
    const digits = current.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    if (!current.date.trim()) {
      next.date = 'Please pick a preferred date.';
    }
    if (!current.reason.trim()) {
      next.reason = 'Please share a short reason for your visit.';
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = [
      'Hello Shubham Clinic, I would like to request an appointment.',
      '',
      `Patient Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Preferred Date: ${values.date}`,
      `Reason: ${values.reason.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setSubmittedMessage(message);
    setSubmittedUrl(url);

    // Trigger external WhatsApp handoff via anchor element rather than window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleReset() {
    setSubmittedUrl(null);
    setSubmittedMessage('');
    setValues({ name: '', phone: '', date: '', reason: '' });
    setErrors({});
  }

  return (
    <section
      id="book"
      className="bg-gradient-to-br from-[#0f766e] via-[#0d826e] to-[#059669] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-tight text-white">
              Book an appointment
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/92">
              Fill in your details and we will open WhatsApp with your message
              ready to send to {CLINIC.name}.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/25 pt-6 text-sm text-white/90">
              <p>
                <span className="block text-xs font-semibold text-white/80">
                  Prefer to call directly?
                </span>
                <a
                  href={CLINIC.phoneTel}
                  className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-white underline-offset-4 hover:underline tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  {CLINIC.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="block text-xs font-semibold text-white/80">
                  Timings
                </span>
                <span className="mt-1 block text-sm font-medium text-white">
                  To be confirmed
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 text-[#102a2a] shadow-2xl shadow-[#064e3b]/20 sm:p-8">
              {submittedUrl ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#0f766e]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-[#102a2a]">
                        Your WhatsApp message is ready
                      </h3>
                      <p className="mt-1 text-sm text-[#456060]">
                        If WhatsApp did not open automatically, tap the button
                        below to send your request.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-2xl bg-[#f0fdfa] p-4 font-sans text-sm leading-relaxed text-[#102a2a]">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#0f766e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0d625c]"
                    >
                      <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                      Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-2xl border border-[#b9d4d0] bg-white px-5 py-3 text-sm font-semibold text-[#102a2a] transition-colors hover:bg-[#f4f9f8]"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-sm font-medium text-[#102a2a]"
                      >
                        Patient name
                      </label>
                      <input
                        id="patient-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Full name"
                        className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#c8dcd9] bg-white px-4 text-base text-[#102a2a] placeholder:text-[#6f8d8a] focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-sm font-medium text-[#102a2a]"
                      >
                        Phone number
                      </label>
                      <input
                        id="patient-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#c8dcd9] bg-white px-4 text-base text-[#102a2a] placeholder:text-[#6f8d8a] focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20 tabular-nums"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-medium text-[#102a2a]"
                    >
                      Preferred date
                    </label>
                    <input
                      id="preferred-date"
                      name="date"
                      type="date"
                      min={today}
                      value={values.date}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, date: e.target.value }));
                        if (errors.date) {
                          setErrors((prev) => ({ ...prev, date: undefined }));
                        }
                      }}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#c8dcd9] bg-white px-4 text-base text-[#102a2a] focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20 tabular-nums"
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="visit-reason"
                      className="block text-sm font-medium text-[#102a2a]"
                    >
                      Reason for visit
                    </label>
                    <input
                      id="visit-reason"
                      name="reason"
                      type="text"
                      maxLength={140}
                      value={values.reason}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, reason: e.target.value }));
                        if (errors.reason) {
                          setErrors((prev) => ({ ...prev, reason: undefined }));
                        }
                      }}
                      placeholder="Short note (e.g., general check-up, fever)"
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#c8dcd9] bg-white px-4 text-base text-[#102a2a] placeholder:text-[#6f8d8a] focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#0f766e]/20"
                    />
                    {errors.reason && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.reason}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#0f766e] px-6 py-3 text-base font-semibold text-white transition-all duration-150 hover:bg-[#0d625c] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Send Request on WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
