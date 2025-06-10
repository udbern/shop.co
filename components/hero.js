"use client";

import Image from "next/image";
import HeroImg from "../assets/images/mhero.jpg";
import bgHero from "../assets/images/hero.jpg";

export default function Hero() {
  return (
    <div className="bg-[#F2F0F1] py-14 bg-none md:bg-cover md:bg-center  -mb-25 md:-mb-0 Md:bg-no-repeat min-h-screen"
    style={{
      backgroundImage: `url(${bgHero.src})`,
      backgroundSize: "cover",
    }}>
      <div className="min-h-screen max-w-7xl md:pt-10  mx-auto">
        <div className="grid  lg:grid-cols-2 gap-16 md:gap-10 ">
          <div className="px-6 ">
            <div className="max-w-screen-sm ">
              <h2 className="text-[#000000]  xl:text-6xl md:text-5xl text-4xl font-integral font-bold !leading-tight">
                FIND CLOTHES THAT MATCHES YOUR STYLE
              </h2>
            </div>
            <p className="text-slate-600 text-base mt-5 leading-relaxed">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>
            <div className="mt-5 flex gap-6  items-center flex-wrap">
              <button
                type="button"
                className="bg-[#000000]  w-full md:w-fit  capitalize transition-all text-[#FFFFFF]  font-satoshi font-[500] text-[16px] rounded-full px-10 py-3 cursor-pointer"
              >
                shop now
              </button>
            </div>
            <div className=" mt-5 grid font-satoshi grid-cols-2 items-center justify-items-center  md:grid-cols-3 gap-4">
              <div className="">
                <h3 className="text-[24px] md:text-[40px] font-bold text-[#000000] ">
                  200+
                </h3>
                <p className="text-[#000000]/60 font-normal text-[12px] md:text-[16px]">
                  International Brands
                </p>
              </div>
              <div className="">
                <h3 className="text-[24px] md:text-[40px] font-bold text-[#000000] ">
                  2,000+
                </h3>
                <p className="text-[#000000]/60 font-normal text-[12px] md:text-[16px]">
                  High-Quality Products
                </p>
              </div>
              <div className="col-span-2 md:col-span-1 text-center">
                <h3 className="text-[24px] md:text-[40px] font-bold text-[#000000] ">
                  30,000+
                </h3>
                <p className="text-[#000000]/60 font-normal text-[12px] md:text-[16px]">
                  Happy Customers
                </p>
              </div>
            </div>
          </div>
          <div className="relative  md:hidden  col-span-1 -mt-10  md:-mt-15   h-full">
            <Image
              src={HeroImg}
              alt="Hero Image"
              width={1000}
              height={1000}
              priority
              className=" object-cover object-center w-full h-full "
            />
          </div>
        </div>
      </div>
    </div>
  );
}
