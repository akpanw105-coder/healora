"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    question: "How can I book an appointment?",
    answer:
      "You can request an appointment directly through our online booking form above by selecting your preferred service, clinician, date, and time slot. Our clinic reception team will follow up shortly to confirm your visit.",
  },
  {
    question: "Can I choose a specific doctor?",
    answer:
      "Yes. You may select a preferred clinician from the dropdown menu in our appointment request form, or choose 'Any available clinician' for the earliest opening.",
  },
  {
    question: "How do I reschedule an appointment?",
    answer:
      "To reschedule or cancel an existing appointment, please call our clinic reception at (206) 555-0148 or email care@healora.health at least 24 hours in advance.",
  },
  {
    question: "What should I bring to my appointment?",
    answer:
      "Please bring a valid photo ID, your current insurance card (if applicable), a list of any medications you take, and any relevant recent test results or referral notes.",
  },
  {
    question: "How can I contact the clinic?",
    answer:
      "You can reach our reception team by phone at (206) 555-0148, by email at care@healora.health, or by using the Healora Assistant in the bottom-right corner for quick answers.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#FFFFFF] py-20 lg:py-24 border-t border-[#E8EDF3]"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <Reveal className="lg:col-span-5">
          <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#006878]">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] tracking-[-0.5px] font-semibold text-[#17243B] mt-2 text-balance">
            Clear Answers Before You Visit.
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-[#525F78] mt-3 text-pretty">
            Have another question? Reach out to our clinic reception at{" "}
            <a
              href="tel:2065550148"
              className="text-[#006878] font-semibold hover:underline"
            >
              (206) 555-0148
            </a>{" "}
            or ask the Healora Assistant.
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7 border-t border-[#E8EDF3] divide-y divide-[#E8EDF3]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group w-full flex items-center justify-between gap-4 text-left py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12BBD6] rounded transition-colors duration-150"
                >
                  <span className="font-title text-[17px] leading-[24px] font-semibold text-[#17243B] group-hover:text-[#006878] transition-colors duration-150">
                    {faq.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[#525F78] text-[20px] shrink-0 transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180 text-[#006878]" : "rotate-0"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? "remove" : "add"}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-body text-[15px] leading-[24px] text-[#525F78] pt-2.5 pr-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
