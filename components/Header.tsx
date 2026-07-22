"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Master Classes", href: "/courses" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.jpg"
            alt="PACE Academy Logo"
            width={160}
            height={50}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-secondary ${
                  isActive ? "text-brand-primary font-semibold border-b-2 border-brand-primary pb-1" : "text-gray-600 hover:border-b-2 hover:border-gray-300 hover:pb-1"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          {/* LMS Login button linking to Moodle portal */}
          <a
            href="https://moodle.paceacademy.lk/login/index.php"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-primary hover:shadow"
          >
            LMS Login
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 md:hidden"
        >
          <span className="sr-only">Open main menu</span>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-3">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-lg px-3 py-2 text-base font-semibold transition-colors hover:bg-gray-50 ${
                  isActive ? "text-brand-primary bg-brand-light" : "text-gray-700"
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
        </div>
      )}
    </header>
  );
}
