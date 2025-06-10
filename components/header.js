"use client";

import Link from "next/link";
import Logo from "@/components/ui/logo";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  IconMenu2,
  IconSearch,
  IconShoppingCart,
  IconUserCircle,
  IconX,
} from "@tabler/icons-react";

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? "hidden" : "auto";
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <div className=" top-0 w-full bg-white sticky z-50">
      <header className="flex max-w-7xl mx-auto items-center   py-3 sm:px-6 px-4 min-h-[75px] tracking-wide">
        <div className="flex items-center max-w-screen-xl mx-auto w-full">
          <div className="flex  w-full ">
            <div className="flex  space-x-2">
              <button onClick={toggleMenu} className="lg:hidden  w-full pt-1 cursor-pointer">
                {isMenuOpen ? <IconX className="w-6 h-6 text-gray-800 " /> : <IconMenu2 className="w-6 h-6 text-gray-800  " />}
              </button>
              <Logo />
            </div>

            <div className={`lg:ml-6 lg:!block ${isMenuOpen ? "block" : "hidden"} lg:relative fixed inset-0 z-50`}>
              <div
                className={`lg:hidden fixed inset-0 bg-black bg-opacity-50 ${isMenuOpen ? "block" : "hidden"}`}
                onClick={toggleMenu}
              ></div>
              <ul className="lg:flex lg:items-center lg:static lg:p-0 lg:w-auto lg:shadow-none lg:bg-transparent fixed bg-white w-[300px] top-0 left-0 p-6 h-full shadow-md overflow-auto z-50 space-y-3 lg:space-y-0">
                <li className="lg:hidden flex justify-end mb-4">
                  <button onClick={toggleMenu}>
                    <IconX className="text-gray-800 w-8 h-8" />
                  </button>
                </li>
                {[
                  { label: "Shop", href: "/shop" },
                  { label: "Onsale", href: "/onsale" },
                  { label: "New arrivals", href: "/new-arrivals" },
                  { label: "Brands", href: "/brands" },
                ].map(({ label, href }) => (
                  <li key={label} className="px-2">
                    <Link
                      href={href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`font-satoshi font-normal text-base ${
                        pathname === href
                          ? " font-medium"
                          : "text-[#000000] hover:text-[#494848]"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center ml-auto space-x-6">

              <div className="hidden xl:flex items-center md:min-w-[577px] bg-[#F0F0F0] border border-gray-300 focus-within:bg-transparent focus-within:border-gray-500 rounded-full px-4 py-2.5 overflow-hidden">
                <input
                  type="text"
                  placeholder="Search something..."
                  className="w-full text-sm bg-transparent outline-0 pr-2"
                />
                <IconSearch className=" text-gray-500" />
              </div>

              <div className="flex items-center sm:space-x-6 space-x-4">
                {isSearchOpen && (
                  <div className="xl:hidden fixed inset-0 bg-white z-50 p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex-1 flex items-center bg-[#F0F0F0] border border-gray-300 focus-within:bg-transparent focus-within:border-gray-500 rounded-full px-4 py-2.5 overflow-hidden">
                        <input
                          type="text"
                          placeholder="Search something..."
                          className="w-full text-sm bg-transparent outline-0 pr-2"
                          autoFocus
                        />
                        <IconSearch className="cursor-pointer w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] md:w-[26px] md:h-[26px] text-gray-500" />
                      </div>
                      <button onClick={toggleSearch} className="ml-4">
                        <IconX />
                      </button>
                    </div>
                  </div>
                )}
                <button onClick={toggleSearch} className="xl:hidden flex items-center justify-center">
                  <IconSearch className="cursor-pointer w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] md:w-[26px] md:h-[26px] text-gray-800" />
                </button>
                <Link href="/wishlist" className="flex items-center justify-center">
                  <div className="relative">
                    <IconShoppingCart className="cursor-pointer text-gray-800 w-[24px] h-[24px] sm:w-[24px] sm:h-[24px] md:w-[26px] md:h-[26px]" />
                    <span className="absolute left-auto -ml-1 top-0 rounded-full bg-red-500 px-1 py-0 text-xs text-white">
                      0
                    </span>
                  </div>
                </Link>

                <Link href="/cart" className="flex items-center justify-center">
                  <div className="relative">
                    <IconUserCircle className="cursor-pointer text-gray-800 w-[24px] h-[24px] sm:w-[24px] sm:h-[24px] md:w-[26px] md:h-[26px]" />
                    <span className="absolute left-auto -ml-1 top-0 rounded-full bg-red-500 px-1 py-0 text-xs text-white">
                      0
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
