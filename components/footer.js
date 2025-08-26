"use client";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/ui/logo";
import { 
  IconBrandFacebookFilled,
  IconBrandInstagramFilled,
  IconBrandGithubFilled,
  IconBrandTwitterFilled 
} from "@tabler/icons-react";
import VisaBadge from "@/assets/images/badges/Visa.png";
import MasterBadge from "@/assets/images/badges/master.png";
import PayPalBadge from "@/assets/images/badges/paypal.png";
import ApplePayBadge from "@/assets/images/badges/Applepay.png";
import GpayBadge from "@/assets/images/badges/Gpay.png";

export default function Footer() {
  
  const paymentBadges = [
    { name: "Visa", image: VisaBadge },
    { name: "Mastercard", image: MasterBadge },
    { name: "PayPal", image: PayPalBadge },
    { name: "Apple Pay", image: ApplePayBadge },
    { name: "Google Pay", image: GpayBadge },
  ];

  
  const socialIcons = [
    { name: "twitter", icon: IconBrandTwitterFilled, color: "text-black" },
    { name: "linkedin", icon: IconBrandFacebookFilled, color: "text-black" },
    { name: "instagram", icon: IconBrandInstagramFilled, color: "text-black" },
    { name: "codepen", icon:  IconBrandGithubFilled, color: "text-black" },
  ];

  return (
    <footer className="tracking-wide bg-[#F0F0F0] md:px-10 pt-25 pb-6">
      <div className="flex flex-col md:flex-row flex-wrap md:max-w-6xl px-5 md:px-6 md:mx-auto justify-between gap-8 md:gap-10">
        {/* Logo & Description */}
        <div className="max-w-[18rem] mb-8 md:mb-0">
          <Logo />
          <div className="mt-5">
            <p className="text-[#00000099] font-satoshi font-normal leading-5 text-sm">
              We have clothes that suits your style and which you're proud to
              wear. From women to men.
            </p>
          </div>

          {/* Social Icons */}
          <ul className="mt-5 flex space-x-5">
            {socialIcons.map((social, i) => {
              const IconComponent = social.icon;
              return (
                <li key={i}>
                  <Link href="#" className="hover:opacity-80 transition-opacity">
                    <IconComponent 
                      size={32} 
                      className={`${social.color} hover:scale-110 border rounded-full h-10 w-10 bg-white hover:bg-black hover:text-white  p-2 transition-transform`}
                    />
                  </Link>
                </li>
              ); 
            })}
          </ul>
        </div>

        {/* Links Sections */}
        <div className="flex flex-wrap gap-8 md:gap-10 w-full md:w-auto justify-between">
          {[
            {
              title: "Company",
              links: ["About", "features", "works", "careers"],
            },
            {
              title: "help",
              links: [
                "customer support",
                "delivery details",
                "terms & conditions",
                "privacy policy",
              ],
            },
            {
              title: "faq",
              links: ["account", "manage deliveries", "orders", "Payment"],
            },
            {
              title: "resources",
              links: [
                "free e-books",
                "development tutorials",
                "how to -blog",
                "youtube playlist",
              ],
            },
          ].map((section, idx) => (
            <div key={idx} className="min-w-[140px] font-satoshi md:mt-10">
              <h4 className="text-[#000000] font-medium text-sm md:text-lg uppercase relative max-sm:cursor-pointer">
                {section.title}
              </h4>
              <ul className="mt-6 space-y-4">
                {section.links.map((text, i) => (
                  <li key={i}>
                    <Link
                      href="#"
                      className="hover:text-slate-900 text-[#00000099] capitalize text-sm md:text-lg font-normal"
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <hr className="mt-10 mb-6 border-gray-300" />

      {/* Bottom row */}
      <div className="flex flex-col md:flex-row max-w-6xl mx-auto flex-wrap gap-4 items-center justify-between px-5 md:px-6 md:mx-auto text-center md:text-left">
        <p className="text-slate-600 text-sm">
          Shop.co. © {new Date().getFullYear()} All rights reserved.
        </p>
        {/* Payment Badges */}
        <div className="flex items-center justify-center flex-wrap space-x-3">
          {paymentBadges.map((badge, index) => (
            <Image
              key={index}
              src={badge.image}
              alt={`${badge.name} payment method`}
              width={46}
              height={30}
              priority
              className="h-8 w-10 md:w-[46px] md:h-[30.03px] border object-center object-contain"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
