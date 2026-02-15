import Image from "next/image";

const partners = [
  { src: "/Andela-UcBjtuvp.png", alt: "andela logo", width: 195, height: 54 },
  { src: "/GoBEBA-BcHm-s-0.png", alt: "gobeba logo", width: 150, height: 54 },
  { src: "/IBN.webp", alt: "Ibn logo", width: 200, height: 28 },
  {
    src: "/travel-DLVKRCPv.png",
    alt: "travelstart logo",
    width: 144,
    height: 74,
  },
  {
    src: "/blackwealth-DKGYs5O2.png",
    alt: "blackwealth logo",
    width: 115,
    height: 74,
  },
  { src: "/balozi.png", alt: "balozi logo", width: 147, height: 74 },
  {
    src: "/intouch-relocations-logo-CcqjfnDo.svg",
    alt: "intouch logo",
    width: 150,
    height: 118,
  },
  { src: "/kicha.png", alt: "kicha logo", width: 141, height: 118 },
  { src: "/kuzana.png", alt: "kuzana logo", width: 150, height: 80 },
  {
    src: "/GlobalSouth.jpg",
    alt: "global south logo",
    width: 150,
    height: 80,
  },
  { src: "/SupaChaja.jpg", alt: "supachaja logo", width: 150, height: 80 },
];

export default function Partners() {
  return (
    <section className="padding-x">
      <section className="mt-20 bg-contact">
        <div className="flex flex-col flex-1">
          <h1 className="font-[Palanquin] text-4xl max-sm:text-3xl font-bold lg:max-w-lg text-blue-500 max-sm:text-center">
            Our Partners
          </h1>
          <p className="mt-6 font-[Montserrat] text-xl max-sm:text-lg text-slate-gray font-medium max-sm:text-center">
            Patners we have been privileged to serve
          </p>
          <div className="mt-10 flex flex-wrap gap-x-16 gap-y-10 md:gap-x-32 md:gap-y-14 justify-center items-center">
            {partners.map((partner) => (
              <Image
                key={partner.alt}
                src={partner.src}
                alt={partner.alt}
                width={partner.width}
                height={partner.height}
                className="object-contain max-w-[120px] sm:max-w-[150px] md:max-w-none h-auto"
              />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
