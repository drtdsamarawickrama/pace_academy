"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Phone, Mail, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const pathname = usePathname();

  // Scroll threshold එක track කරනවා
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home Page", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Master Classes", href: "/courses" },
    // { name: "Resources", href: "/resources" },
    // { name: "Admission", href: "/admission" },
    { name: "Contact Us", href: "/contact" },
  ];


  return (
    <>
      {/* 1. TOP UTILITY BAR (Social icons & Contact details) */}
      <div className="bg-brand-primary text-gray-200 text-xs border-b border-white/10 w-full">
        <div className="mx-auto max-w-7xl px-6 py-2 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Quick contact info */}
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-brand-accent" />
              +94 (0) 77 123 4567
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-brand-accent" />
              info@paceacademy.lk
            </span>
          </div>

          {/* Social media icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors" title="Facebook">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" title="LinkedIn">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" title="YouTube">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                <polygon points="10 15 15 12 10 9" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN LOGO ROW */}
      <div className="border-b border-gray-100 bg-white w-full">
        <div className="mx-auto max-w-7xl px-6 py-4 sm:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.jpg"
              alt="PACE Academy Logo"
              width={180}
              height={55}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Quick Info (Only visible on Desktop) */}
          <div className="hidden lg:flex items-center gap-3 bg-brand-light/40 border border-brand-light/80 rounded-xl px-4 py-2.5">
            <Award className="h-5 w-5 text-brand-secondary shrink-0" />
            <div className="text-left">
              <p className="text-xs font-bold text-brand-primary">Qualified University Faculty</p>
              <p className="text-[10px] text-slate-500 font-medium">Bilingual & Industry Focused Training</p>
            </div>
          </div>

          {/* Right Action button (Only visible on Desktop) */}
          <div className="hidden md:block">
            {/* LMS Login button linking to Moodle portal */}
            <a
              href="https://moodle.paceacademy.lk/login/index.php"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-secondary px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-primary"
            >
              LMS Login
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile hamburger menu trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 md:hidden"
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* 3. ORIGINAL NAVIGATION BAR LINK ROW (Static - scrolls away normally) */}
      <nav className="w-full border-b border-gray-100 bg-slate-50/80 backdrop-blur-md hidden md:block py-3.5">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 flex justify-center">
          <div className="flex items-center gap-6 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide uppercase transition-colors hover:text-brand-secondary border-b-2 pb-1 ${isActive
                    ? "text-brand-primary border-brand-primary"
                    : "text-slate-600 border-transparent hover:border-gray-300"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 4. PREMIUM STICKY NAV SLIDE-IN (Framer Motion - Desktop & Mobile responsive) */}
      <AnimatePresence>
        {isSticky && (
          <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 w-full border-b border-brand-primary/10 bg-white/95 backdrop-blur-md shadow-lg shadow-slate-200/40 py-3"
          >
            <div className="mx-auto max-w-7xl px-6 sm:px-8 flex justify-between items-center">
              {/* Logo in Sticky view */}
              <Link href="/" className="flex items-center">
                <Image
                  src="/logo.jpg"
                  alt="PACE Academy Logo"
                  width={130}
                  height={40}
                  priority
                  className="h-8 md:h-8.5 w-auto object-contain"
                />
              </Link>

              {/* Navigation Links in Sticky view (Desktop Only) */}
              <div className="hidden md:flex items-center gap-9">
                {navLinks.map((link) => {
                  const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-xs sm:text-sm font-bold tracking-wide uppercase transition-colors hover:text-brand-secondary border-b-2 pb-0.5 ${isActive
                        ? "text-brand-primary border-brand-primary"
                        : "text-slate-600 border-transparent hover:border-gray-300"
                        }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              {/* Action Button (Desktop) / Menu Trigger (Mobile) */}
              <div className="flex items-center">
                {/* Desktop CTA */}
                <div className="hidden md:block">
                  {/* LMS Login button in sticky menu */}
                  <a
                    href="https://moodle.paceacademy.lk/login/index.php"
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-brand-secondary px-4 py-1.5 text-xs font-bold text-white transition-all hover:bg-brand-primary"
                  >
                    LMS Login
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Mobile Menu trigger inside Sticky Nav */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  type="button"
                  className="inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 md:hidden"
                >
                  <span className="sr-only">Open main menu</span>
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* 5. Mobile Nav links wrapper (with Framer Motion & auto-sticky placement) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={`md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-3 shadow-md w-full overflow-hidden ${isSticky ? "fixed top-[56px] left-0 right-0 z-40 border-b" : "relative"
              }`}
          >
            {navLinks.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-base font-semibold transition-colors hover:bg-gray-50 ${isActive ? "text-brand-primary bg-brand-light" : "text-gray-700"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-gray-100">
              {/* Mobile menu LMS Login button */}
              <a
                href="https://moodle.paceacademy.lk/login/index.php"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-secondary px-4 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-primary"
              >
                LMS Login
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
