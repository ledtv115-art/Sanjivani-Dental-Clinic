"use client";

import { useEffect, useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, CheckCircle2, MapPin, Phone } from "lucide-react";
import { ACTIVE_SERVICES, CLINIC } from "@/data/clinic";
import { buildAppointmentWhatsAppUrl, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function AppointmentSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [service, setService] = useState(
    ACTIVE_SERVICES[0]?.title ?? "General Dental Consultation"
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    setMinDate(`${year}-${month}-${day}`);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter the patient's full name.");
      return;
    }

    if (cleanedPhone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const whatsappUrl = buildAppointmentWhatsAppUrl({
      name: trimmedName,
      phone: phone.trim(),
      date,
      service,
      message,
    });

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="appointment" className="bg-iceBlue py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left info panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <span className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-aquaTeal">
            Appointment Booking
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-medicalBlue sm:text-4xl">
            Request Your Dental Consultation
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-deepNavy/75 sm:text-lg">
            Share your preferred date and service below. Submitting the form opens
            WhatsApp with your details ready to send so our clinic can share available
            timings quickly.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={CLINIC.phoneHref}
              className="flex items-center gap-4 rounded-2xl border border-white bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-iceBlue text-medicalBlue">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-secondary text-xs font-bold uppercase tracking-wider text-aquaTeal">
                  Call Directly
                </p>
                <p className="font-heading text-base font-bold text-deepNavy">
                  {CLINIC.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-whatsapp/15 text-whatsapp">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-secondary text-xs font-bold uppercase tracking-wider text-aquaTeal">
                  Quick WhatsApp Chat
                </p>
                <p className="font-heading text-base font-bold text-deepNavy">
                  Enquire About Timings
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-white bg-white/80 p-4 shadow-soft">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-iceBlue text-medicalBlue">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-secondary text-xs font-bold uppercase tracking-wider text-aquaTeal">
                  Clinic Address
                </p>
                <p className="mt-0.5 font-body text-sm leading-relaxed text-deepNavy/80">
                  {CLINIC.address}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right booking form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[2rem] border border-white bg-white p-6 shadow-cardHover sm:p-9"
          >
            <div className="flex items-center gap-3 border-b border-iceBlue pb-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-iceBlue text-aquaTeal">
                <CalendarCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-xl font-bold text-deepNavy">
                  Book an Appointment
                </h3>
                <p className="font-body text-xs text-deepNavy/60">
                  Instant enquiry sent straight to our clinic WhatsApp
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="patient-name"
                  className="font-secondary text-sm font-semibold text-deepNavy"
                >
                  Patient Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="patient-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter patient name"
                  className="mt-2 w-full rounded-xl border border-iceBlue bg-softGrey/60 px-4 py-3 font-body text-sm text-deepNavy outline-none transition-colors placeholder:text-deepNavy/40 focus:border-medicalBlue focus:bg-white focus:ring-2 focus:ring-medicalBlue/15"
                />
              </div>

              <div>
                <label
                  htmlFor="patient-phone"
                  className="font-secondary text-sm font-semibold text-deepNavy"
                >
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="patient-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-2 w-full rounded-xl border border-iceBlue bg-softGrey/60 px-4 py-3 font-body text-sm text-deepNavy outline-none transition-colors placeholder:text-deepNavy/40 focus:border-medicalBlue focus:bg-white focus:ring-2 focus:ring-medicalBlue/15"
                />
              </div>

              <div>
                <label
                  htmlFor="preferred-date"
                  className="font-secondary text-sm font-semibold text-deepNavy"
                >
                  Preferred Appointment Date
                </label>
                <input
                  id="preferred-date"
                  type="date"
                  min={minDate || undefined}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-iceBlue bg-softGrey/60 px-4 py-3 font-body text-sm text-deepNavy outline-none transition-colors focus:border-medicalBlue focus:bg-white focus:ring-2 focus:ring-medicalBlue/15"
                />
              </div>

              <div>
                <label
                  htmlFor="dental-service"
                  className="font-secondary text-sm font-semibold text-deepNavy"
                >
                  Select Dental Service
                </label>
                <select
                  id="dental-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-iceBlue bg-softGrey/60 px-4 py-3 font-body text-sm text-deepNavy outline-none transition-colors focus:border-medicalBlue focus:bg-white focus:ring-2 focus:ring-medicalBlue/15"
                >
                  {ACTIVE_SERVICES.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="patient-message"
                className="font-secondary text-sm font-semibold text-deepNavy"
              >
                Message <span className="font-normal text-deepNavy/50">(Optional)</span>
              </label>
              <textarea
                id="patient-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share any preferred time slot or brief concern..."
                className="mt-2 w-full resize-none rounded-xl border border-iceBlue bg-softGrey/60 px-4 py-3 font-body text-sm text-deepNavy outline-none transition-colors placeholder:text-deepNavy/40 focus:border-medicalBlue focus:bg-white focus:ring-2 focus:ring-medicalBlue/15"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-red-50 px-4 py-3 font-body text-sm font-medium text-red-700"
              >
                {error}
              </p>
            )}

            {submittedUrl && (
              <div
                role="status"
                className="mt-4 flex flex-col gap-2 rounded-xl border border-aquaTeal/30 bg-iceBlue px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-2.5 text-sm text-deepNavy">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-aquaTeal" />
                  <span>
                    Ready! WhatsApp should open with your enquiry details.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-secondary text-sm font-bold text-medicalBlue underline hover:text-deepNavy"
                  >
                    Open WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setName("");
                      setPhone("");
                      setDate("");
                      setMessage("");
                      setSubmittedUrl(null);
                    }}
                    className="shrink-0 font-secondary text-xs font-semibold text-deepNavy/65 hover:text-deepNavy"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-aquaTeal px-6 py-4 font-secondary text-sm font-bold text-white shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#19938f] sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Book via WhatsApp</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
