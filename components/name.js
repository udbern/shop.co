import Image from "next/image";
import Zara from "@/assets/images/zara.png";
import Calvin from "@/assets/images/calvin.png";
import Prada from "@/assets/images/prada.png";
import Gucci from "@/assets/images/gucci.png";
import Versace from "@/assets/images/versace.png";

const brands = [
  { src: Versace, alt: "Versace", className: "h-[23.25px] md:h-[38px]" },
  { src: Zara, alt: "Zara", className: "h-[26.65px] md:h-[38px]" },
  { src: Gucci, alt: "Gucci", className: "h-[26.64px] md:h-[38px]" },
  { src: Prada, alt: "Prada", className: "h-[26.64px] md:h-[38px]" },
  { src: Calvin, alt: "Calvin Klein", className: "h-[26.64px] md:h-[38px]" },
];

export default function BrandLogos() {
  return (
    <section className="bg-black w-full p-2 md:p-6">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-center items-center gap-10 py-4 md:p-4">
        {brands.map((brand, index) => (
          <div key={index} className={brand.className}>
            <Image
              src={brand.src}
              alt={brand.alt}
              width={100}
              height={100}
              className="object-contain h-full w-full"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
