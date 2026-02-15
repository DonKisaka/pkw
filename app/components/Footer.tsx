import {
  IconPhone,
  IconMail,
  IconLocation,
  IconBrandLinkedin,
} from "@tabler/icons-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-gray padding-x padding-y mt-20">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-4">
        {/* Contact Us */}
        <div className="flex max-sm:items-center flex-col gap-5">
          <h1 className="font-[Montserrat] text-white text-lg font-semibold underline">
            Contact us
          </h1>
          <a
            href="/"
            className="no-underline text-white text-sm font-[Montserrat] transition-all duration-200 mb-2 hover:underline flex items-center gap-1"
          >
            <IconPhone size={24} className="shrink-0" /> +254 722 612 657
          </a>
          <a
            href="mailto:pwafula@pkw.finance"
            className="no-underline text-white font-[Montserrat] text-sm transition-all duration-200 mb-2 hover:underline flex items-center gap-1"
          >
            <IconMail size={24} className="shrink-0" /> pwafula@pkw.finance
          </a>
          <a
            href="/"
            className="no-underline text-white text-sm font-[Montserrat] transition-all duration-200 mb-2 hover:underline flex items-center gap-1"
          >
            <IconLocation size={24} className="shrink-0" /> Nairobi, Kenya
          </a>
        </div>

        {/* Company */}
        <div className="flex max-sm:items-center flex-col gap-3">
          <h1 className="font-[Montserrat] text-white font-semibold text-lg underline">
            Company
          </h1>
          <a
            href="#home"
            className="text-white text-lg font-[Montserrat] mb-2 hover:underline"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-white text-lg font-[Montserrat] mb-2 hover:underline"
          >
            About Us
          </a>
          <a
            href="#services"
            className="text-white text-lg font-[Montserrat] mb-2 hover:underline"
          >
            Services
          </a>
        </div>

        {/* Socials */}
        <div className="flex max-sm:items-center flex-col text-lg gap-3">
          <h1 className="font-[Montserrat] text-white font-semibold underline">
            Socials
          </h1>
          <a
            href="https://www.linkedin.com/in/philip-wafula-61470b35/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-lg font-[Montserrat] hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <hr className="border-t border-white/40 my-8" />

      <div className="flex justify-between items-center gap-6 flex-wrap max-sm:flex-col max-sm:items-center max-sm:text-center">
        <h3 className="text-white font-[Montserrat] font-bold text-sm">
          Copyright &copy; 2024.PKW Corporate Solutions.All rights are reserved
        </h3>
        <div>
          <a
            href="https://www.linkedin.com/in/philip-wafula-61470b35/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-4xl font-[Montserrat] font-bold"
          >
            <IconBrandLinkedin className="w-10 h-10 hover:w-12 hover:h-12 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </footer>
  );
}
