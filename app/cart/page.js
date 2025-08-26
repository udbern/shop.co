"use client";

import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";
import { allProducts } from "@/lib/productData";
import { decrementItem, incrementItem, removeItem } from "@/stores/cart";
import { useMemo, useState } from "react";
import { IconMinus, IconPlus, IconTrash } from "@tabler/icons-react";

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [coupon, setCoupon] = useState("");
  const [delivery, setDelivery] = useState(0);
  const [discountPct, setDiscountPct] = useState(0);

  const lines = useMemo(
    () =>
      items.map((item) => {
        const product = allProducts.find((p) => p.id === item.productId);
        const unit = product?.price
          ? Number(product.price.replace(/[^0-9.]/g, ""))
          : 0;
        return { ...item, product, unit, lineTotal: unit * item.quantity };
      }),
    [items]
  );

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const discount = Math.min(subtotal * (discountPct / 100), subtotal);
  const total = Math.max(subtotal - discount + delivery, 0);

  const applyCoupon = () => {
    if (!coupon) {
      setDiscountPct(0);
      return;
    }
    // Example: SAVE10 -> 10% off, SAVE20 -> 20% off
    const match = coupon.toUpperCase().match(/^SAVE(\d{1,2})$/);
    if (match) setDiscountPct(Number(match[1]));
    else setDiscountPct(0);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/products" className="text-blue-600 underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {lines.map((l) => (
            <div
              key={l.key}
              className="flex items-stretch gap-4 border border-gray-200 p-2 rounded-lg"
            >
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-md overflow-hidden border border-gray-200 flex-shrink-0">
                {l.product?.image && (
                  <Image
                    src={l.product.image}
                    alt={l.product.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              <div className="flex-1  min-w-0 flex flex-col justify-between">
                <div className="  flex justify-between">
                  <div>
                    <p className="font-medium truncate">
                      {l.product?.name ?? `Product #${l.productId}`}
                    </p>
                    <div className="text-sm text-gray-600  space-x-3 mt-1">
                      <span>Size: {l.size ?? "—"}</span>
                      <span>Color: {l.color ?? "—"}</span>
                    </div>
                  </div>

                  <div className=" ">
                    <button
                      onClick={() =>
                        dispatch(
                          removeItem({
                            productId: l.productId,
                            size: l.size,
                            color: l.color,
                          })
                        )
                      }
                      className="text-red-600 text-sm"
                    >
                      <IconTrash className="w-5 h-5 cursor-pointer" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-base font-semibold">
                    ${l.unit.toFixed(2)}
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center bg-gray-100 rounded-2xl space-x-3">
                      <button
                        onClick={() =>
                          dispatch(
                            decrementItem({
                              productId: l.productId,
                              size: l.size,
                              color: l.color,
                            })
                          )
                        }
                        className="w-8 h-8  flex items-center justify-center"
                      >
                        <IconMinus className="w-4 h-4 cursor-pointer" />
                      </button>
                      <span className="w-8 text-center">{l.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch(
                            incrementItem({
                              productId: l.productId,
                              size: l.size,
                              color: l.color,
                            })
                          )
                        }
                        className="w-8 h-8  flex items-center justify-center"
                      >
                        <IconPlus className="w-4 h-4 cursor-pointer" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="border border-gray-200 rounded-lg p-4 space-y-4">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount ({discountPct}%)</span>
                <span>- ${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>${delivery.toFixed(2)}</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Coupon</label>
              <div className="flex items-center gap-2">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="SAVE10"
                  className="flex-1 border rounded-md px-3 py-2 text-sm"
                />
                <button
                  onClick={applyCoupon}
                  className="px-3 py-2 border rounded-md text-sm"
                >
                  Apply
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Delivery Option</label>
              <select
                value={delivery}
                onChange={(e) => setDelivery(Number(e.target.value))}
                className="w-full border rounded-md px-3 py-2 text-sm"
              >
                <option value={0}>Free - $0.00</option>
                <option value={4.99}>Standard - $4.99</option>
                <option value={14.99}>Express - $14.99</option>
              </select>
            </div>
            <div className="flex justify-between items-center pt-2 border-t">
              <span className="text-base font-semibold">Total</span>
              <span className="text-xl font-bold">${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-black text-white py-3 rounded-md font-medium">
              Go to Checkout
            </button>
            <Link
              href="/products"
              className="block text-center text-sm text-gray-600"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
