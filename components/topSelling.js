import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Star } from "lucide-react";

// Import actual images from assets
import product1 from "../assets/images/shirt.jpg";
import product2 from "../assets/images/orange.png";
import product3 from "../assets/images/short.png";
import product4 from "../assets/images/image 8.jpg";

// Sample product data with actual images
const topSellingProducts = [
  {
    id: 1,
    name: "Vertical Striped Shirt",
    price: "$79.99",
    originalPrice: "$99.99",
    discount: 20,
    rating: 4.7,
    image: product1,
    brand: "Nike"
  },
  {
    id: 2,
    name: "Courage Graphic T-Shirt",
    price: "$89.99",
    originalPrice: "$119.99",
    discount: 25,
    rating: 4.6,
    image: product2,
    brand: "Levi's"
  },
  {
    id: 3,
    name: "Loose Fit Bermuna Shorts",
    price: "$149.99",
    rating: 4.8,
    image: product3,
    brand: "Tommy Hilfiger"
  },
  {
    id: 4,
    name: "faded Skinny Jeans",
    price: "$69.99",
    originalPrice: "$89.99",
    discount: 22,
    rating: 4.5,
    image: product4,
    brand: "H&M"
  }
];

// Product Card Component
function ProductCard({ product }) {
  return (
    <Card className=" group transition-all duration-300 border border-white shadow-none rounded-[20px] overflow-hidden  h-full">
      <CardHeader className="p-0 -mt-7  overflow-auto rounded-[20px]">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Discount Badge - Only show if discount exists */}
          {product.discount && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{product.discount}%
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <div className="space-y-1 font-satoshi ">
          <CardTitle className=" font-bold font-satoshi text-lg  text-gray-900 line-clamp-2">
            {product.name}
          </CardTitle>
          
          {/* Rating */}
          <div className="flex items-center gap-1">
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
            <span className="text-sm text-gray-600 ml-1">
              ({product.rating})
            </span>
          </div>
          
          {/* Price with Slash - Only show original price if it exists */}
          <div className="flex items-center font-satoshi  gap-2">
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
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full bg-[#000000] font-satoshi hover:bg-gray-800 text-white font-medium rounded-full"
          size="lg"
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function TopSelling() {
  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-integral font-bold text-[#000000] mb-4">
            TOP SELLING
          </h2>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden ">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {topSellingProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-2 md:pl-4 basis-4/5 sm:basis-3/5">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 bg-white/80 hover:bg-white border-gray-300" />
            <CarouselNext className="right-2 bg-white/80 hover:bg-white border-gray-300" />
          </Carousel>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topSellingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border border-[#000000] font-satoshi text-[#000000] hover:bg-[#000000] hover:text-white font-semibold px-8 py-3 rounded-full"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
