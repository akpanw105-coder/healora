"use client";

import { Reveal } from "./Reveal";

export interface ServicesSectionProps {
  onSelectService: (service: string) => void;
}

const SERVICES = [
  {
    name: "General Consultation",
    icon: "stethoscope",
    description:
      "Unhurried primary care visits for routine check-ups, new symptoms, and ongoing health guidance.",
  },
  {
    name: "Family Medicine",
    icon: "family_restroom",
    description:
      "Continuous, relationship-based healthcare supporting adults, parents, and older family members.",
  },
  {
    name: "Paediatric Care",
    icon: "child_care",
    description:
      "Gentle, reassuring medical care tailored for infants, children, and adolescents as they grow.",
  },
  {
    name: "Dental Care",
    icon: "dentistry",
    description:
      "Preventative oral check-ups, hygiene, and restorative care delivered in a calm setting.",
  },
  {
    name: "Women's Health",
    icon: "health_and_safety",
    description:
      "Respectful, dedicated consultations for preventative screenings and everyday women's wellbeing.",
  },
  {
    name: "Laboratory Services",
    icon: "biotech",
    description:
      "Convenient sample collection and diagnostic testing coordinated directly with your clinician.",
  },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-[#F7FAFC] py-20 lg:py-24 border-t border-[#E8EDF3]"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
          <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#8739D4]">
            MEDICAL SERVICES
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] font-semibold text-[#17243B] mt-2 text-balance">
            Care for Every Stage of Life.
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-[#525F78] mt-3 text-pretty">
            Explore the healthcare services available to support your wellbeing.
          </p>
          <a
            href="#appointments"
            className="group mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFFFFF] border border-[#E8EDF3] font-label text-[13px] font-semibold text-[#17243B] hover:border-[#12BBD6] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
          >
            <span>Request a Consultation</span>
            <span
              className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </a>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8 bg-[#FFFFFF] border border-[#E8EDF3] rounded-md divide-y divide-[#E8EDF3]">
          {SERVICES.map((service) => (
            <a
              key={service.name}
              href="#appointments"
              onClick={() => onSelectService(service.name)}
              className="group p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7FAFC] active:bg-[#F1F6FA] transition-colors duration-200"
            >
              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-[#006878] text-[22px] mt-0.5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                >
                  {service.icon}
                </span>
                <div>
                  <h3 className="font-title text-[20px] leading-[28px] font-semibold text-[#17243B] transition-colors duration-200 group-hover:text-[#006878]">
                    {service.name}
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-[#525F78] mt-1">
                    {service.description}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-[13px] font-semibold text-[#006878] group-hover:text-[#8739D4] transition-colors duration-200 shrink-0">
                Learn More{" "}
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
