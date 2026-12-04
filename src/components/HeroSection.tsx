import { Reveal } from "./Reveal";

export function HeroSection() {
  const trustItems = [
    {
      icon: "favorite",
      iconColor: "text-[#006878]",
      title: "Patient-centred care",
      description: "Attentive consultations tailored to your individual health goals.",
    },
    {
      icon: "medical_services",
      iconColor: "text-[#8739D4]",
      title: "Experienced clinicians",
      description: "A dedicated team committed to clear, thoughtful guidance.",
    },
    {
      icon: "event_available",
      iconColor: "text-[#006878]",
      title: "Convenient scheduling",
      description: "Simple online appointment requests designed around your day.",
    },
    {
      icon: "support_agent",
      iconColor: "text-[#8739D4]",
      title: "Compassionate support",
      description: "Warm guidance from your first question through follow-up care.",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section id="home" className="bg-[#FFFFFF] pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <span
              className="font-label text-[12px] font-semibold uppercase tracking-widest text-[#8739D4] animate-hero-down"
              style={{ animationDelay: "60ms" }}
            >
              YOUR HEALTH, OUR PRIORITY
            </span>
            <h1 className="font-display text-[36px] leading-[42px] lg:text-[54px] lg:leading-[60px] tracking-[-0.75px] font-semibold text-[#17243B] text-balance">
              <span
                className="block animate-hero-down"
                style={{ animationDelay: "160ms" }}
              >
                Better Healthcare
              </span>
              <span
                className="block animate-hero-down"
                style={{ animationDelay: "260ms" }}
              >
                Starts With Better Care.
              </span>
            </h1>
            <p
              className="font-body text-[17px] leading-[28px] text-[#525F78] max-w-prose text-pretty animate-hero-up"
              style={{ animationDelay: "360ms" }}
            >
              Experience thoughtful, accessible healthcare with a team dedicated to your wellbeing. From everyday consultations to specialist care, we&apos;re here to make your healthcare journey simpler.
            </p>
            <div
              className="flex flex-wrap items-center gap-4 pt-2 animate-hero-up"
              style={{ animationDelay: "460ms" }}
            >
              <a
                href="#appointments"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#12BBD6] text-[#17243B] font-label text-[15px] font-semibold hover:bg-[#0FA9C2] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8739D4] focus-visible:ring-offset-2 transition-all duration-200"
              >
                Book an Appointment
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FFFFFF] text-[#17243B] border border-[#E8EDF3] font-label text-[15px] font-semibold hover:border-[#17243B] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12BBD6] transition-all duration-200"
              >
                Explore Our Services
              </a>
            </div>
            <p
              className="font-body text-[13px] leading-[20px] text-[#525F78] pt-1 flex items-center gap-2 animate-hero-up"
              style={{ animationDelay: "540ms" }}
            >
              <span className="w-4 h-px bg-[#006878] inline-block" aria-hidden="true" />
              Care that puts you first.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div
              className="rounded-md overflow-hidden border border-[#E8EDF3] bg-[#F7FAFC] animate-hero-image"
              style={{ animationDelay: "220ms" }}
            >
              <img
                src="/images/hero-clinic.jpg"
                alt="Friendly Healora physician smiling in a bright modern clinic"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / VALUE STRIP */}
      <section className="bg-[#F7FAFC] border-y border-[#E8EDF3] py-10">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-[#E8EDF3]">
          {trustItems.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 75}
              className={`flex flex-col gap-1.5 ${
                idx === 0
                  ? "lg:pr-6"
                  : idx === trustItems.length - 1
                  ? "lg:pl-6"
                  : "lg:px-6"
              }`}
            >
              <span
                className={`material-symbols-outlined ${item.iconColor} text-[20px]`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h2 className="font-label text-[15px] font-semibold text-[#17243B] mt-1">
                {item.title}
              </h2>
              <p className="font-body text-[13px] leading-[20px] text-[#525F78]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
