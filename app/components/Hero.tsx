export default function Hero() {
  return (
    <section className="padding-b">
      <section
        id="home"
        className="bg-hero w-full min-h-screen h-auto flex flex-col md:flex-row max-w-[1440px] mx-auto padding-x relative padding-y overflow-hidden"
      >
        <div className="absolute"></div>
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center md:flex-row justify-center">
            <div className="w-full md:w-1/2 mt-20 max-md:text-center max-md:mt-44">
              <h1 className="text-2xl md:text-3xl text-slate-600 font-[Montserrat] font-bold max-md:text-xl">
                Philip K. Wafula CPA(K) MBA
              </h1>
              <p className="text-2xl text-slate-600 font-[Montserrat] md:text-3xl font-semibold mb-6 max-sm:text-xl">
                Accounting Consultant
              </p>
              <p className="text-lg md:text-xl text-slate-gray font-[Montserrat] leading-relaxed font-medium max-sm:text-base">
                Outsource your accounting and finance matters to an expert and
                concentrate on your core business.
              </p>
              <div className="flex justify-center md:justify-start">
                <a
                  href="#contact"
                  className="flex cursor-pointer justify-center mt-10 items-center gap-2 px-7 py-4 border-2 font-[Montserrat] text-lg leading-none bg-slate-600 text-white border-slate-600 rounded-full md:mt-28 max-md:mb-6 hover:bg-slate-900 no-underline max-sm:text-base max-sm:px-5 max-sm:py-3"
                >
                  Book a Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
