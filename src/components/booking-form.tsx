"use client";

import { useMemo, useState } from "react";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDateTime: string;
  passengers: string;
  luggage: string;
  vehicleClass: string;
  notes: string;
};

type Submission = {
  reference: string;
  pickupTime: string;
};

const VEHICLE_CLASSES = [
  { value: "signature-sedan", label: "Signature Sedan · 1-3 guests" },
  { value: "executive-suv", label: "Executive SUV · 1-5 guests" },
  { value: "business-van", label: "Business Van · 4-7 guests" },
  { value: "presidential", label: "Presidential Edition · 1-3 guests" },
];

const createInitialForm = (): FormState => ({
  fullName: "",
  email: "",
  phone: "",
  pickupLocation: "",
  dropoffLocation: "",
  pickupDateTime: "",
  passengers: "1",
  luggage: "0",
  vehicleClass: VEHICLE_CLASSES[0]?.value ?? "",
  notes: "",
});

const MINIMUM_NOTICE_HOURS = 4;

const addHours = (date: Date, hours: number) => {
  const result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result;
};

const formatDateTimeLocal = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

export function BookingForm() {
  const [form, setForm] = useState<FormState>(createInitialForm);
  const [error, setError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<Submission | null>(null);

  const minPickupDateTime = useMemo(() => {
    return formatDateTimeLocal(addHours(new Date(), MINIMUM_NOTICE_HOURS));
  }, []);

  const leadTimeWarning = useMemo(() => {
    if (!form.pickupDateTime) return null;
    const selected = new Date(form.pickupDateTime);
    const minimum = addHours(new Date(), MINIMUM_NOTICE_HOURS);
    if (selected < minimum) {
      const formatter = new Intl.RelativeTimeFormat(undefined, {
        numeric: "auto",
      });
      const diffMs = minimum.getTime() - selected.getTime();
      const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
      return `Bookings must be reserved at least ${MINIMUM_NOTICE_HOURS} hours in advance. Choose a pickup time ${formatter.format(diffHours, "hour")} or later.`;
    }
    return null;
  }, [form.pickupDateTime]);

  const handleChange = (
    field: keyof FormState,
    value: string | number | undefined,
  ) => {
    setForm((current) => ({
      ...current,
      [field]: typeof value === "string" ? value : String(value ?? ""),
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmission(null);

    if (!form.pickupDateTime) {
      setError("Choose your pickup date and time to continue.");
      return;
    }

    const selected = new Date(form.pickupDateTime);
    const minimum = addHours(new Date(), MINIMUM_NOTICE_HOURS);

    if (selected < minimum) {
      setError(
        `Your pickup must be scheduled at least ${MINIMUM_NOTICE_HOURS} hours ahead.`,
      );
      return;
    }

    const reference = `LX-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    setSubmission({
      reference,
      pickupTime: new Intl.DateTimeFormat(undefined, {
        dateStyle: "full",
        timeStyle: "short",
      }).format(selected),
    });

    setForm(createInitialForm());
    setError(null);
  };

  return (
    <section
      id="book"
      className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm shadow-lg md:p-8"
    >
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
          Advance reservations
        </p>
        <h2 className="text-2xl font-semibold text-white md:text-3xl">
          Reserve your chauffeur
        </h2>
        <p className="text-sm text-white/70">
          Every itinerary is reviewed by our concierge team. Submit your request
          and we&apos;ll confirm within minutes.
        </p>
      </div>

      <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-2 text-sm text-white/80">
          Full name
          <input
            required
            value={form.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            placeholder="Alex Morgan"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-white/80">
          Business email
          <input
            type="email"
            required
            value={form.email}
            onChange={(event) => handleChange("email", event.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            placeholder="alex@company.com"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-white/80">
          Mobile number
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(event) => handleChange("phone", event.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            placeholder="+1 212 555 0100"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-white/80">
          Pickup location
          <input
            required
            value={form.pickupLocation}
            onChange={(event) =>
              handleChange("pickupLocation", event.target.value)
            }
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            placeholder="Four Seasons Downtown"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-white/80">
          Destination
          <input
            required
            value={form.dropoffLocation}
            onChange={(event) =>
              handleChange("dropoffLocation", event.target.value)
            }
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            placeholder="Teterboro Airport"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-white/80">
          Pickup date &amp; time
          <input
            type="datetime-local"
            required
            min={minPickupDateTime}
            value={form.pickupDateTime}
            onChange={(event) =>
              handleChange("pickupDateTime", event.target.value)
            }
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
          />
        </label>

        <div className="grid grid-cols-2 gap-4 md:col-span-2">
          <label className="flex flex-col gap-2 text-sm text-white/80">
            Passengers
            <input
              type="number"
              min={1}
              max={7}
              required
              value={form.passengers}
              onChange={(event) =>
                handleChange("passengers", event.target.value)
              }
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-white/80">
            Luggage pieces
            <input
              type="number"
              min={0}
              max={10}
              value={form.luggage}
              onChange={(event) => handleChange("luggage", event.target.value)}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            />
          </label>
        </div>

        <label className="flex flex-col gap-2 text-sm text-white/80 md:col-span-2">
          Preferred vehicle class
          <select
            value={form.vehicleClass}
            onChange={(event) =>
              handleChange("vehicleClass", event.target.value)
            }
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
          >
            {VEHICLE_CLASSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-white/80 md:col-span-2">
          Trip preferences (optional)
          <textarea
            rows={3}
            value={form.notes}
            onChange={(event) => handleChange("notes", event.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-200/40"
            placeholder="In-ride refreshments, multi-stop itinerary, VIP terminal access…"
          />
        </label>

        <div className="space-y-4 md:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-amber-300 px-6 py-3 text-base font-semibold text-zinc-900 transition hover:bg-amber-200 focus:outline-none focus:ring-4 focus:ring-amber-200/50 md:w-max md:px-10"
          >
            Request confirmation
          </button>

          <p className="text-xs text-white/60">
            We confirm every reservation manually to guarantee driver quality.
            Your card is only charged after final confirmation.
          </p>

          {error ? (
            <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
              {error}
            </p>
          ) : null}

          {leadTimeWarning ? (
            <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
              {leadTimeWarning}
            </p>
          ) : null}

          {submission ? (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-4 text-sm text-emerald-100">
              <p className="font-semibold">
                Thank you. Your itinerary reference is {submission.reference}.
              </p>
              <p>We&apos;ll be in touch shortly to confirm {submission.pickupTime}.</p>
            </div>
          ) : null}
        </div>
      </form>
    </section>
  );
}

export default BookingForm;
