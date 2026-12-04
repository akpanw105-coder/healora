import { HealoraLogo } from "./HealoraLogo";
import { Reveal } from "./Reveal";

export function ContactFooterSection() {
  return (
    <>
      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-[#F7FAFC] py-20 lg:py-24 border-t border-[#E8EDF3]"
      >
        <div className="max-w-[1200px] mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#8739D4]">
              CONTACT US
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] tracking-[-0.5px] font-semibold text-[#17243B] mt-2 text-balance">
              Visit Healora.
            </h2>

            <div className="mt-6 flex flex-col gap-4 border-t border-[#E8EDF3] pt-6">
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[#006878] text-[20px] mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <span className="block font-label text-[13px] font-semibold text-[#17243B]">
                    Clinic Address
                  </span>
                  <span className="font-body text-[15px] text-[#525F78]">
                    420 Mercer Street, Suite 300, Seattle, WA
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[#006878] text-[20px] mt-0.5"
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <span className="block font-label text-[13px] font-semibold text-[#17243B]">
                    Phone
                  </span>
                  <a
                    href="tel:2065550148"
                    className="font-body text-[15px] text-[#525F78] hover:text-[#17243B]"
                  >
                    (206) 555-0148
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[#006878] text-[20px] mt-0.5"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div>
                  <span className="block font-label text-[13px] font-semibold text-[#17243B]">
                    Email
                  </span>
                  <a
                    href="mailto:care@healora.health"
                    className="font-body text-[15px] text-[#525F78] hover:text-[#17243B]"
                  >
                    care@healora.health
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[#006878] text-[20px] mt-0.5"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div>
                  <span className="block font-label text-[13px] font-semibold text-[#17243B]">
                    Opening Hours
                  </span>
                  <span className="font-body text-[15px] text-[#525F78]">
                    Mon–Fri: 8:00 AM – 6:00 PM; Sat: 9:00 AM – 1:00 PM
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#E8EDF3] rounded-lg p-6 sm:p-8 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF9FC] text-[#17243B] font-label text-[12px] font-semibold">
                  <span className="material-symbols-outlined text-[16px] text-[#006878]" aria-hidden="true">
                    local_hospital
                  </span>
                  Healora Clinic · Uptown Seattle
                </div>
                <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-[#17243B] mt-4">
                  420 Mercer Street, Suite 300
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-[#525F78] mt-2">
                  420 Mercer Street, Suite 300 — Ground-floor accessible entrance with patient parking.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8EDF3] flex flex-wrap items-center justify-between gap-4">
                <span className="font-body text-[13px] text-[#525F78]">
                  Need assistance finding us? Call reception at (206) 555-0148.
                </span>
                <a
                  href="#appointments"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12BBD6] text-[#17243B] font-label text-[14px] font-semibold hover:bg-[#0FA9C2] active:scale-[0.98] transition-all duration-200"
                >
                  Book an Appointment
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#17243B] text-[#FFFFFF] py-14 border-t border-[#17243B]">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FFFFFF]/15">
            <div className="md:col-span-5 flex flex-col gap-3">
              <HealoraLogo variant="dark" />
              <p className="font-title text-[16px] font-semibold text-[#FFFFFF] mt-1">
                Healora Healthcare, made simpler.
              </p>
              <p className="font-body text-[14px] leading-[22px] text-[#CBD5E1] max-w-sm">
                Thoughtful, patient-centred clinical care and accessible appointment support.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#12BBD6] mb-3">
                Quick Links
              </h4>
              <ul className="flex flex-col gap-2 font-body text-[14px] text-[#CBD5E1]">
                <li><a href="#home" className="hover:text-[#FFFFFF]">Home</a></li>
                <li><a href="#about" className="hover:text-[#FFFFFF]">About Us</a></li>
                <li><a href="#doctors" className="hover:text-[#FFFFFF]">Our Doctors</a></li>
                <li><a href="#appointments" className="hover:text-[#FFFFFF]">Appointments</a></li>
                <li><a href="#contact" className="hover:text-[#FFFFFF]">Contact</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#12BBD6] mb-3">
                Services
              </h4>
              <ul className="flex flex-col gap-2 font-body text-[14px] text-[#CBD5E1]">
                <li><a href="#services" className="hover:text-[#FFFFFF]">General Consultation</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF]">Family Medicine</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF]">Paediatric Care</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF]">Dental Care</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF]">Women&apos;s Health</a></li>
                <li><a href="#services" className="hover:text-[#FFFFFF]">Laboratory Services</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-[#12BBD6] mb-3">
                Clinic Contact
              </h4>
              <ul className="flex flex-col gap-2 font-body text-[14px] text-[#CBD5E1]">
                <li>420 Mercer Street, Suite 300, Seattle, WA</li>
                <li>(206) 555-0148</li>
                <li>care@healora.health</li>
                <li>Mon–Fri: 8:00 AM – 6:00 PM</li>
                <li>Sat: 9:00 AM – 1:00 PM</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-[13px] text-[#94A3B8]">
            <span>Copyright © 2026 Healora. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <a href="#home" className="hover:text-[#FFFFFF]">Privacy Policy</a>
              <a href="#home" className="hover:text-[#FFFFFF]">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
