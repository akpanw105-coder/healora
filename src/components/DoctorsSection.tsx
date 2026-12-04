"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

export interface DoctorsSectionProps {
  onSelectDoctor: (doctorOption: string, service: string) => void;
}

const DOCTORS = [
  {
    name: "Dr. Elena Vance",
    specialty: "General Consultation",
    specialtyColor: "text-[#006878]",
    optionValue: "Dr. Elena Vance — General Consultation",
    bio: "Focused on attentive primary care, preventive check-ups, and clear patient communication.",
    image: "/images/doctor-elena-vance.jpg",
    initials: "EV",
  },
  {
    name: "Dr. Marcus Reid",
    specialty: "Family Medicine",
    specialtyColor: "text-[#8739D4]",
    optionValue: "Dr. Marcus Reid — Family Medicine",
    bio: "Dedicated to long-term family health and collaborative care plans for every generation.",
    image: "/images/doctor-marcus-reid.jpg",
    initials: "MR",
  },
  {
    name: "Dr. Priya Nair",
    specialty: "Paediatric Care",
    specialtyColor: "text-[#006878]",
    optionValue: "Dr. Priya Nair — Paediatric Care",
    bio: "Creates a calm, reassuring space for children and supports parents with practical guidance.",
    image: "/images/doctor-priya-nair.jpg",
    initials: "PN",
  },
  {
    name: "Dr. David Chen",
    specialty: "Dental Care",
    specialtyColor: "text-[#8739D4]",
    optionValue: "Dr. David Chen — Dental Care",
    bio: "Provides gentle preventative and restorative dental care with comfort at the forefront.",
    image: "/images/doctor-david-chen.jpg",
    initials: "DC",
  },
];

export function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="doctors"
      className="bg-[#F7FAFC] py-20 lg:py-24 border-t border-[#E8EDF3]"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#8739D4]">
            OUR DOCTORS
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] tracking-[-0.5px] font-semibold text-[#17243B] mt-2 text-balance">
            Meet the People Behind Your Care.
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-[#525F78] mt-3 text-pretty">
            Get to know our clinicians and request an appointment with the doctor who best fits your needs.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doc, idx) => (
            <Reveal key={doc.name} delay={idx * 80} className="h-full">
              <article className="group bg-[#FFFFFF] border border-[#E8EDF3] rounded-md overflow-hidden flex flex-col justify-between h-full transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_14px_30px_-10px_rgba(23,36,59,0.1)] hover:border-[#D5E0EC]">
                <div>
                  <div className="aspect-[3/4] w-full bg-[#F7FAFC] border-b border-[#E8EDF3] overflow-hidden relative">
                    {failedImages[doc.name] ? (
                      <div
                        className="flex w-full h-full items-center justify-center bg-[#EAF9FC] text-[#17243B] font-display text-4xl font-semibold"
                        aria-hidden="true"
                      >
                        {doc.initials}
                      </div>
                    ) : (
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [doc.name]: true }))
                        }
                      />
                    )}
                  </div>
                  <div className="p-5 flex flex-col gap-1">
                    <span
                      className={`font-label text-[12px] font-semibold uppercase tracking-[0.8px] ${doc.specialtyColor}`}
                    >
                      {doc.specialty}
                    </span>
                    <h3 className="font-title text-[20px] leading-[28px] font-semibold text-[#17243B]">
                      {doc.name}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-[#525F78] mt-1">
                      {doc.bio}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <a
                    href="#appointments"
                    onClick={() => onSelectDoctor(doc.optionValue, doc.specialty)}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#E8EDF3] text-[#17243B] font-label text-[13px] font-semibold hover:border-[#12BBD6] hover:bg-[#EAF9FC] active:scale-[0.98] transition-all duration-200"
                  >
                    Request Appointment
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
