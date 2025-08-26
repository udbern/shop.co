"use client";

import Link from "next/link";
import Logo from "@/components/ui/logo";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  IconMenu2,
  IconMinus,
  IconPlus,
  IconSearch,
  IconShoppingCart,
  IconUserCircle,
  IconX,
} from "@tabler/icons-react";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { allProducts } from "@/lib/productData";
import { decrementItem, incrementItem } from "@/stores/cart";

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartRef = useRef(null);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const cartLines = useMemo(() => {
    return cartItems.map((item) => {
      const product = allProducts.find((p) => p.id === item.productId);
      const unit = product?.price ? Number(product.price.replace(/[^\d.]/g, "")) : 0;
      return { ...item, product, unit };
    });
  }, [cartItems]);

  const subtotal = useMemo(() => cartLines.reduce((s, l) => s + l.unit * l.quantity, 0), [cartLines]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? "hidden" : "auto";
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const toggleCart = () => setIsCartOpen((v) => !v);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (cartRef.current && !cartRef.current.contains(e.target)) setIsCartOpen(false);
    };
    if (isCartOpen) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [isCartOpen]);

  const links = [
    { label: "Shop", href: "/products" },
    { label: "Onsale", href: "/products?onsale=1" },
    { label: "New arrivals", href: "/products?newArrival=1" },
    { label: "Brands", href: "/brands" },
  ];

  return (
    <div className=" top-0 w-full bg-white sticky z-50">
      <header className="flex max-w-7xl  mx-auto items-center   py-3 sm:px-6 px-4 min-h-[75px] tracking-wide">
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
                {links.map(({ label, href }) => (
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
                <div ref={cartRef} className="relative">
                  <button onClick={toggleCart} className="flex items-center justify-center">
                    <IconShoppingCart className="cursor-pointer text-gray-800 w-[24px] h-[24px] sm:w-[24px] sm:h-[24px] md:w-[26px] md:h-[26px]" />
                    <span className="absolute left-auto -ml-1 top-0 rounded-full bg-red-500 px-1 py-0 text-xs text-white">
                      {cartCount}
                    </span>
                  </button>
                  {isCartOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                      <div className="p-4 border-b">
                        <p className="font-semibold">Cart</p>
                      </div>
                      <div className="max-h-96 overflow-y-auto divide-y">
                        {cartLines.length === 0 ? (
                          <div className="p-4 text-sm text-gray-600">Your cart is empty</div>
                        ) : (
                          cartLines.map((l) => (
                            <div key={l.key || `${l.productId}-${l.size || ''}-${l.color || ''}`} className="p-4 flex items-center gap-3">
                              <div className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden border border-gray-100">
                                {l.product?.image && (
                                  <Image src={l.product.image} alt={l.product.name} fill className="object-cover" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{l.product?.name ?? `Product #${l.productId}`}</p>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                  <span>Qty:</span>
                                  <div className="flex items-center mx-auto p-1 px-1 bg-gray-100 rounded-md  gap-2">
                                    <button aria-label="Decrease" className="  flex items-center justify-center" onClick={() => dispatch(decrementItem({ productId: l.productId, size: l.size, color: l.color }))}><IconMinus className="w-3 h-3" /></button>
                                    <span>{l.quantity}</span>
                                    <button aria-label="Increase" className="  flex items-center justify-center" onClick={() => dispatch(incrementItem({ productId: l.productId, size: l.size, color: l.color }))}>
                                      <IconPlus className="w-3 h-3" />
                                    </button>

                                  </div>
                                </div>
                                <p className="text-xs text-gray-500">{l.size ? `Size: ${l.size}` : ''} {l.color ? `• Color: ${l.color}` : ''}</p>
                              </div>
                              <div className="text-sm font-semibold">
                                {l.product?.price ?? "$0.00"}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                      <div className="p-4 border-t">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-600">Subtotal</span>
                          <span className="text-base font-semibold">${subtotal.toFixed(2)}</span>
                        </div>
                        <Link href="/cart" className="block text-center w-full bg-black text-white py-2 rounded-md">View Cart</Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link href="/account" className="flex items-center justify-center">
                  <div className="relative">
                    <IconUserCircle className="cursor-pointer text-gray-800 w-[24px] h-[24px] sm:w-[24px] sm:h-[24px] md:w-[26px] md:h-[26px]" />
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
