"use client";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/stores/cart";

export default function ProductCard({ product }) {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ productId: product.id, quantity: 1 }));
  };
  
  return (
    <Link href={`/products/${product.slug}`} passHref legacyBehavior>
      <a style={{ textDecoration: 'none' }}>
        <Card className="group border-none transition-all duration-300 shadow-none rounded-[20px] w-full min-w-0 flex flex-col h-full overflow-hidden">
          <CardHeader className="p-1 -mt-4.5 ">
            <div className="relative w-full aspect-[4/5] border border-gray-200  rounded-[20px] overflow-hidden pb-2">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover object-center h-full w-full group-hover:scale-105 transition-transform duration-300"
              />
              {/* Discount Badge - Only show if discount exists */}
              {product.discount && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  -{product.discount}%
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-4 b -mt-10 flex-1 flex flex-col justify-between">
            <div className="space-y-2 flex-1 flex flex-col">
              
              <CardTitle className="text-base font-semibold text-gray-900 line-clamp-1 ">
                {product.name}
              </CardTitle>
              {/* Rating */}
              <div className="flex items-center gap-1 ">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  ({product.rating})
                </span>
              </div>
              {/* Price with Slash - Only show original price if it exists */}
              <div className="flex items-center gap-2">
                <p className="text-lg font-bold text-[#000000]">
                  {product.price}
                </p>
                {product.originalPrice && (
                  <p className="text-sm text-gray-500 line-through">
                    {product.originalPrice}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="p-4  -mt-10">
            <Button type="button" onClick={handleAddToCart}
              className="w-full bg-[#000000] hover:bg-gray-800 text-white font-medium rounded-[20px]"
              size="lg"
            >
              Add to Cart
            </Button>
          </CardFooter>
        </Card>
      </a>
    </Link>
  );
} 