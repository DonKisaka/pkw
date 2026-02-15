import Image from "next/image";

const services = [
  {
    title: "Accounting & Bookkeeping",
    description:
      "Our accounting services are designed to help you keep your records accurate and up-to-date.",
    image: "/service-accounting.webp",
  },
  {
    title: "Internal Controls Health Checks",
    description:
      "Maintaining robust internal controls is essential for protecting your organization\u2019s assets and ensuring the integrity of your financial reporting.",
    image: "/service-internal-controls.webp",
  },
  {
    title: "Payroll Adminstration",
    description:
      "Our payroll administration services are here to simplify the process.",
    image: "/service-payroll.webp",
  },
  {
    title: "Tax Compliance",
    description:
      "Navigating the complexities of tax laws and regulations can be challenging, but our tax compliance services is designed to keep you compliant and minimize your tax liabilities. We offer comprehensive tax planning and preparation services for individuals and businesses.",
    image: "/service-tax.webp",
  },
  {
    title: "Remote controller services",
    description:
      "Our remote controller services provide you with expert oversight and management of your financial processes, no matter where your business is located.",
    image: "/service-remote.webp",
  },
  {
    title: "Management Consulting",
    description:
      "Our management consulting services are designed to help your business navigate complex challenges and seize growth opportunities.",
    image: "/service-consulting.webp",
  },
];

export default function Services() {
  return (
    <section className="padding-x mt-4">
      <section id="services">
        <div className="container mx-auto">
          <div className="flex flex-1 flex-col">
            <h2 className="text-3xl max-sm:text-2xl font-[Montserrat] font-bold text-blue-500 text-center">
              Services Offered
            </h2>
            <p className="text-center my-6 font-[Montserrat] text-lg max-sm:text-base text-slate-gray leading-normal">
              Experience a refreshing approach to accounting, where innovation
              meets expertise. We prioritize client satisfaction and deliver
              personalized solutions. Discover financial peace with our services
            </p>
            <div className="max-container flex justify-center flex-wrap gap-9 mt-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="w-full sm:w-[350px] sm:min-w-[350px] sm:flex-1 rounded-[20px] shadow-3xl px-6 sm:px-10 py-10 sm:py-16"
                >
                  <Image
                    src={service.image}
                    alt="img"
                    width={616}
                    height={411}
                    className="w-full h-auto rounded-lg"
                  />
                  <h3 className="mt-5 font-[Palanquin] text-2xl sm:text-3xl leading-normal font-bold">
                    {service.title}
                  </h3>
                  <p className="mt-3 break-words font-[Montserrat] text-base sm:text-lg leading-normal text-slate-gray">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
