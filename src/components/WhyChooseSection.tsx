import { Reveal } from "./Reveal";

export function WhyChooseSection() {
  const reasons = [
    {
      num: "01",
      title: "Patient-first approach",
      description:
        "Every visit is structured around listening clearly and answering your questions.",
    },
    {
      num: "02",
      title: "Convenient scheduling",
      description:
        "Request your preferred service, clinician, and time slot in moments.",
    },
    {
      num: "03",
      title: "Professional healthcare team",
      description:
        "Coordinated care across general practice, family medicine, and specialist suites.",
    },
    {
      num: "04",
      title: "Friendly patient support",
      description:
        "A calm, welcoming clinic team and virtual assistant ready to guide you.",
    },
  ];

  return (
    <section className="bg-[#FFFFFF] py-20 lg:py-24 border-t border-[#E8EDF3]">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#006878]">
            WHY CHOOSE HEALORA
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] tracking-[-0.5px] font-semibold text-[#17243B] mt-2 text-balance">
            Your Health Deserves Thoughtful Care.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#E8EDF3] pt-8">
          {reasons.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 80} className="flex flex-col gap-2">
              <span className="font-mono text-[14px] font-medium text-[#8739D4]">
                {item.num}
              </span>
              <h3 className="font-title text-[17px] leading-[24px] font-semibold text-[#17243B]">
                {item.title}
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-[#525F78]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
