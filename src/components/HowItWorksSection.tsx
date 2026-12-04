import { Reveal } from "./Reveal";

export function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Explore",
      description:
        "Discover the services and healthcare professionals available to support your wellbeing.",
    },
    {
      num: "02",
      title: "Book",
      description:
        "Choose your preferred service and request an appointment at a time that suits you.",
    },
    {
      num: "03",
      title: "Get Care",
      description:
        "Receive confirmation from the clinic and attend your appointment with confidence.",
    },
  ];

  return (
    <section className="bg-[#F7FAFC] py-20 lg:py-24 border-t border-[#E8EDF3]">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#8739D4]">
            HOW IT WORKS
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] tracking-[-0.5px] font-semibold text-[#17243B] mt-2 text-balance">
            Getting the Care You Need Is Simple.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E8EDF3] pt-8">
          {steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 90} className="flex flex-col gap-2">
              <span className="font-mono text-[14px] font-medium text-[#006878]">
                {step.num}
              </span>
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-[#17243B]">
                {step.title}
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-[#525F78]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
