"use client";

import { useEffect, useState } from "react";
import { HealoraLogo } from "./HealoraLogo";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#doctors", label: "Our Doctors" },
    { href: "#appointments", label: "Appointments" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b border-[#E8EDF3] animate-header-entrance transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-[#FFFFFF]/98 shadow-[0_6px_24px_-8px_rgba(23,36,59,0.08)]"
          : "bg-[#FFFFFF]/95 shadow-none"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
        {/* Healora Logo */}
        <a
          href="#home"
          className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12BBD6] rounded"
        >
          <HealoraLogo variant="light" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline font-label text-[15px] font-semibold text-[#525F78] hover:text-[#17243B] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#appointments"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#12BBD6] text-[#17243B] font-label text-[14px] font-semibold hover:bg-[#0FA9C2] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8739D4] focus-visible:ring-offset-2 transition-all duration-200"
          >
            Book an Appointment
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-[#E8EDF3] text-[#17243B] hover:bg-[#F7FAFC] active:scale-95 transition-all duration-150"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#E8EDF3] px-5 py-4">
          <nav aria-label="Mobile Primary" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-[15px] font-semibold text-[#525F78] hover:text-[#17243B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#appointments"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#12BBD6] text-[#17243B] font-label text-[15px] font-semibold"
            >
              Book an Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
