import {AlertCircle, CheckCircle2, Loader2} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {SERVICES} from '../data/services';

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
}

interface FormValues {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  website: string; // honeypot
}

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), 'General IT Consultation'];

export function EnquiryForm({defaultService = '', compact = false}: EnquiryFormProps) {
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    companyName: '',
    businessEmail: '',
    phone: '',
    service: defaultService || SERVICE_OPTIONS[0],
    location: '',
    message: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{referenceId: string; message: string} | null>(null);

  function validateClient(data: FormValues): Record<string, string> {
    const errors: Record<string, string> = {};
    if (data.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (data.companyName.trim().length < 2) {
      errors.companyName = 'Please enter your company or organisation name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.businessEmail.trim())) {
      errors.businessEmail = 'Please enter a valid business email address.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid 10 to 15 digit contact number.';
    }
    if (!SERVICE_OPTIONS.includes(data.service)) {
      errors.service = 'Please select the service you are interested in.';
    }
    if (data.location.trim().length < 2) {
      errors.location = 'Please enter your city or office location.';
    }
    if (data.message.trim().length < 15) {
      errors.message = 'Please share a brief overview of your requirements (at least 15 characters).';
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          ...values,
          formLoadedAt,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.success) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === 'object') {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'Unable to submit your enquiry right now. Please try again or call +91 11 4369 1785.',
        );
        return;
      }

      setSuccessData({
        referenceId: payload.referenceId,
        message: payload.message,
      });
      setValues({
        fullName: '',
        companyName: '',
        businessEmail: '',
        phone: '',
        service: defaultService || SERVICE_OPTIONS[0],
        location: '',
        message: '',
        website: '',
      });
    } catch {
      setServerError(
        'Network error while submitting your enquiry. Please check your connection or call +91 11 4369 1785.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (successData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900">Enquiry Received</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{successData.message}</p>
            <p className="mt-3 text-xs font-medium text-slate-600">
              Reference ID: <span className="font-mono-tabular font-semibold text-slate-900">{successData.referenceId}</span>
            </p>
            <button
              type="button"
              onClick={() => setSuccessData(null)}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-900 hover:bg-slate-50"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((prev) => ({...prev, website: e.target.value}))}
        />
      </div>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-slate-800">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => setValues((prev) => ({...prev, fullName: e.target.value}))}
            placeholder="e.g. Rajesh Sharma"
            className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {fieldErrors.fullName && <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-xs font-semibold text-slate-800">
            Company Name <span className="text-red-600">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            value={values.companyName}
            onChange={(e) => setValues((prev) => ({...prev, companyName: e.target.value}))}
            placeholder="Your organisation name"
            className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {fieldErrors.companyName && <p className="mt-1 text-xs text-red-700">{fieldErrors.companyName}</p>}
        </div>

        <div>
          <label htmlFor="businessEmail" className="block text-xs font-semibold text-slate-800">
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            value={values.businessEmail}
            onChange={(e) => setValues((prev) => ({...prev, businessEmail: e.target.value}))}
            placeholder="name@company.com"
            className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {fieldErrors.businessEmail && <p className="mt-1 text-xs text-red-700">{fieldErrors.businessEmail}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-slate-800">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues((prev) => ({...prev, phone: e.target.value}))}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {fieldErrors.phone && <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-semibold text-slate-800">
            Service Interested In <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={(e) => setValues((prev) => ({...prev, service: e.target.value}))}
            className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.service && <p className="mt-1 text-xs text-red-700">{fieldErrors.service}</p>}
        </div>

        <div>
          <label htmlFor="location" className="block text-xs font-semibold text-slate-800">
            Location <span className="text-red-600">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            value={values.location}
            onChange={(e) => setValues((prev) => ({...prev, location: e.target.value}))}
            placeholder="e.g. New Delhi, Gurugram, Mumbai"
            className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {fieldErrors.location && <p className="mt-1 text-xs text-red-700">{fieldErrors.location}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-slate-800">
          Message / Project Requirements <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          required
          value={values.message}
          onChange={(e) => setValues((prev) => ({...prev, message: e.target.value}))}
          placeholder="Tell us about your office size, IT infrastructure goals, hardware needs, or support timelines..."
          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        {fieldErrors.message && <p className="mt-1 text-xs text-red-700">{fieldErrors.message}</p>}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1D63FF] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{submitting ? 'Submitting Enquiry...' : 'Submit Consultation Request'}</span>
        </button>
      </div>
    </form>
  );
}
