import Image from "next/image";
import { IconBrandLinkedin } from "@tabler/icons-react";

export default function About() {
  return (
    <section className="padding">
      <section
        id="about"
        className="flex justify-between items-center max-lg:flex-col gap-10 w-full max-container"
      >
        <div className="flex flex-1 flex-col">
          <h2 className="font-[Palanquin] text-4xl max-sm:text-3xl font-bold lg:max-w-lg text-blue-500">
            About
          </h2>
          <p className="font-[Montserrat] text-slate-gray font-medium info-text lg:max-w-lg mt-6">
            Philip Wafula has 25+ years of professional experience and has
            worked for diverse industries including audit, manufacturing,
            telecommunications, renewable energy, consulting and technology
            startups. His experience ranges from setting up and growing
            Accounting and finance functions from scratch and leading accounting
            teams in their daily accounting operations across various countries
            in Africa. He currently runs his own consulting company that offers
            accounting, payroll, tax compliance, remote contoller and management
            consulting services to SME&apos;s. He is a Certified Public
            Accountant - Kenya(CPA-K) and holds an MBA-Executive from Moi
            University - Kenya.
          </p>
          <a
            href="https://www.linkedin.com/in/philip-wafula-61470b35/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-4xl font-[Montserrat] font-bold mt-4"
          >
            <IconBrandLinkedin
              size={24}
              className="w-10 h-10 hover:w-12 hover:h-12 text-slate-gray"
            />
          </a>
        </div>
        <div className="flex-1 flex justify-center items-center w-full">
          <Image
            src="/Phil.jpg"
            alt="philip"
            width={370}
            height={522}
            className="object-contain max-w-full h-auto max-sm:max-w-[280px]"
          />
        </div>
      </section>
    </section>
  );
}
