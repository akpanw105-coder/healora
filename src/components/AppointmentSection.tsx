"use client";

import { useState, useEffect } from "react";
import { Reveal } from "./Reveal";

export interface AppointmentSectionProps {
  preselectedService?: string;
  preselectedDoctor?: string;
}

const SERVICES = [
  "General Consultation",
  "Family Medicine",
  "Paediatric Care",
  "Dental Care",
  "Women's Health",
  "Laboratory Services",
];

const DOCTORS = [
  "No preference (any available doctor)",
  "Dr. Elena Vance — General Consultation",
  "Dr. Marcus Reid — Family Medicine",
  "Dr. Priya Nair — Paediatric Care",
  "Dr. David Chen — Dental Care",
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:15 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "04:45 PM",
];

export function AppointmentSection({
  preselectedService,
  preselectedDoctor,
}: AppointmentSectionProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [doctor, setDoctor] = useState("No preference (any available doctor)");
  const [date, setDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [reason, setReason] = useState("");

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setErrors((prev) => ({ ...prev, service: false }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDoctor) {
      setDoctor(preselectedDoctor);
    }
  }, [preselectedDoctor]);

  const handleTimeClick = (time: string) => {
    setSelectedTime((prev) => (prev === time ? "" : time));
    setErrors((prev) => ({ ...prev, time: false }));
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      "Hello Healora Clinic, I would like to request an appointment:",
      "",
      `*Patient Name:* ${fullName.trim()}`,
      `*WhatsApp / Phone:* ${phone.trim()}`,
    ];
    if (email.trim()) {
      lines.push(`*Email:* ${email.trim()}`);
    }
    lines.push(
      `*Preferred Service:* ${service}`,
      `*Preferred Doctor:* ${doctor}`,
      `*Preferred Date:* ${date}`,
      `*Preferred Time:* ${selectedTime}`
    );
    if (reason.trim()) {
      lines.push(`*Additional Message / Reason:* ${reason.trim()}`);
    }
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, boolean> = {};

    if (!fullName.trim()) newErrors.fullName = true;
    if (email.trim() && !email.includes("@")) newErrors.email = true;
    if (!phone.trim()) newErrors.phone = true;
    if (!service) newErrors.service = true;
    if (!date) newErrors.date = true;
    if (!selectedTime) newErrors.time = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const rawNumber = process.env.NEXT_PUBLIC_CLINIC_WHATSAPP_NUMBER ?? "";
    const clinicNumber = rawNumber.replace(/\D/g, "");
    const message = buildWhatsAppMessage();
    const url = clinicNumber
      ? `https://wa.me/${clinicNumber}?text=${encodeURIComponent(message)}`
      : "";

    setWhatsappUrl(url);
    setIsSubmitted(true);

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setService("");
    setDoctor("No preference (any available doctor)");
    setDate("");
    setSelectedTime("");
    setReason("");
    setErrors({});
    setWhatsappUrl("");
    setIsSubmitted(false);
  };

  return (
    <section
      id="appointments"
      className="bg-[#FFFFFF] py-20 lg:py-24 border-t border-[#E8EDF3]"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Editorial Intro */}
        <Reveal className="lg:col-span-5">
          <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#006878]">
            APPOINTMENT REQUEST
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] tracking-[-0.5px] font-semibold text-[#17243B] mt-2 text-balance">
            Book Your Appointment.
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-[#525F78] mt-3 text-pretty">
            Schedule a visit with our healthcare team. Tell us what you need, choose a convenient time and we&apos;ll take it from there.
          </p>

          <div className="mt-8 p-5 rounded-md bg-[#F7FAFC] border border-[#E8EDF3] flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[#006878] text-[20px] mt-0.5"
                aria-hidden="true"
              >
                schedule
              </span>
              <div>
                <h3 className="font-label text-[14px] font-semibold text-[#17243B]">
                  Pending Clinic Confirmation
                </h3>
                <p className="font-body text-[13px] leading-[20px] text-[#525F78] mt-0.5">
                  Submitting this form sends an appointment request. Our reception team will contact you shortly to confirm your exact visit time.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Column: Form or Success State */}
        <Reveal delay={100} className="lg:col-span-7">
          {isSubmitted ? (
            <div
              role="status"
              aria-live="polite"
              className="bg-[#FFFFFF] border border-[#E8EDF3] rounded-lg p-6 sm:p-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EAF9FC] text-[#006878] font-label text-[12px] font-semibold mb-4">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chat
                </span>
                Request Ready · Send via WhatsApp
              </div>

              <h3 className="font-headline text-[28px] leading-[34px] font-semibold text-[#17243B]">
                Your appointment request is ready.
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-[#525F78] mt-2">
                Send your details to our team on WhatsApp. Our team will contact you to confirm your appointment and assign an available doctor.
              </p>

              {!whatsappUrl && (
                <div
                  role="alert"
                  className="mt-4 p-3.5 rounded bg-[#FFF8EB] border border-[#7A4F01]/20 text-[#7A4F01] font-body text-[13px]"
                >
                  Clinic WhatsApp number is not configured yet (set{" "}
                  <code className="font-mono font-semibold">NEXT_PUBLIC_CLINIC_WHATSAPP_NUMBER</code>
                  ). Once configured, clicking submit will open WhatsApp with your prefilled request.
                </div>
              )}

              <div className="mt-6 border border-[#E8EDF3] rounded-md bg-[#F7FAFC] divide-y divide-[#E8EDF3]">
                <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-label text-[13px] font-semibold text-[#525F78]">
                    Patient Name
                  </span>
                  <span className="font-body text-[15px] text-[#17243B] font-medium">
                    {fullName}
                  </span>
                </div>
                <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-label text-[13px] font-semibold text-[#525F78]">
                    Contact
                  </span>
                  <span className="font-body text-[15px] text-[#17243B]">
                    {email.trim() ? `${phone} · ${email}` : phone}
                  </span>
                </div>
                <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-label text-[13px] font-semibold text-[#525F78]">
                    Medical Service
                  </span>
                  <span className="font-body text-[15px] text-[#17243B] font-medium">
                    {service}
                  </span>
                </div>
                <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-label text-[13px] font-semibold text-[#525F78]">
                    Preferred Clinician
                  </span>
                  <span className="font-body text-[15px] text-[#17243B]">
                    {doctor}
                  </span>
                </div>
                <div className="p-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-label text-[13px] font-semibold text-[#525F78]">
                    Requested Date &amp; Time
                  </span>
                  <span className="font-body text-[15px] text-[#17243B] font-medium">
                    {date} at {selectedTime}
                  </span>
                </div>
                {reason.trim() && (
                  <div className="p-4 flex flex-col gap-1">
                    <span className="font-label text-[13px] font-semibold text-[#525F78]">
                      Reason for Visit
                    </span>
                    <span className="font-body text-[14px] text-[#17243B]">
                      {reason}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#12BBD6] text-[#17243B] font-label text-[14px] font-semibold hover:bg-[#0FA9C2] active:scale-[0.98] transition-all duration-200"
                    >
                      Open WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#E8EDF3] bg-[#FFFFFF] text-[#17243B] font-label text-[14px] font-semibold hover:border-[#12BBD6] active:scale-[0.98] transition-all duration-200"
                  >
                    Request Another Appointment
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] border border-[#E8EDF3] rounded-lg p-6 sm:p-8 flex flex-col gap-5"
            >
              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="p-3.5 rounded bg-[#FFEDEA] border border-[#BA1A1A]/30 text-[#690005] font-body text-[14px] flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    error
                  </span>
                  Please complete all highlighted required fields before submitting.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block font-label text-[13px] font-semibold text-[#17243B] mb-1.5"
                  >
                    Full name <span className="text-[#BA1A1A]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setErrors((prev) => ({ ...prev, fullName: false }));
                    }}
                    placeholder="Jane Doe"
                    className={`w-full px-3.5 py-2.5 rounded border font-body text-[15px] text-[#17243B] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#12BBD6] ${
                      errors.fullName ? "border-[#BA1A1A] bg-[#FFEDEA]/30" : "border-[#E8EDF3]"
                    }`}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block font-label text-[13px] font-semibold text-[#17243B] mb-1.5"
                  >
                    Email address <span className="text-[#525F78] font-normal">(optional)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: false }));
                    }}
                    placeholder="jane@example.com"
                    className={`w-full px-3.5 py-2.5 rounded border font-body text-[15px] text-[#17243B] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#12BBD6] ${
                      errors.email ? "border-[#BA1A1A] bg-[#FFEDEA]/30" : "border-[#E8EDF3]"
                    }`}
                  />
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block font-label text-[13px] font-semibold text-[#17243B] mb-1.5"
                  >
                    WhatsApp / Phone number <span className="text-[#BA1A1A]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: false }));
                    }}
                    placeholder="(206) 555-0199"
                    className={`w-full px-3.5 py-2.5 rounded border font-body text-[15px] text-[#17243B] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#12BBD6] ${
                      errors.phone ? "border-[#BA1A1A] bg-[#FFEDEA]/30" : "border-[#E8EDF3]"
                    }`}
                  />
                </div>

                {/* Medical Department / Service */}
                <div>
                  <label
                    htmlFor="service"
                    className="block font-label text-[13px] font-semibold text-[#17243B] mb-1.5"
                  >
                    Medical department / service <span className="text-[#BA1A1A]">*</span>
                  </label>
                  <select
                    id="service"
                    required
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setErrors((prev) => ({ ...prev, service: false }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded border font-body text-[15px] text-[#17243B] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#12BBD6] ${
                      errors.service ? "border-[#BA1A1A] bg-[#FFEDEA]/30" : "border-[#E8EDF3]"
                    }`}
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Doctor */}
                <div>
                  <label
                    htmlFor="doctor"
                    className="block font-label text-[13px] font-semibold text-[#17243B] mb-1.5"
                  >
                    Preferred doctor <span className="text-[#525F78] font-normal">(optional)</span>
                  </label>
                  <select
                    id="doctor"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded border border-[#E8EDF3] font-body text-[15px] text-[#17243B] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#12BBD6]"
                  >
                    {DOCTORS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="date"
                    className="block font-label text-[13px] font-semibold text-[#17243B] mb-1.5"
                  >
                    Preferred appointment date <span className="text-[#BA1A1A]">*</span>
                  </label>
                  <input
                    id="date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setErrors((prev) => ({ ...prev, date: false }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded border font-body text-[15px] text-[#17243B] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#12BBD6] ${
                      errors.date ? "border-[#BA1A1A] bg-[#FFEDEA]/30" : "border-[#E8EDF3]"
                    }`}
                  />
                </div>
              </div>

              {/* Available Appointment Time */}
              <div>
                <span className="block font-label text-[13px] font-semibold text-[#17243B] mb-2">
                  Available appointment time <span className="text-[#BA1A1A]">*</span>
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {TIME_SLOTS.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => handleTimeClick(time)}
                        className={`py-2.5 px-3 rounded border font-mono text-[14px] font-medium active:scale-[0.98] transition-all duration-150 ${
                          isSelected
                            ? "bg-[#EAF9FC] border-[#12BBD6] text-[#17243B] ring-1 ring-[#12BBD6]"
                            : errors.time
                            ? "bg-[#FFFFFF] border-[#BA1A1A] text-[#17243B] hover:border-[#12BBD6]"
                            : "bg-[#FFFFFF] border-[#E8EDF3] text-[#17243B] hover:border-[#12BBD6]"
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reason for visit */}
              <div>
                <label
                  htmlFor="reason"
                  className="block font-label text-[13px] font-semibold text-[#17243B] mb-1.5"
                >
                  Reason for visit <span className="text-[#525F78] font-normal">(optional)</span>
                </label>
                <textarea
                  id="reason"
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Share any symptoms, questions, or preferences for your visit..."
                  className="w-full px-3.5 py-2.5 rounded border border-[#E8EDF3] font-body text-[15px] text-[#17243B] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#12BBD6]"
                />
              </div>

              <button
                type="submit"
                className="mt-1 w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#12BBD6] text-[#17243B] font-label text-[15px] font-semibold hover:bg-[#0FA9C2] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8739D4] focus-visible:ring-offset-2 transition-all duration-200"
              >
                <span>Request Appointment via WhatsApp</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
