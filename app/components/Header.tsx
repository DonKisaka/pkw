"use client";

import { useState } from "react";
import Image from "next/image";
import { IconMenu2, IconX } from "@tabler/icons-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="padding-x py-2 z-10 w-full bg-slate-50 fixed">
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <Image
            src="/logo.png"
            alt="logo"
            width={190}
            height={29}
            priority
          />
        </a>
        <ul className="nav-desktop flex-1 flex justify-center items-center gap-16">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-[Montserrat] font-bold text-black no-underline cursor-pointer transition-all duration-300 hover:text-blue-500"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-mobile-toggle hidden">
          {!mobileMenuOpen && (
            <IconMenu2
              size={30}
              className="cursor-pointer hover:text-blue-500"
              onClick={() => setMobileMenuOpen(true)}
            />
          )}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 w-full h-full bg-white z-40 flex">
          <IconX
            size={30}
            className="fixed right-8 top-6 cursor-pointer z-50 transition-all duration-300 hover:text-blue-500"
            onClick={() => setMobileMenuOpen(false)}
          />
          <ul className="flex flex-col items-center justify-center absolute gap-8 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => (
              <li key={link.label} className="w-full text-center py-6">
                <a
                  href={link.href}
                  className="block w-full font-[Montserrat] font-bold text-lg text-black no-underline cursor-pointer transition-all duration-300 hover:text-blue-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
