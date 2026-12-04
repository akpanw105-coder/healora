import { Reveal } from "./Reveal";

export function AboutSection() {
  const highlights = [
    { text: "Personalised attention.", color: "text-[#006878]" },
    { text: "A welcoming environment.", color: "text-[#8739D4]" },
    { text: "Care built around your needs.", color: "text-[#006878]" },
  ];

  return (
    <section id="about" className="bg-[#FFFFFF] py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        <Reveal direction="left" className="lg:col-span-6">
          <div className="rounded-md overflow-hidden border border-[#E8EDF3]">
            <img
              src="/images/about-consultation.jpg"
              alt="Doctor and patient having an attentive consultation at Healora"
              className="w-full aspect-[4/3] object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
          </div>
        </Reveal>

        <Reveal direction="right" delay={100} className="lg:col-span-6 flex flex-col items-start gap-4">
          <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#006878]">
            ABOUT HEALORA
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] tracking-[-0.5px] font-semibold text-[#17243B] text-balance">
            Healthcare That Puts You First.
          </h2>
          <p className="font-body text-[17px] leading-[28px] text-[#525F78] text-pretty">
            At Healora, we believe clinical care should feel calm, clear, and deeply human. Our clinic brings together attentive medical professionals and straightforward digital scheduling so you spend less time navigating logistics and more time feeling heard.
          </p>

          <ul className="divide-y divide-[#E8EDF3] border-y border-[#E8EDF3] w-full my-2">
            {highlights.map((item) => (
              <li
                key={item.text}
                className="py-3 flex items-center justify-between font-body text-[15px] leading-[24px] text-[#17243B]"
              >
                <span>{item.text}</span>
                <span
                  className={`material-symbols-outlined ${item.color} text-[18px]`}
                  aria-hidden="true"
                >
                  check
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#services"
            className="group mt-2 inline-flex items-center gap-2 font-label text-[15px] font-semibold text-[#17243B] hover:text-[#006878] transition-colors duration-200"
          >
            <span>Learn More</span>
            <span
              className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
